package dev.epersonf.deck

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Build

/** Starts the deck after boot / app update, if the user left auto-start on (default). */
class BootReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        val env = Env(ctx)
        val replaced = intent.action == Intent.ACTION_MY_PACKAGE_REPLACED
        if (env.prefs.getBoolean("autostart", true)) {
            val service = Intent(ctx, DeckService::class.java)
            if (Build.VERSION.SDK_INT >= 26) ctx.startForegroundService(service) else ctx.startService(service)
        }
        if (replaced && ctx.getSharedPreferences(AndroidAppUpdater.PREFS, Context.MODE_PRIVATE).getBoolean(AndroidAppUpdater.KEY_RETURN_AFTER_UPDATE, false)) {
            val launch = ctx.packageManager.getLaunchIntentForPackage(ctx.packageName)?.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
            if (launch != null) runCatching { ctx.startActivity(launch) }
        }
    }
}
