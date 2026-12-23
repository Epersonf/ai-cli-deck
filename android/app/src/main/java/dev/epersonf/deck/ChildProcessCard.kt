package dev.epersonf.deck

import android.app.Activity
import android.content.Intent
import android.provider.Settings
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast

/**
 * "Many chats at once": why Android drops the deck when several chats run, the steps to lift the child process
 * limit in Developer options, a button that opens them, and the state read from the system (no extra permission,
 * no ADB). The state is read again each time the screen comes back, after the person has been to Developer options.
 */
class ChildProcessCard(private val act: Activity) {
    private val state = Ui.body(act, "", muted = false).apply { layoutParams = Ui.lp(top = 10) }

    val view: LinearLayout = Ui.card(act).apply {
        addView(Ui.heading(act, act.getString(R.string.section_child_process), 11f))
        addView(muted(act.getString(R.string.child_process_why)))
        addView(muted(act.getString(R.string.child_process_steps, act.getString(R.string.child_process_option))))
        addView(Ui.button(act, act.getString(R.string.child_process_open)) { openDeveloperOptions() }.also { it.layoutParams = Ui.lp(top = 10) })
        addView(state)
        refresh()
    }

    /** Reads the system setting again and shows what it means; a restriction that is active is a warning. */
    fun refresh() {
        val raw = ChildProcessRestriction.rawSetting(act.contentResolver)
        val (text, color) = when (ChildProcessRestriction.fromMonitorSetting(raw)) {
            ChildProcessRestriction.ACTIVE -> act.getString(R.string.child_process_active) to R.color.danger
            ChildProcessRestriction.LIFTED -> act.getString(R.string.child_process_lifted) to R.color.verdigris
            ChildProcessRestriction.UNKNOWN -> act.getString(R.string.child_process_unknown, raw ?: act.getString(R.string.child_process_empty)) to R.color.parchment
        }
        state.text = text
        state.setTextColor(act.getColor(color))
    }

    private fun muted(text: String): TextView = Ui.body(act, text, muted = true).apply { textSize = 12f; layoutParams = Ui.lp(top = 8) }

    private fun openDeveloperOptions() {
        val tries = listOf(Settings.ACTION_APPLICATION_DEVELOPMENT_SETTINGS, Settings.ACTION_DEVICE_INFO_SETTINGS)
        for ((index, action) in tries.withIndex()) {
            try {
                act.startActivity(Intent(action))
                if (index > 0) Toast.makeText(act, R.string.child_process_no_dev, Toast.LENGTH_LONG).show()
                return
            } catch (_: Exception) { /* hidden until Build number is tapped 7 times: try the next screen */ }
        }
        Toast.makeText(act, R.string.child_process_no_dev, Toast.LENGTH_LONG).show()
    }
}
