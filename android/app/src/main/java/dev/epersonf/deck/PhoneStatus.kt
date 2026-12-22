package dev.epersonf.deck

import android.app.ActivityManager
import android.content.Context
import android.hardware.Sensor
import android.hardware.SensorManager
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.os.Environment
import android.os.StatFs
import org.json.JSONArray
import org.json.JSONObject

/** Read-only host readings every agent may take (and the audit log records): memory, storage, sensors, network. */
class PhoneStatus(private val ctx: Context) {

    fun memory(): JSONObject {
        val info = ActivityManager.MemoryInfo()
        (ctx.getSystemService(Context.ACTIVITY_SERVICE) as ActivityManager).getMemoryInfo(info)
        return JSONObject()
            .put("totalBytes", info.totalMem)
            .put("availableBytes", info.availMem)
            .put("lowMemory", info.lowMemory)
            .put("thresholdBytes", info.threshold)
    }

    fun storage(): JSONObject = JSONObject()
        .put("internal", volume(Environment.getDataDirectory().path))
        .put("shared", volume(Environment.getExternalStorageDirectory().path))

    private fun volume(path: String): JSONObject {
        val stat = StatFs(path)
        return JSONObject().put("path", path).put("totalBytes", stat.totalBytes).put("freeBytes", stat.availableBytes)
    }

    fun sensors(): JSONObject {
        val manager = ctx.getSystemService(Context.SENSOR_SERVICE) as SensorManager
        val list = JSONArray()
        manager.getSensorList(Sensor.TYPE_ALL).forEach {
            list.put(JSONObject().put("name", it.name).put("type", it.stringType).put("vendor", it.vendor))
        }
        return JSONObject().put("count", list.length()).put("sensors", list)
    }

    fun network(): JSONObject {
        val cm = ctx.getSystemService(Context.CONNECTIVITY_SERVICE) as ConnectivityManager
        val caps = cm.activeNetwork?.let { cm.getNetworkCapabilities(it) }
        val transports = listOf(
            "wifi" to NetworkCapabilities.TRANSPORT_WIFI,
            "cellular" to NetworkCapabilities.TRANSPORT_CELLULAR,
            "ethernet" to NetworkCapabilities.TRANSPORT_ETHERNET,
            "bluetooth" to NetworkCapabilities.TRANSPORT_BLUETOOTH,
            "vpn" to NetworkCapabilities.TRANSPORT_VPN,
        ).filter { caps?.hasTransport(it.second) == true }.map { it.first }
        return JSONObject()
            .put("connected", caps != null)
            .put("transports", JSONArray(transports))
            .put("internet", caps?.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) == true)
            .put("validated", caps?.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED) == true)
            .put("metered", cm.isActiveNetworkMetered)
    }
}
