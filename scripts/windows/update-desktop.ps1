param(
  [Parameter(Mandatory)][string]$Repository,
  [Parameter(Mandatory)][int]$ServerPid,
  [Parameter(Mandatory)][string]$CurrentCommit,
  [Parameter(Mandatory)][string]$TargetCommit,
  [Parameter(Mandatory)][int]$Port
)
$ErrorActionPreference = 'Stop'
$Repository = [IO.Path]::GetFullPath($Repository)
$logDir = Join-Path $env:LOCALAPPDATA 'ai-cli-deck'
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$log = Join-Path $logDir 'update.log'
$stage = Join-Path $env:TEMP ('ai-cli-deck-stage-' + [guid]::NewGuid())
$backup = Join-Path $env:TEMP ('ai-cli-deck-backup-' + [guid]::NewGuid())
$movedModules = $false
$movedDist = $false
$merged = $false
$newServer = $null
function Write-UpdateLog([string]$message) { Add-Content -LiteralPath $log -Value "$(Get-Date -Format o) $message" }
function Start-DeckServer {
  $supervisor = Join-Path $Repository 'Data\start-deck.ps1'
  if (Test-Path -LiteralPath $supervisor) {
    $powershell = Join-Path $PSHOME 'powershell.exe'
    $process = Start-Process -FilePath $powershell -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-WindowStyle', 'Hidden', '-File', $supervisor) -WindowStyle Hidden -PassThru
    Write-UpdateLog "Started Deck supervisor $($process.Id)"
    return $process
  }
  $serverLog = [guid]::NewGuid()
  $stdout = Join-Path $logDir "server-$serverLog.log"
  $stderr = Join-Path $logDir "server-error-$serverLog.log"
  $process = Start-Process -FilePath $env:ComSpec -ArgumentList '/d /s /c "npm run start"' -WorkingDirectory $Repository -WindowStyle Hidden -PassThru -RedirectStandardOutput $stdout -RedirectStandardError $stderr
  Write-UpdateLog "Started server process with logs $stdout and $stderr"
  return $process
}
function Stop-DeckSupervisor {
  $supervisor = Join-Path $Repository 'Data\start-deck.ps1'
  $keepers = @(Get-CimInstance Win32_Process -Filter "Name = 'powershell.exe'" | Where-Object { $_.CommandLine -like "*$supervisor*" })
  foreach ($keeper in $keepers) {
    Stop-Process -Id $keeper.ProcessId -Force
    Write-UpdateLog "Stopped Deck supervisor $($keeper.ProcessId); server children remain alive"
  }
}
function Wait-DeckHealth {
  $client = New-Object System.Net.Http.HttpClient
  $client.Timeout = [TimeSpan]::FromSeconds(2)
  for ($attempt = 0; $attempt -lt 45; $attempt++) {
    try {
      $response = $client.GetAsync("http://127.0.0.1:$Port/").GetAwaiter().GetResult()
      $healthy = $response.IsSuccessStatusCode
      $response.Dispose()
      if (-not $healthy) { Start-Sleep -Seconds 1; continue }
      $client.Dispose()
      return $true
    } catch { Start-Sleep -Seconds 1 }
  }
  $client.Dispose()
  return $false
}
try {
  Stop-DeckSupervisor
  Write-UpdateLog "Waiting for server process $ServerPid to exit before touching $Repository"
  try { Wait-Process -Id $ServerPid -Timeout 180 } catch { if (Get-Process -Id $ServerPid -ErrorAction SilentlyContinue) { throw } }
  $head = (git -C $Repository rev-parse HEAD).Trim()
  if ($head -ne $CurrentCommit) { throw 'Installed commit changed after update check.' }
  $trackedChanges = [string]::Join("`n", @(git -C $Repository status --porcelain --untracked-files=no)).Trim()
  if ($trackedChanges) { throw 'Tracked local changes block update.' }
  if ((git -C $Repository rev-parse origin/main).Trim() -ne $TargetCommit) { throw 'Upstream commit changed; check for updates again.' }
  git -C $Repository worktree add --detach $stage $TargetCommit | Out-Null
  if ($LASTEXITCODE -ne 0) { throw 'Could not create update staging worktree.' }
  Push-Location $stage
  try {
    npm ci *> $log
    if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed in staging.' }
    npm run build *> $log
    if ($LASTEXITCODE -ne 0) { throw 'Web build failed in staging.' }
  } finally { Pop-Location }
  if (-not (Test-Path (Join-Path $stage 'apps/web/dist/index.html'))) { throw 'Staged web build is missing.' }
  New-Item -ItemType Directory -Force -Path $backup | Out-Null
  git -C $Repository merge --ff-only $TargetCommit | Out-Null
  if ($LASTEXITCODE -ne 0) { throw 'Git fast-forward failed.' }
  $merged = $true
  Move-Item (Join-Path $Repository 'node_modules') (Join-Path $backup 'node_modules')
  $movedModules = $true
  Push-Location $Repository
  try {
    npm ci *> $log
    if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed in the installed checkout.' }
  } finally { Pop-Location }
  $dist = Join-Path $Repository 'apps/web/dist'
  if (Test-Path $dist) { Move-Item $dist (Join-Path $backup 'dist'); $movedDist = $true }
  Move-Item (Join-Path $stage 'apps/web/dist') $dist
  Write-UpdateLog "Installed $TargetCommit; starting server"
  $newServer = Start-DeckServer
  if (-not (Wait-DeckHealth)) { throw 'Updated server did not pass its health check.' }
  Write-UpdateLog 'Update succeeded; cleanup previous version backup.'
  git -C $Repository worktree remove --force $stage 2>$null
  Remove-Item -LiteralPath $backup -Recurse -Force -ErrorAction SilentlyContinue
} catch {
  Write-UpdateLog "Update failed: $($_.Exception.Message)"
  if (-not $merged -and (Get-Process -Id $ServerPid -ErrorAction SilentlyContinue)) {
    Write-UpdateLog 'Original server process is still running; leaving it untouched.'
    $null = Start-DeckServer
    git -C $Repository worktree remove --force $stage 2>$null
    Remove-Item -LiteralPath $backup -Recurse -Force -ErrorAction SilentlyContinue
    return
  }
  if ($newServer -and -not $newServer.HasExited) {
    taskkill.exe /PID $newServer.Id /T /F | Out-Null
  }
  if ($merged) { git -C $Repository reset --hard $CurrentCommit | Out-Null }
  if ($movedDist) {
    Remove-Item -LiteralPath (Join-Path $Repository 'apps/web/dist') -Recurse -Force -ErrorAction SilentlyContinue
    Move-Item (Join-Path $backup 'dist') (Join-Path $Repository 'apps/web/dist')
  }
  if ($movedModules) {
    Remove-Item -LiteralPath (Join-Path $Repository 'node_modules') -Recurse -Force -ErrorAction SilentlyContinue
    Move-Item (Join-Path $backup 'node_modules') (Join-Path $Repository 'node_modules')
  }
  $newServer = Start-DeckServer
  if (-not (Wait-DeckHealth)) { Write-UpdateLog 'Rollback server health check failed; manual recovery is required.' }
  git -C $Repository worktree remove --force $stage 2>$null
  Remove-Item -LiteralPath $backup -Recurse -Force -ErrorAction SilentlyContinue
}
