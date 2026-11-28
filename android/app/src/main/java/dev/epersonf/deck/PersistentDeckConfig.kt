package dev.epersonf.deck

import android.system.Os
import java.io.File

/** Keeps Deck configuration outside Ubuntu so a rootfs repair does not replace the peer identity. */
class PersistentDeckConfig(appFiles: File, private val rootfs: File) {
    private val hostDir = File(appFiles, "deck-config")
    private val guestDir = File(rootfs, "root/.config/ai-cli-deck")
    private val migrationMarker = File(appFiles, "deck-config-migrated-v1")

    /** Move existing settings and keys once, without overwriting newer persistent files. */
    fun migrate() {
        hostDir.mkdirs()
        if (migrationMarker.exists()) return
        copyMissing(guestDir, hostDir)
        migrationMarker.writeText("1")
    }

    /** A proot bind specification: host storage appears at the normal Deck config path. */
    fun bind(): String {
        migrate()
        guestDir.mkdirs()
        return "${hostDir.path}:/root/.config/ai-cli-deck"
    }

    private fun copyMissing(source: File, target: File) {
        if (!source.isDirectory) return
        source.listFiles()?.forEach { child ->
            val copy = File(target, child.name)
            if (child.isDirectory) {
                copy.mkdirs()
                copyMissing(child, copy)
            } else if (!copy.exists()) {
                child.copyTo(copy)
                Os.chmod(copy.path, Os.stat(child.path).st_mode and 0x1FF)
            }
        }
    }
}
