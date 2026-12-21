package dev.epersonf.deck

import java.io.File
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class BundledBinaryIntegrityTest {
    @Test
    fun acceptsArm64Elf() {
        val file = elfFile(0x00B7)
        assertTrue(BundledBinaryIntegrity.isArm64Elf(file))
        file.delete()
    }

    @Test
    fun rejectsOtherElfMachine() {
        val file = elfFile(0xBFEF)
        assertFalse(BundledBinaryIntegrity.isArm64Elf(file))
        file.delete()
    }

    @Test
    fun rejectsTruncatedFile() {
        val file = File.createTempFile("deck-binary", ".elf")
        file.writeBytes(byteArrayOf(0x7f, 0x45, 0x4c, 0x46))
        assertFalse(BundledBinaryIntegrity.isArm64Elf(file))
        file.delete()
    }

    private fun elfFile(machine: Int): File {
        val header = ByteArray(20)
        header[0] = 0x7f
        header[1] = 0x45
        header[2] = 0x4c
        header[3] = 0x46
        header[4] = 2
        header[5] = 1
        header[18] = machine.toByte()
        header[19] = (machine shr 8).toByte()
        val file = File.createTempFile("deck-binary", ".elf")
        file.writeBytes(header)
        return file
    }
}
