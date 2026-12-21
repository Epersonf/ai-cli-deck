package dev.epersonf.deck

import java.io.DataInputStream
import java.io.File

internal object BundledBinaryIntegrity {
    fun isArm64Elf(file: File): Boolean {
        if (!file.isFile || file.length() < 20) return false
        return runCatching {
            val header = ByteArray(20)
            DataInputStream(file.inputStream()).use { it.readFully(header) }
            header[0] == 0x7f.toByte() &&
                header[1] == 0x45.toByte() &&
                header[2] == 0x4c.toByte() &&
                header[3] == 0x46.toByte() &&
                header[4] == 2.toByte() &&
                header[5] == 1.toByte() &&
                header[18] == 0xb7.toByte() &&
                header[19] == 0.toByte()
        }.getOrDefault(false)
    }
}
