package dev.epersonf.deck

import android.app.Activity
import android.app.Notification
import android.app.PendingIntent
import android.app.NotificationChannel
import android.app.NotificationManager
import android.content.Context
import android.content.Intent
import android.content.pm.PackageInstaller
import android.os.Build
import android.os.Handler
import android.os.Looper
import org.json.JSONObject
import java.io.File
import java.io.ByteArrayOutputStream
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest
import kotlin.concurrent.thread

data class AndroidAppUpdate(
    val versionCode: Long,
    val versionName: String,
    val apkName: String,
    val sha256: String,
    val downloadUrl: String,
    val size: Long,
    val releaseUrl: String,
)

sealed interface AndroidUpdateCheck {
    data class Available(val update: AndroidAppUpdate) : AndroidUpdateCheck
    data class Current(val detail: String) : AndroidUpdateCheck
    data class Failed(val detail: String) : AndroidUpdateCheck
}

/** Checks signed APK metadata, downloads into private cache, verifies bytes, then delegates approval to Android. */
class AndroidAppUpdater(private val context: Context) {
    private val main = Handler(Looper.getMainLooper())
    private fun text(id: Int, vararg args: Any): String = Lang.wrap(context).getString(id, *args)

    fun check(onResult: (AndroidUpdateCheck) -> Unit) {
        thread(name = "deck-update-check", isDaemon = true) {
            val result = try { checkLatest() } catch (error: Exception) {
                AndroidUpdateCheck.Failed(text(R.string.upd_check_failed, error.message ?: error.javaClass.simpleName))
            }
            main.post { onResult(result) }
        }
    }

    private fun checkLatest(): AndroidUpdateCheck {
        val releaseUrl = "https://api.github.com/repos/Epersonf/ai-cli-deck/releases/latest"
        val release = JSONObject(readHttps(releaseUrl, 2 * 1024 * 1024))
        if (release.optBoolean("draft", false) || release.optBoolean("prerelease", false)) return AndroidUpdateCheck.Current(text(R.string.upd_none_stable))
        val assets = release.optJSONArray("assets") ?: return AndroidUpdateCheck.Current(text(R.string.upd_no_apk))
        var manifestUrl: String? = null
        var releasePage = release.optString("html_url", "https://github.com/Epersonf/ai-cli-deck/releases")
        for (index in 0 until assets.length()) {
            val asset = assets.optJSONObject(index) ?: continue
            if (asset.optString("name") == MANIFEST_NAME) manifestUrl = asset.optString("browser_download_url")
        }
        val metadataUrl = manifestUrl ?: return AndroidUpdateCheck.Current(text(R.string.upd_no_apk))
        val manifest = AndroidUpdateManifest.parse(readHttps(metadataUrl, 16 * 1024))
        if (manifest.packageName != context.packageName) return AndroidUpdateCheck.Failed("Update package identity does not match this app.")
        val currentCode = packageInfoVersionCode()
        if (manifest.versionCode <= currentCode) return AndroidUpdateCheck.Current(text(R.string.upd_current, currentVersionName()))

        var apk: JSONObject? = null
        for (index in 0 until assets.length()) {
            val asset = assets.optJSONObject(index) ?: continue
            if (asset.optString("name") == manifest.apkName) apk = asset
        }
        val asset = apk ?: return AndroidUpdateCheck.Failed("Release metadata names an APK that is missing.")
        val size = asset.optLong("size", 0L)
        val url = asset.optString("browser_download_url")
        if (size <= 0L || size > MAX_APK_BYTES || !url.startsWith("https://github.com/Epersonf/ai-cli-deck/releases/download/")) {
            return AndroidUpdateCheck.Failed("Android APK asset has an invalid size or download URL.")
        }
        return AndroidUpdateCheck.Available(AndroidAppUpdate(manifest.versionCode, manifest.versionName, manifest.apkName, manifest.sha256, url, size, releasePage))
    }

    fun download(update: AndroidAppUpdate, onProgress: (Int) -> Unit, onComplete: (Result<File>) -> Unit) {
        lastProgress = -1
        thread(name = "deck-update-download", isDaemon = true) {
            val result = runCatching {
                val directory = File(context.cacheDir, "updates").apply { mkdirs() }
                val temporary = File(directory, "${update.apkName}.part")
                val target = File(directory, update.apkName)
                val connection = openHttps(update.downloadUrl)
                try {
                    val declared = connection.contentLengthLong
                    require(declared <= 0L || declared == update.size) { "Downloaded APK size differs from release metadata" }
                    connection.inputStream.use { input ->
                        temporary.outputStream().buffered().use { output ->
                            val buffer = ByteArray(64 * 1024)
                            var downloaded = 0L
                            while (true) {
                                val count = input.read(buffer)
                                if (count < 0) break
                                downloaded += count
                                require(downloaded <= update.size && downloaded <= MAX_APK_BYTES) { "Downloaded APK exceeds its declared size" }
                                output.write(buffer, 0, count)
                                val progress = (downloaded * 100 / update.size).toInt().coerceIn(0, 100)
                                if (progress > lastProgress) {
                                    lastProgress = progress
                                    main.post { onProgress(progress); notifyProgress(progress) }
                                }
                            }
                        }
                    }
                    require(temporary.length() == update.size) { "Downloaded APK size does not match release metadata" }
                    val actual = sha256(temporary)
                    require(actual.equals(update.sha256, ignoreCase = true)) { "Downloaded APK SHA-256 does not match release metadata" }
                    if (!temporary.renameTo(target)) {
                        target.delete()
                        check(temporary.renameTo(target)) { "Could not finalize downloaded APK" }
                    }
                    target
                } finally { connection.disconnect() }
            }
            main.post { cancelProgress(); onComplete(result) }
        }
    }

    @Volatile private var lastProgress = -1

    fun isVerifiedCachedApk(apk: File, expectedSha256: String): Boolean = runCatching {
        apk.isFile && apk.length() in 1..MAX_APK_BYTES &&
            sha256(apk).equals(expectedSha256, ignoreCase = true) &&
            context.packageManager.getPackageArchiveInfo(apk.absolutePath, 0)?.packageName == context.packageName
    }.getOrDefault(false)

    fun install(activity: Context, apk: File) {
        require(apk.isFile && apk.length() > 0L) { "Verified APK is missing" }
        val manager = activity.packageManager.packageInstaller
        manager.mySessions.filter { it.appPackageName == activity.packageName }.forEach { stale ->
            runCatching { manager.abandonSession(stale.sessionId) }
        }
        val params = PackageInstaller.SessionParams(PackageInstaller.SessionParams.MODE_FULL_INSTALL)
        params.setAppPackageName(activity.packageName)
        params.setSize(apk.length())
        val id = manager.createSession(params)
        try {
            manager.openSession(id).use { session ->
                apk.inputStream().buffered().use { input ->
                    session.openWrite("base.apk", 0, apk.length()).use { output ->
                        input.copyTo(output, 64 * 1024)
                        session.fsync(output)
                    }
                }
                val callback = Intent(activity, AndroidAppInstallReceiver::class.java).setAction(ACTION_INSTALL_RESULT)
                val flags = PendingIntent.FLAG_UPDATE_CURRENT or if (Build.VERSION.SDK_INT >= 31) PendingIntent.FLAG_MUTABLE else 0
                val pending = PendingIntent.getBroadcast(activity, id, callback, flags)
                activity.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                    .putString(KEY_PENDING_APK, apk.absolutePath)
                    .putBoolean(KEY_RETURN_AFTER_UPDATE, true)
                    .remove(KEY_RESULT).apply()
                session.commit(pending.intentSender)
            }
        } catch (error: Exception) {
            runCatching { manager.abandonSession(id) }
            activity.getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit().putBoolean(KEY_RETURN_AFTER_UPDATE, false).apply()
            throw error
        }
    }

    private fun readHttps(url: String, maxBytes: Int): String {
        val connection = openHttps(url)
        return try {
            require(connection.contentLengthLong in -1L..maxBytes.toLong()) { "Update metadata is too large" }
            connection.inputStream.use { input ->
                val output = ByteArrayOutputStream()
                val buffer = ByteArray(4096)
                while (true) {
                    val count = input.read(buffer)
                    if (count < 0) break
                    require(output.size() + count <= maxBytes) { "Update metadata is too large" }
                    output.write(buffer, 0, count)
                }
                output.toString("UTF-8")
            }
        } finally { connection.disconnect() }
    }

    private fun openHttps(url: String): HttpURLConnection {
        val connection = URL(url).openConnection() as HttpURLConnection
        require(connection.url.protocol == "https") { "Update URL must use HTTPS" }
        connection.connectTimeout = 15_000
        connection.readTimeout = 30_000
        connection.setRequestProperty("User-Agent", "ai-cli-deck-android-updater")
        connection.setRequestProperty("Accept", "application/vnd.github+json")
        connection.instanceFollowRedirects = true
        connection.connect()
        require(connection.responseCode in 200..299) { "Update server returned HTTP ${connection.responseCode}" }
        val finalUrl = connection.url
        val allowed = finalUrl.host.equals("github.com", ignoreCase = true) ||
            finalUrl.host.equals("api.github.com", ignoreCase = true) ||
            finalUrl.host.endsWith(".githubusercontent.com", ignoreCase = true) ||
            finalUrl.host.endsWith(".github.com", ignoreCase = true)
        require(finalUrl.protocol == "https" && allowed) { "Update redirect left the trusted GitHub hosts" }
        return connection
    }

    private fun packageInfoVersionCode(): Long {
        @Suppress("DEPRECATION")
        val info = context.packageManager.getPackageInfo(context.packageName, 0)
        if (Build.VERSION.SDK_INT >= 28) return info.longVersionCode
        @Suppress("DEPRECATION")
        return info.versionCode.toLong()
    }

    private fun currentVersionName(): String {
        @Suppress("DEPRECATION")
        return context.packageManager.getPackageInfo(context.packageName, 0).versionName ?: "unknown"
    }

    private fun sha256(file: File): String {
        val digest = MessageDigest.getInstance("SHA-256")
        file.inputStream().buffered().use { input ->
            val buffer = ByteArray(64 * 1024)
            while (true) {
                val count = input.read(buffer)
                if (count < 0) break
                digest.update(buffer, 0, count)
            }
        }
        return digest.digest().joinToString("") { "%02x".format(it) }
    }

    private fun notifyProgress(progress: Int) {
        runCatching {
            val manager = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            if (Build.VERSION.SDK_INT >= 26) manager.createNotificationChannel(NotificationChannel(UPDATE_CHANNEL, "App updates", NotificationManager.IMPORTANCE_LOW))
            val builder = if (Build.VERSION.SDK_INT >= 26) Notification.Builder(context, UPDATE_CHANNEL) else @Suppress("DEPRECATION") Notification.Builder(context)
            manager.notify(UPDATE_NOTIFICATION, builder.setSmallIcon(android.R.drawable.stat_sys_download)
                .setContentTitle("CLI Deck update")
                .setContentText("Downloading update: $progress%")
                .setProgress(100, progress, false)
                .setOngoing(true).build())
        }
    }

    private fun cancelProgress() {
        runCatching { (context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager).cancel(UPDATE_NOTIFICATION) }
    }

    companion object {
        const val MANIFEST_NAME = "ai-cli-deck-android-update.properties"
        const val PREFS = "deck_update"
        const val KEY_RETURN_AFTER_UPDATE = "return_after_update"
        const val KEY_RESULT = "result"
        const val KEY_PENDING_APK = "pending_apk"
        const val KEY_PENDING_SHA256 = "pending_apk_sha256"
        const val KEY_WAITING_INSTALL_PERMISSION = "waiting_install_permission"
        const val ACTION_INSTALL_RESULT = "dev.epersonf.deck.UPDATE_INSTALL_RESULT"
        const val UPDATE_CHANNEL = "deck-updates"
        const val UPDATE_NOTIFICATION = 30011
        private const val MAX_APK_BYTES = 512L * 1024 * 1024
    }
}
