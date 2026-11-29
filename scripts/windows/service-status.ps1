# Shows whether the background service is running and the last lines of its log.
$TaskName = 'HCM Compliance Platform'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
function Say($ar, $en) { Write-Host "  $ar" -ForegroundColor Cyan; if ($en) { Write-Host "  $en" -ForegroundColor DarkGray } }
function Stop-PlatformProcesses {
  # Only node processes started by this platform (start.bat or the service) are stopped.
  Get-CimInstance Win32_Process -Filter "Name='node.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -like '*server.js*' -and $_.CommandLine -like '*--env-file-if-exists*' } |
    ForEach-Object { try { Stop-Process -Id $_.ProcessId -Force -ErrorAction Stop } catch {} }
}

$t = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
if (-not $t) { Say 'الخدمة غير مثبتة. شغّل install-service.bat كمسؤول.' 'Service not installed.' }
else {
  $i = Get-ScheduledTaskInfo -TaskName $TaskName
  Say ("حالة الخدمة: " + $t.State) ("State: " + $t.State + " · last run " + $i.LastRunTime + " · result " + $i.LastTaskResult)
}
$log = Join-Path $root 'data\logs\server.log'
if (Test-Path $log) { Write-Host ''; Write-Host '  --- data\logs\server.log ---'; Get-Content $log -Tail 20 -Encoding UTF8 }
