# Removes the background service. Run through uninstall-service.bat as Administrator.
$ErrorActionPreference = 'Continue'
$TaskName = 'HCM Compliance Platform'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
function Say($ar, $en) { Write-Host "  $ar" -ForegroundColor Cyan; if ($en) { Write-Host "  $en" -ForegroundColor DarkGray } }
function Stop-PlatformProcesses {
  # Only node processes started by this platform (start.bat or the service) are stopped.
  Get-CimInstance Win32_Process -Filter "Name='node.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -like '*server.js*' -and $_.CommandLine -like '*--env-file-if-exists*' } |
    ForEach-Object { try { Stop-Process -Id $_.ProcessId -Force -ErrorAction Stop } catch {} }
}

if (Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue) {
  Stop-ScheduledTask -TaskName $TaskName
  Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false
  Say 'أُزيلت الخدمة.' 'Service removed.'
} else { Say 'الخدمة غير مثبتة.' 'Service is not installed.' }
Stop-PlatformProcesses
Say 'يمكنك تشغيل المنصة يدويًا بـ start.bat عند الحاجة.' 'You can still run the platform with start.bat.'
