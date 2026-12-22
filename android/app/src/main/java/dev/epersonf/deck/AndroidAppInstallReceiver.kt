package dev.epersonf.deck

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.pm.PackageInstaller
import android.os.Build

/** Hands the install confirmation to Android and saves an update result for the home screen. */
class AndroidAppInstallReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val prefs = context.getSharedPreferences(AndroidAppUpdater.PREFS, Context.MODE_PRIVATE)
        when (intent.getIntExtra(PackageInstaller.EXTRA_STATUS, PackageInstaller.STATUS_FAILURE)) {
            PackageInstaller.STATUS_PENDING_USER_ACTION -> {
                val confirmation = if (Build.VERSION.SDK_INT >= 33) {
                    intent.getParcelableExtra(Intent.EXTRA_INTENT, Intent::class.java)
                } else {
                    @Suppress("DEPRECATION") intent.getParcelableExtra(Intent.EXTRA_INTENT)
                }
                prefs.edit().putString(AndroidAppUpdater.KEY_RESULT, Lang.wrap(context).getString(R.string.upd_waiting_confirm)).apply()
                confirmation?.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)?.let { runCatching { context.startActivity(it) } }
            }
            PackageInstaller.STATUS_SUCCESS -> prefs.edit()
                .remove(AndroidAppUpdater.KEY_PENDING_APK)
                .remove(AndroidAppUpdater.KEY_PENDING_SHA256)
                .putBoolean(AndroidAppUpdater.KEY_WAITING_INSTALL_PERMISSION, false)
                .putString(AndroidAppUpdater.KEY_RESULT, Lang.wrap(context).getString(R.string.upd_installed)).apply()
            else -> {
                val message = intent.getStringExtra(PackageInstaller.EXTRA_STATUS_MESSAGE) ?: "Android did not install the update."
                prefs.edit().putBoolean(AndroidAppUpdater.KEY_RETURN_AFTER_UPDATE, false)
                    .putBoolean(AndroidAppUpdater.KEY_WAITING_INSTALL_PERMISSION, false)
                    .putString(AndroidAppUpdater.KEY_RESULT, Lang.wrap(context).getString(R.string.upd_not_installed, message)).apply()
            }
        }
    }
}
