# Adds "CLI Deck" to the Windows Start menu: its own window (Edge app mode) on the running deck server.
# It does not start or change the server. Run again to update; -Uninstall removes it.
param(
  [string]$Url = 'http://127.0.0.1:7842/',
  [string]$Name = 'CLI Deck',
  [switch]$Uninstall
)
$ErrorActionPreference = 'Stop'

$shortcutPath = Join-Path ([Environment]::GetFolderPath('Programs')) "$Name.lnk"
# Not under AppData: Windows redirects it when the script runs inside a packaged app, hiding the icon.
$iconDir = Join-Path $env:USERPROFILE '.config\ai-cli-deck'
$iconPath = Join-Path $iconDir 'deck.ico'
$launcherPath = Join-Path $iconDir 'clideck.exe'

if ($Uninstall) {
  Remove-Item -LiteralPath $shortcutPath, $iconPath, $launcherPath -ErrorAction SilentlyContinue
  return
}

$edge = @(${env:ProgramFiles(x86)}, $env:ProgramFiles) |
  ForEach-Object { Join-Path $_ 'Microsoft\Edge\Application\msedge.exe' } |
  Where-Object { Test-Path $_ } | Select-Object -First 1
if (-not $edge) { throw 'Microsoft Edge was not found.' }

# The icon is drawn from the web favicon (rects, polygon, circles), so both stay the same.
Add-Type -AssemblyName System.Drawing
[xml]$svg = Get-Content -Raw (Join-Path $PSScriptRoot '..\..\apps\web\public\favicon.svg')
$bitmap = New-Object System.Drawing.Bitmap 256, 256
$canvas = [System.Drawing.Graphics]::FromImage($bitmap)
$canvas.SmoothingMode = 'AntiAlias'
$canvas.ScaleTransform(2.56, 2.56)

foreach ($shape in $svg.svg.ChildNodes) {
  $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml($shape.fill))
  if ($shape.LocalName -eq 'rect') {
    $corner = 2 * [single]$shape.rx
    $far = [single]$shape.width - $corner
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $path.AddArc(0, 0, $corner, $corner, 180, 90)
    $path.AddArc($far, 0, $corner, $corner, 270, 90)
    $path.AddArc($far, $far, $corner, $corner, 0, 90)
    $path.AddArc(0, $far, $corner, $corner, 90, 90)
    $canvas.FillPath($brush, $path)
  } elseif ($shape.LocalName -eq 'polygon') {
    $points = [System.Drawing.PointF[]]($shape.points.Trim() -split '\s+' | ForEach-Object {
        $x, $y = $_ -split ','
        New-Object System.Drawing.PointF ([single]$x), ([single]$y)
      })
    $canvas.FillPolygon($brush, $points)
  } elseif ($shape.LocalName -eq 'circle') {
    $radius = [single]$shape.r
    $canvas.FillEllipse($brush, [single]$shape.cx - $radius, [single]$shape.cy - $radius, 2 * $radius, 2 * $radius)
  }
}

$png = New-Object System.IO.MemoryStream
$bitmap.Save($png, [System.Drawing.Imaging.ImageFormat]::Png)
$canvas.Dispose()
$bitmap.Dispose()

# ICO container with one 256px PNG image.
New-Item -ItemType Directory -Force -Path $iconDir | Out-Null
$writer = New-Object System.IO.BinaryWriter ([System.IO.File]::Create($iconPath))
$writer.Write([byte[]](0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 32, 0))
$writer.Write([int]$png.Length)
$writer.Write([int]22)
$writer.Write($png.ToArray())
$writer.Close()

# Windows Search also matches the target file name, so this launcher makes "clideck" find the app.
$source = @"
public static class Launcher {
  public static void Main(string[] args) {
    System.Diagnostics.Process.Start(@"$edge", string.Join(" ", args));
  }
}
"@
Remove-Item -LiteralPath $launcherPath -ErrorAction SilentlyContinue
Add-Type -TypeDefinition $source -OutputAssembly $launcherPath -OutputType WindowsApplication

$shortcut = (New-Object -ComObject WScript.Shell).CreateShortcut($shortcutPath)
$shortcut.TargetPath = $launcherPath
$shortcut.Arguments = "--app=$Url"
$shortcut.IconLocation = "$iconPath,0"
$shortcut.Description = 'AI CLI Deck'
$shortcut.Save()
Write-Output "Installed: $shortcutPath"
