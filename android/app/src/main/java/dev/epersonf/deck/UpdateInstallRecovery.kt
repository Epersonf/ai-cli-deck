package dev.epersonf.deck

enum class UpdateInstallRecoveryAction { NONE, OFFER_RESUME, AUTO_START }

object UpdateInstallRecovery {
    fun action(apkExists: Boolean, waitingForPermissionReturn: Boolean, canInstall: Boolean): UpdateInstallRecoveryAction = when {
        !apkExists -> UpdateInstallRecoveryAction.NONE
        waitingForPermissionReturn && canInstall -> UpdateInstallRecoveryAction.AUTO_START
        else -> UpdateInstallRecoveryAction.OFFER_RESUME
    }

    fun clickAction(apkValid: Boolean, canInstall: Boolean): UpdateInstallClickAction = when {
        !apkValid -> UpdateInstallClickAction.DOWNLOAD
        !canInstall -> UpdateInstallClickAction.OPEN_PERMISSION
        else -> UpdateInstallClickAction.LAUNCH_INSTALLER
    }
}

enum class UpdateInstallClickAction { DOWNLOAD, OPEN_PERMISSION, LAUNCH_INSTALLER }
