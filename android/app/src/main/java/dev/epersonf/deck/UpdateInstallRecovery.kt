package dev.epersonf.deck

enum class UpdateInstallRecoveryAction { NONE, OFFER_RESUME, AUTO_START }

object UpdateInstallRecovery {
    fun action(apkExists: Boolean, waitingForPermissionReturn: Boolean, canInstall: Boolean): UpdateInstallRecoveryAction = when {
        !apkExists -> UpdateInstallRecoveryAction.NONE
        waitingForPermissionReturn && canInstall -> UpdateInstallRecoveryAction.AUTO_START
        else -> UpdateInstallRecoveryAction.OFFER_RESUME
    }
}
