package dev.epersonf.deck

import android.content.ContentResolver
import android.provider.Settings

/**
 * Whether Android's limit on child processes of an app (32 "phantom" processes) is active. The limit is what kills
 * the deck and its chats when several run at once; the developer option "Disable child process restrictions"
 * lifts it by switching the system's phantom process monitor off. Only a plain read of a global setting is used
 * (no extra permission); when it cannot be told, the state is UNKNOWN and no warning is made up.
 */
enum class ChildProcessRestriction {
    ACTIVE, LIFTED, UNKNOWN;

    companion object {
        const val MONITOR_SETTING = "settings_enable_monitor_phantom_procs"

        fun fromMonitorSetting(raw: String?): ChildProcessRestriction = when (raw?.trim()?.lowercase()) {
            "0", "false" -> LIFTED
            "1", "true" -> ACTIVE
            else -> UNKNOWN
        }

        /** The raw value the system holds, or null when it is absent or unreadable. */
        fun rawSetting(resolver: ContentResolver): String? =
            try { Settings.Global.getString(resolver, MONITOR_SETTING) } catch (_: Exception) { null }
    }
}
