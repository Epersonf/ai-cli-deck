package dev.epersonf.deck

import android.content.Context
import org.json.JSONObject
import java.io.File

/** Paths and the proot command line for the Ubuntu rootfs that hosts the deck. */
class Env(ctx: Context) {
    companion object {
        const val LOOPBACK = "127.0.0.1"
        /** Where the tsnet helper keeps its state, inside the rootfs. */
        const val TAILNET_STATE = "/root/.config/ai-cli-deck/tailscale"
    }

    val nativeDir: String = ctx.applicationInfo.nativeLibraryDir
    val base: File = ctx.filesDir
    val rootfs = File(base, "rootfs")
    private val deckConfig = PersistentDeckConfig(base, rootfs)
    val libDir = File(base, "lib")
    val tmpDir = File(base, "tmp")
    val logFile = File(base, "deck.log")
    private val runtimeEvents = File(rootfs, "root/.config/ai-cli-deck/runtime-events.jsonl")
    /** Logs stay in English whatever the UI language (they are technical output). */
    val en: Context = ctx.createConfigurationContext(
        android.content.res.Configuration(ctx.resources.configuration).apply { setLocale(java.util.Locale.ENGLISH) },
    )
    val prefs = ctx.getSharedPreferences("deck", Context.MODE_PRIVATE)
    /** The phone's own name (Settings > About), shown to the decks it pairs with. */
    val deviceName: String = android.provider.Settings.Global.getString(ctx.contentResolver, "device_name")
        ?.takeIf { it.isNotBlank() } ?: android.os.Build.MODEL

    private val apkInfo = ctx.packageManager.getPackageInfo(ctx.packageName, 0)
    /** The installed APK's own version: the repository is not on the phone, so the server is told it at launch. */
    val apkVersionName: String = apkInfo.versionName ?: ""
    @Suppress("DEPRECATION")
    val apkVersionCode: Long = apkInfo.longVersionCode
    /** "<short commit>-<build time>", written into the APK's assets when it was built. */
    val buildCommit: String = try { ctx.assets.open("deck-version.txt").use { it.readBytes().decodeToString().trim() } } catch (_: Exception) { "" }

    val port: Int get() = prefs.getInt("port", 7842)
    /** Android's Deck listener stays on loopback; private access goes through the optional tsnet listener. */
    val host: String get() = LOOPBACK
    val exposed: Boolean get() = false
    /** Extra diagnostics in the log (system info, terminal self-tests, debug-level server log). */
    val verbose: Boolean get() = prefs.getBoolean("verbose", false)
    /** "Phone access" (battery, notifications...) for the agents: off until the user turns it on and confirms. */
    val phoneAccess: Boolean get() = prefs.getBoolean("phone_access", false)
    /** One capability of the phone for the agents (needs "Phone access" too): its own checkbox in the settings. */
    fun cap(id: String): Boolean = phoneAccess && prefs.getBoolean("cap_$id", false)
    /** "off", "shared" (only the folder "CLI Deck" of the phone storage) or "all" (the whole storage). */
    val phoneFiles: String get() = if (phoneAccess) prefs.getString("phone_files", "off") ?: "off" else "off"
    val password: String get() = prefs.getString("password", "") ?: ""

    /** True while the person has the private connection turned on (the helper leaves this marker in its state). */
    fun tailnetWanted(): Boolean = File(rootfs, TAILNET_STATE.removePrefix("/") + "/enabled").exists()

    fun recordRuntimeEvent(component: String, cause: String, at: java.time.Instant = java.time.Instant.now()) {
        runCatching {
            runtimeEvents.parentFile?.mkdirs()
            runtimeEvents.appendText(JSONObject(mapOf(
                "at" to at.toString(),
                "component" to component,
                "cause" to cause.take(1000),
            )).toString() + "\n")
            if (runtimeEvents.length() > 64 * 1024) {
                val recent = runtimeEvents.readLines().takeLast(100)
                runtimeEvents.writeText(recent.joinToString(separator = "\n", postfix = "\n"))
            }
        }.onFailure { appendLog("[warning] could not persist runtime event: $it") }
    }

    /** Called before rootfs repair, while its old Deck configuration may still be readable. */
    fun preserveDeckConfig() = deckConfig.migrate()

    /** libtalloc & friends ship as lib*.so (APK rule); the linker wants their real sonames. */
    fun prepareLibs() {
        libDir.mkdirs()
        tmpDir.mkdirs()
        for ((src, soname) in listOf("libtalloc2.so" to "libtalloc.so.2", "libandroid-shmem.so" to "libandroid-shmem.so")) {
            val link = File(libDir, soname)
            // After an in-place update nativeLibraryDir changes, leaving a dangling link that File.exists() reports
            // as missing; always replace it (delete() removes the link itself, never its target).
            link.delete()
            android.system.Os.symlink("$nativeDir/$src", link.path)
        }
    }

    /**
     * Shared by the deck server and the tsnet helper (the helper's control API is on loopback, which other apps of the
     * phone can reach): only a caller that knows it may drive the node or ask for its proxy. Made once, kept private.
     */
    private val tailnetSecret: String
        get() = prefs.getString("tailnetSecret", null) ?: ByteArray(32)
            .also { java.security.SecureRandom().nextBytes(it) }
            .joinToString("") { "%02x".format(it) }
            .also { prefs.edit().putString("tailnetSecret", it).apply() }

    /** What the deck server is told when it starts: its port and bind address, diagnostics, and the phone bridge. */
    fun serverEnv(phone: PhoneBridge?): Map<String, String> {
        val extra = mutableMapOf(
            "DECK_PORT" to port.toString(),
            "DECK_HOST" to LOOPBACK,
            "DECK_NAME" to deviceName,
            "DECK_APK_VERSION_NAME" to apkVersionName,
            "DECK_APK_VERSION_CODE" to apkVersionCode.toString(),
            "DECK_BUILD_COMMIT" to buildCommit,
            "DECK_CONFIG_DIR" to "/root/.config/ai-cli-deck",
            "DECK_STORAGE_ROOT" to "/",
            "DECK_TAILNET_STATE" to TAILNET_STATE,
            "DECK_TAILNET_UPSTREAM" to "http://127.0.0.1:$port",
            "DECK_TAILNET_PEER_UPSTREAM" to "127.0.0.1:7850",
            "DECK_TAILNET_SECRET" to tailnetSecret,
        )
        if (verbose) { extra["DECK_VERBOSE"] = "1"; extra["DECK_LOG_LEVEL"] = "debug" }
        if (phone != null) { extra["DECK_PHONE_URL"] = phone.url; extra["DECK_PHONE_TOKEN"] = phone.token }
        if (password.isNotEmpty()) extra["DECK_PASSWORD"] = password
        return extra
    }

    /** The phone storage inside the Ubuntu, only when the person chose to share it. */
    private fun phoneBinds(): List<String> {
        val storage = android.os.Environment.getExternalStorageDirectory()
        return when (phoneFiles) {
            "all" -> listOf("-b", "${storage.path}:/sdcard").also { File(rootfs, "sdcard").mkdirs() }
            "shared" -> File(storage, "CLI Deck").let { dir ->
                dir.mkdirs()
                File(rootfs, "root/phone").mkdirs()
                if (dir.isDirectory) listOf("-b", "${dir.path}:/root/phone") else emptyList()
            }
            else -> emptyList()
        }
    }

    fun prootCommand(script: String, extraEnv: Map<String, String> = emptyMap()): ProcessBuilder {
        val envArgs = mutableListOf(
            "HOME=/root", "USER=root", "LANG=C.UTF-8", "TERM=xterm-256color",
            "PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin",
            "TMPDIR=/tmp",
        )
        extraEnv.forEach { (k, v) -> envArgs += "$k=$v" }
        val cmd = mutableListOf(
            "$nativeDir/libproot.so", "-r", rootfs.path, "-0", "--link2symlink", "--sysvipc", "-L",
            "--kill-on-exit", "--kernel-release=6.17.0-PRoot-Distro",
            "-b", "/dev", "-b", "/proc", "-b", "/sys", "-b", "/dev/urandom:/dev/random",
            "-b", "${tmpDir.path}:/tmp",
            "-b", deckConfig.bind(),
            *phoneBinds().toTypedArray(),
            "-w", "/root",
            "/usr/bin/env", "-i", *envArgs.toTypedArray(),
            "/bin/bash", "-lc", script,
        )
        return ProcessBuilder(cmd).redirectErrorStream(true).also {
            val e = it.environment()
            e["PROOT_LOADER"] = "$nativeDir/libproot-loader.so"
            e["PROOT_TMP_DIR"] = tmpDir.path
            e["LD_LIBRARY_PATH"] = libDir.path
        }
    }
}
