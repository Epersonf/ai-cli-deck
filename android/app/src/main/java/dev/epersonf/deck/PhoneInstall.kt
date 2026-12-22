package dev.epersonf.deck

import android.content.Context
import org.json.JSONObject
import java.io.File
import java.security.MessageDigest

/** Installs a CLI Deck APK an agent points to. Android always shows its own confirmation screen to the person. */
class PhoneInstall(
    private val ctx: Context,
    private val env: Env,
    private val updater: AndroidAppUpdater,
    private val api: PhoneApi,
) {
    /** Maps a path an agent sees (inside Ubuntu, or /sdcard) to the phone's own file. */
    fun resolve(path: String): File {
        val clean = File(path).normalize().path
        val file = when {
            clean.startsWith("/sdcard/") -> File(android.os.Environment.getExternalStorageDirectory(), clean.removePrefix("/sdcard/"))
            clean.startsWith("/root/") -> File(env.rootfs, clean.removePrefix("/"))
            else -> error("The APK must be under /sdcard or /root")
        }
        require(file.isFile && file.name.endsWith(".apk")) { "No .apk file at $path" }
        return file
    }

    /** Validates identity and version, stages the APK, starts the installer and leaves a notification as the fallback. */
    fun request(path: String): JSONObject {
        val source = resolve(path)
        val info = ctx.packageManager.getPackageArchiveInfo(source.absolutePath, 0) ?: error("Not a readable APK")
        check(info.packageName == ctx.packageName) { "The APK is for ${info.packageName}, not CLI Deck" }
        val staged = File(File(ctx.cacheDir, "updates").apply { mkdirs() }, "agent-${source.name}")
        source.copyTo(staged, overwrite = true)
        val sha = sha256(staged)
        ctx.getSharedPreferences(AndroidAppUpdater.PREFS, Context.MODE_PRIVATE).edit()
            .putString(AndroidAppUpdater.KEY_PENDING_APK, staged.absolutePath)
            .putString(AndroidAppUpdater.KEY_PENDING_SHA256, sha).apply()
        val canInstall = ctx.packageManager.canRequestPackageInstalls()
        val started = canInstall && runCatching { updater.install(ctx, staged) }.isSuccess
        // Fallback when Android blocks the background installer screen: the notification opens the update card.
        val error = api.notify("CLI Deck update ready", "Tap to review and install the APK.", key = "deck:update", openUpdates = true)
        return JSONObject().put("staged", true).put("installerStarted", started).put("sha256", sha)
            .put("needsInstallPermission", !canInstall).put("notified", error == null)
            .put("versionName", info.versionName ?: JSONObject.NULL)
    }

    private fun sha256(file: File): String {
        val digest = MessageDigest.getInstance("SHA-256")
        file.inputStream().use { input -> val buffer = ByteArray(65536); while (true) { val n = input.read(buffer); if (n < 0) break; digest.update(buffer, 0, n) } }
        return digest.digest().joinToString("") { "%02x".format(it) }
    }
}
