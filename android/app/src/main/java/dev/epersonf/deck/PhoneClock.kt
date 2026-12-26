package dev.epersonf.deck

import android.app.ActivityManager
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.os.Build
import android.provider.AlarmClock
import org.json.JSONObject
import java.util.Calendar

/**
 * The phone's clock app, through Android's standard AlarmClock intents. Android has no way for another app to list
 * alarms or to switch an existing one back on: it can only create alarms and timers, dismiss one and open the list.
 */
class PhoneClock(private val ctx: Context) {
    fun handle(action: String, json: JSONObject): JSONObject = when (action) {
        "alarm" -> start(alarm(json))
        "timer" -> start(timer(json))
        "show" -> start(Intent(AlarmClock.ACTION_SHOW_ALARMS))
        "dismiss" -> start(dismiss(json))
        else -> error("Unknown clock request: use alarm, timer, show or dismiss")
    }

    private fun alarm(json: JSONObject): Intent {
        val hour = json.optInt("hour", -1)
        val minute = json.optInt("minute", 0)
        check(hour in 0..23 && minute in 0..59) { "hour (0-23) and minute (0-59) are required" }
        val intent = Intent(AlarmClock.ACTION_SET_ALARM)
            .putExtra(AlarmClock.EXTRA_HOUR, hour)
            .putExtra(AlarmClock.EXTRA_MINUTES, minute)
            .putExtra(AlarmClock.EXTRA_SKIP_UI, true)
        json.optString("label").takeIf { it.isNotBlank() }?.let { intent.putExtra(AlarmClock.EXTRA_MESSAGE, it.take(80)) }
        val days = ClockDays.parse(json.optString("days"))
        if (days.isNotEmpty()) intent.putExtra(AlarmClock.EXTRA_DAYS, ArrayList(days))
        return intent
    }

    private fun timer(json: JSONObject): Intent {
        val seconds = json.optInt("seconds", 0) + json.optInt("minutes", 0) * 60
        check(seconds in 1..86400) { "seconds or minutes is required (at most 24 hours)" }
        val intent = Intent(AlarmClock.ACTION_SET_TIMER)
            .putExtra(AlarmClock.EXTRA_LENGTH, seconds)
            .putExtra(AlarmClock.EXTRA_SKIP_UI, true)
        json.optString("label").takeIf { it.isNotBlank() }?.let { intent.putExtra(AlarmClock.EXTRA_MESSAGE, it.take(80)) }
        return intent
    }

    private fun dismiss(json: JSONObject): Intent {
        check(Build.VERSION.SDK_INT >= 23) { "Dismissing alarms needs Android 6 or newer" }
        val intent = Intent(AlarmClock.ACTION_DISMISS_ALARM)
        if (!json.has("hour")) return intent.putExtra(AlarmClock.EXTRA_ALARM_SEARCH_MODE, AlarmClock.ALARM_SEARCH_MODE_NEXT)
        val hour = json.optInt("hour", -1)
        check(hour in 0..23) { "hour must be 0-23" }
        return intent.putExtra(AlarmClock.EXTRA_ALARM_SEARCH_MODE, AlarmClock.ALARM_SEARCH_MODE_TIME)
            .putExtra(AlarmClock.EXTRA_HOUR, hour)
            .putExtra(AlarmClock.EXTRA_MINUTES, json.optInt("minute", 0))
            .putExtra(AlarmClock.EXTRA_IS_PM, hour >= 12)
    }

    /** Android silently blocks a background app from opening screens, so there the person gets a notification to tap. */
    private fun start(intent: Intent): JSONObject {
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
        val state = ActivityManager.RunningAppProcessInfo().also(ActivityManager::getMyMemoryState)
        if (state.importance <= ActivityManager.RunningAppProcessInfo.IMPORTANCE_FOREGROUND) {
            try {
                ctx.startActivity(intent)
            } catch (e: android.content.ActivityNotFoundException) {
                error("No clock app on this phone handles this request")
            }
            return JSONObject().put("sent", true)
        }
        val nm = ctx.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        check(nm.areNotificationsEnabled()) { "Open CLI Deck: notifications are off, so the clock cannot be reached from the background" }
        if (Build.VERSION.SDK_INT >= 26) {
            nm.createNotificationChannel(NotificationChannel("chat-events", ctx.getString(R.string.phone_channel), NotificationManager.IMPORTANCE_HIGH))
        }
        val builder = if (Build.VERSION.SDK_INT >= 26) Notification.Builder(ctx, "chat-events") else @Suppress("DEPRECATION") Notification.Builder(ctx)
        val id = (System.currentTimeMillis() % Int.MAX_VALUE).toInt()
        val tap = PendingIntent.getActivity(ctx, id, intent, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        val label = intent.getStringExtra(AlarmClock.EXTRA_MESSAGE)
        val time = if (intent.action == AlarmClock.ACTION_SET_ALARM) {
            "%02d:%02d".format(intent.getIntExtra(AlarmClock.EXTRA_HOUR, 0), intent.getIntExtra(AlarmClock.EXTRA_MINUTES, 0))
        } else null
        builder.setContentTitle(ctx.getString(R.string.phone_clock_tap))
            .setContentText(listOfNotNull(time, label).joinToString(" "))
            .setSmallIcon(R.drawable.ic_gear).setAutoCancel(true).setContentIntent(tap)
        nm.notify("deck:clock", id, builder.build())
        return JSONObject().put("sent", false).put("needsTap", true)
    }
}

object ClockDays {
    private val names = mapOf(
        "sun" to Calendar.SUNDAY, "mon" to Calendar.MONDAY, "tue" to Calendar.TUESDAY, "wed" to Calendar.WEDNESDAY,
        "thu" to Calendar.THURSDAY, "fri" to Calendar.FRIDAY, "sat" to Calendar.SATURDAY,
    )

    /** "mon,tue,fri" to the Calendar constants the clock app expects; blank means a one-time alarm. */
    fun parse(text: String): List<Int> = text.split(',').map { it.trim().lowercase() }.filter { it.isNotEmpty() }
        .map { requireNotNull(names[it]) { "Unknown day: $it (use mon,tue,wed,thu,fri,sat,sun)" } }.distinct()
}
