package dev.epersonf.deck

import android.app.ActivityManager
import android.content.Context
import android.os.Build
import java.io.File
import java.time.Instant

/**
 * Android is the only one that knows why the app process died (low memory, signal, crash). A killed app
 * cannot write that itself, so the next start copies the reasons Android kept into the runtime events.
 */
class PastExits(private val context: Context, private val env: Env, private val marker: File) {
    fun record() {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.R) return
        runCatching {
            val seen = marker.takeIf { it.exists() }?.readText()?.trim()?.toLongOrNull() ?: 0L
            val manager = context.getSystemService(ActivityManager::class.java)
            val fresh = manager.getHistoricalProcessExitReasons(context.packageName, 0, 10)
                .filter { it.timestamp > seen && it.processName == context.packageName }
                .sortedBy { it.timestamp }
            fresh.forEach {
                env.recordRuntimeEvent("app", ExitReport.line(it.reason, it.status, it.description, it.rss), Instant.ofEpochMilli(it.timestamp))
            }
            fresh.lastOrNull()?.let { marker.writeText(it.timestamp.toString()) }
        }
    }
}
