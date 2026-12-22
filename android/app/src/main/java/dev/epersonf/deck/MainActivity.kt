package dev.epersonf.deck

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.net.Uri
import android.provider.Settings
import android.view.Gravity
import android.view.View
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import java.io.File

/** CLI Deck home: brand, server status, Open Deck, start/stop and the log. Settings live in SettingsActivity. */
class MainActivity : Activity() {

    private lateinit var env: Env
    private lateinit var statusView: TextView
    private lateinit var dot: View
    private lateinit var toggle: android.widget.Button
    private lateinit var logView: TextView
    private lateinit var logScroll: ScrollView
    private lateinit var updateStatus: TextView
    private lateinit var updateCheck: android.widget.Button
    private lateinit var updateInstall: android.widget.Button
    private val updater by lazy { AndroidAppUpdater(this) }
    private var offeredUpdate: AndroidAppUpdate? = null
    private var pendingInstall: File? = null
    private var lastLog = ""
    private var shownLang: String? = null
    private val handler = Handler(Looper.getMainLooper())

    override fun attachBaseContext(base: Context) = super.attachBaseContext(Lang.wrap(base))

    private val tick = object : Runnable {
        override fun run() {
            statusView.text = DeckService.state.label(this@MainActivity, DeckService.arg)
            toggle.text = getString(if (DeckService.running) R.string.stop else R.string.start).uppercase()
            val color = when (DeckService.state) {
                DeckState.RUNNING -> R.color.verdigris
                DeckState.STOPPED -> R.color.danger
                else -> R.color.amber
            }
            dot.background.setTint(getColor(color))
            val text = try {
                env.logFile.takeIf { it.exists() }?.readText()?.takeLast(6000) ?: ""
            } catch (_: Exception) { "" }
            if (text != lastLog) {
                lastLog = text
                logView.text = HomeWidgets.colorize(this@MainActivity, text)
                logScroll.post { logScroll.fullScroll(ScrollView.FOCUS_DOWN) }
            }
            handler.postDelayed(this, 1500)
        }
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setTheme(R.style.DeckTheme)
        shownLang = Lang.saved(this)
        env = Env(this)
        val pad = Ui.dp(this, 18)
        val root = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL; setPadding(pad, pad, pad, pad) }

        root.addView(HomeWidgets.brand(this))
        root.addView(statusCard())
        root.addView(Ui.button(this, getString(R.string.open_deck), primary = true) { openDeck() }
            .also { it.layoutParams = Ui.lp(top = 14) })

        // One button that switches between START and STOP with the server state.
        toggle = Ui.button(this, getString(R.string.start)) { toggleDeck() }.also { it.layoutParams = Ui.lp(top = 8) }
        root.addView(toggle)
        root.addView(Ui.button(this, getString(R.string.settings_open)) {
            startActivity(Intent(this, SettingsActivity::class.java))
        }.also { it.layoutParams = Ui.lp(top = 8) })
        root.addView(updateCard())
        root.addView(logCard())
        setContentView(root)
        created = true

        if (env.prefs.getBoolean("autostart", true) && !DeckService.running) startDeck()
        checkForUpdate()
    }

    /** Copies the whole log file (not just the visible tail) so it can be pasted elsewhere. */
    private fun copyLog() {
        val full = try { env.logFile.takeIf { it.exists() }?.readText() ?: "" } catch (_: Exception) { "" }
        val cm = getSystemService(Context.CLIPBOARD_SERVICE) as android.content.ClipboardManager
        cm.setPrimaryClip(android.content.ClipData.newPlainText("CLI Deck log", full))
        android.widget.Toast.makeText(this, R.string.log_copied, android.widget.Toast.LENGTH_SHORT).show()
    }

    private fun statusCard(): LinearLayout {
        val card = Ui.card(this)
        card.addView(Ui.heading(this, getString(R.string.section_status), 11f))
        val row = LinearLayout(this).apply { gravity = Gravity.CENTER_VERTICAL; layoutParams = Ui.lp(top = 4) }
        dot = Ui.dot(this, getColor(R.color.danger))
        statusView = Ui.body(this, "")
        row.addView(dot); row.addView(statusView)
        card.addView(row)
        return card
    }

    private fun logCard(): LinearLayout {
        val card = Ui.card(this)
        card.layoutParams = LinearLayout.LayoutParams(-1, 0, 1f).apply { topMargin = Ui.dp(this@MainActivity, 14) }
        val header = LinearLayout(this).apply { gravity = Gravity.CENTER_VERTICAL }
        header.addView(Ui.heading(this, getString(R.string.section_log), 11f).apply {
            layoutParams = LinearLayout.LayoutParams(0, -2, 1f)
        })
        header.addView(Ui.button(this, getString(R.string.copy_log)) { copyLog() }.apply {
            textSize = 11f; minHeight = 0; minimumHeight = 0
            setPadding(Ui.dp(this@MainActivity, 12), Ui.dp(this@MainActivity, 6), Ui.dp(this@MainActivity, 12), Ui.dp(this@MainActivity, 6))
        })
        card.addView(header)
        logView = TextView(this).apply {
            typeface = android.graphics.Typeface.MONOSPACE; textSize = 11f; setTextColor(getColor(R.color.verdigris))
        }
        logScroll = ScrollView(this).apply {
            addView(logView)
            layoutParams = LinearLayout.LayoutParams(-1, 0, 1f).apply { topMargin = Ui.dp(this@MainActivity, 6) }
        }
        card.addView(logScroll)
        return card
    }

    private fun updateCard(): LinearLayout {
        val card = Ui.card(this).apply { layoutParams = Ui.lp(top = 10) }
        card.addView(Ui.heading(this, "App updates", 11f))
        updateStatus = Ui.body(this, "Checking for a newer APK…", muted = true).apply { textSize = 12f }
        card.addView(updateStatus)
        updateCheck = Ui.button(this, "Check for updates") { checkForUpdate() }.apply { layoutParams = Ui.lp(top = 8) }
        card.addView(updateCheck)
        updateInstall = Ui.button(this, "Download and install", primary = true) {}.apply {
            visibility = View.GONE
            layoutParams = Ui.lp(top = 8)
        }
        updateInstall.setOnClickListener {
            val saved = pendingInstall ?: getSharedPreferences(AndroidAppUpdater.PREFS, Context.MODE_PRIVATE)
                .getString(AndroidAppUpdater.KEY_PENDING_APK, null)?.let(::File)
            if (saved?.isFile == true) requestInstall(saved) else downloadUpdate()
        }
        card.addView(updateInstall)
        return card
    }

    private fun checkForUpdate() {
        updateStatus.text = "Checking GitHub for a signed Android update…"
        updateCheck.isEnabled = false
        updateInstall.isEnabled = false
        updater.check { result ->
            updateCheck.isEnabled = true
            when (result) {
                is AndroidUpdateCheck.Available -> {
                    offeredUpdate = result.update
                    updateStatus.text = "Version ${result.update.versionName} is available. Chats and app data stay in place."
                    if (pendingInstall?.isFile == true) showPendingInstall(pendingInstall!!)
                    else {
                        updateInstall.text = "Download and install"
                        updateInstall.visibility = View.VISIBLE
                        updateInstall.isEnabled = true
                    }
                }
                is AndroidUpdateCheck.Current -> {
                    offeredUpdate = null
                    updateStatus.text = result.detail
                    if (pendingInstall?.isFile == true) showPendingInstall(pendingInstall!!) else updateInstall.visibility = View.GONE
                }
                is AndroidUpdateCheck.Failed -> {
                    offeredUpdate = null
                    updateStatus.text = result.detail
                    if (pendingInstall?.isFile == true) showPendingInstall(pendingInstall!!) else updateInstall.visibility = View.GONE
                }
            }
        }
    }

    private fun downloadUpdate() {
        val update = offeredUpdate ?: return
        updateInstall.isEnabled = false
        updateStatus.text = "Downloading ${update.versionName}: 0%"
        updater.download(update, { percent -> updateStatus.text = "Downloading ${update.versionName}: $percent%" }) { result ->
            result.onSuccess { file ->
                updateStatus.text = "Download and SHA-256 check complete. Opening Android installer…"
                requestInstall(file)
            }.onFailure { error ->
                updateStatus.text = "Update download failed: ${error.message ?: error.javaClass.simpleName}"
                updateInstall.isEnabled = true
            }
        }
    }

    private fun requestInstall(file: File) {
        pendingInstall = file
        val prefs = getSharedPreferences(AndroidAppUpdater.PREFS, Context.MODE_PRIVATE)
        prefs.edit().putString(AndroidAppUpdater.KEY_PENDING_APK, file.absolutePath).apply()
        if (!canInstallPackages()) {
            prefs.edit().putBoolean(AndroidAppUpdater.KEY_WAITING_INSTALL_PERMISSION, true).apply()
            showPendingInstall(file)
            updateStatus.text = "Allow CLI Deck to install updates in Android settings. The installer will reopen when you return."
            try {
                startActivity(Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:$packageName")))
            } catch (error: Exception) {
                prefs.edit().putBoolean(AndroidAppUpdater.KEY_WAITING_INSTALL_PERMISSION, false).apply()
                updateStatus.text = "Could not open Android install permission: ${error.message ?: error.javaClass.simpleName}"
            }
            return
        }
        prefs.edit().putBoolean(AndroidAppUpdater.KEY_WAITING_INSTALL_PERMISSION, false).apply()
        installVerified(file)
    }

    private fun showPendingInstall(file: File) {
        pendingInstall = file
        updateInstall.text = "Resume installation"
        updateInstall.visibility = View.VISIBLE
        updateInstall.isEnabled = true
    }

    private fun installVerified(file: File) {
        try {
            showPendingInstall(file)
            updateInstall.isEnabled = false
            updater.install(this, file)
            updateStatus.text = "Android installer opened. Confirm Install to finish the update."
        } catch (error: Exception) {
            updateStatus.text = "Could not open Android installer: ${error.message ?: error.javaClass.simpleName}"
            updateInstall.isEnabled = true
        }
    }

    private fun canInstallPackages(): Boolean = Build.VERSION.SDK_INT < 26 || packageManager.canRequestPackageInstalls()

    private fun consumeInstallResult() {
        val prefs = getSharedPreferences(AndroidAppUpdater.PREFS, Context.MODE_PRIVATE)
        val result = prefs.getString(AndroidAppUpdater.KEY_RESULT, null)
        if (result != null) {
            updateStatus.text = result
            if (result.startsWith("Update installed.")) {
                pendingInstall = null
                updateInstall.visibility = View.GONE
            }
        }
        if (result != null || prefs.getBoolean(AndroidAppUpdater.KEY_RETURN_AFTER_UPDATE, false)) {
            prefs.edit().remove(AndroidAppUpdater.KEY_RESULT).putBoolean(AndroidAppUpdater.KEY_RETURN_AFTER_UPDATE, false).apply()
        }
    }

    private var created = false

    override fun onResume() {
        super.onResume()
        // The language is chosen inside the web app: redraw when it changed while this screen was behind.
        if (created && shownLang != Lang.saved(this)) { recreate(); return }
        consumeInstallResult()
        if (pendingInstall == null) {
            getSharedPreferences(AndroidAppUpdater.PREFS, Context.MODE_PRIVATE)
                .getString(AndroidAppUpdater.KEY_PENDING_APK, null)?.let { pendingInstall = File(it) }
        }
        pendingInstall?.let { file ->
            val prefs = getSharedPreferences(AndroidAppUpdater.PREFS, Context.MODE_PRIVATE)
            val waitingForPermissionReturn = prefs.getBoolean(AndroidAppUpdater.KEY_WAITING_INSTALL_PERMISSION, false)
            when (UpdateInstallRecovery.action(file.isFile, waitingForPermissionReturn, canInstallPackages())) {
                UpdateInstallRecoveryAction.NONE -> {
                    pendingInstall = null
                    updateStatus.text = "Verified update file is no longer available. Check again to download it."
                    prefs.edit().remove(AndroidAppUpdater.KEY_PENDING_APK).putBoolean(AndroidAppUpdater.KEY_WAITING_INSTALL_PERMISSION, false).apply()
                    updateInstall.visibility = View.GONE
                }
                UpdateInstallRecoveryAction.AUTO_START -> {
                    prefs.edit().putBoolean(AndroidAppUpdater.KEY_WAITING_INSTALL_PERMISSION, false).apply()
                    installVerified(file)
                }
                UpdateInstallRecoveryAction.OFFER_RESUME -> {
                    showPendingInstall(file)
                    if (waitingForPermissionReturn) {
                        prefs.edit().putBoolean(AndroidAppUpdater.KEY_WAITING_INSTALL_PERMISSION, false).apply()
                        updateStatus.text = "Install permission is still off. Tap Resume installation to reopen Android settings."
                    } else if (!prefs.getBoolean(AndroidAppUpdater.KEY_RETURN_AFTER_UPDATE, false)) {
                        updateStatus.text = "The Android installer was closed. Tap Resume installation to reopen it."
                    }
                }
            }
        }
        handler.post(tick)
    }
    override fun onPause() { super.onPause(); handler.removeCallbacks(tick) }

    private fun openDeck() {
        if (!DeckService.running) startDeck()
        startActivity(Intent(this, DeckActivity::class.java))
    }

    private fun toggleDeck() {
        if (DeckService.running) {
            startService(Intent(this, DeckService::class.java).setAction(DeckService.ACTION_STOP))
            // Reflect it at once; the service confirms a moment later.
            DeckService.running = false
        } else {
            startDeck()
        }
        tickNow()
    }

    private fun tickNow() { handler.removeCallbacks(tick); handler.post(tick) }

    private fun startDeck() {
        val i = Intent(this, DeckService::class.java)
        if (Build.VERSION.SDK_INT >= 26) startForegroundService(i) else startService(i)
    }
}
