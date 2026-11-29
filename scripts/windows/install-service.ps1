# Installs the platform as a background service (Windows Task Scheduler) that starts with Windows
# and restarts automatically if it stops. Run through install-service.bat as Administrator.
param([switch]$Https)
$ErrorActionPreference = 'Stop'
$TaskName = 'HCM Compliance Platform'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
function Say($ar, $en) { Write-Host "  $ar" -ForegroundColor Cyan; if ($en) { Write-Host "  $en" -ForegroundColor DarkGray } }
function Stop-PlatformProcesses {
  # Only node processes started by this platform (start.bat or the service) are stopped.
  Get-CimInstance Win32_Process -Filter "Name='node.exe'" -ErrorAction SilentlyContinue |
    Where-Object { $_.CommandLine -like '*server.js*' -and $_.CommandLine -like '*--env-file-if-exists*' } |
    ForEach-Object { try { Stop-Process -Id $_.ProcessId -Force -ErrorAction Stop } catch {} }
}

$node = (Get-Command node -ErrorAction SilentlyContinue).Source
if (-not $node) { Say 'لم يُعثر على Node.js. ثبّته من nodejs.org ثم أعد المحاولة.' 'Node.js was not found.'; exit 1 }
Set-Location $root
if (-not (Test-Path (Join-Path $root 'node_modules'))) { Say 'تثبيت المكتبات…' 'Installing packages…'; & npm install --omit=dev | Out-Null }

# HTTPS choice is stored in .env so start.bat and the service behave the same
$envFile = Join-Path $root '.env'
$lines = @(); if (Test-Path $envFile) { $lines = Get-Content $envFile -Encoding UTF8 | Where-Object { $_ -notmatch '^\s*HTTPS\s*=' } }
if ($Https) { $lines += 'HTTPS=true' }
# UTF-8 without BOM: a BOM would hide the first variable from Node
[IO.File]::WriteAllLines($envFile, [string[]]$lines, (New-Object Text.UTF8Encoding($false)))

Stop-PlatformProcesses
$existing = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
if ($existing) { Stop-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue; Unregister-ScheduledTask -TaskName $TaskName -Confirm:$false }

$action = New-ScheduledTaskAction -Execute $node -Argument '--disable-warning=ExperimentalWarning --env-file-if-exists=.env server.js' -WorkingDirectory $root
$trigger = New-ScheduledTaskTrigger -AtStartup
$principal = New-ScheduledTaskPrincipal -UserId 'SYSTEM' -LogonType ServiceAccount -RunLevel Highest
$settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable `
  -RestartCount 999 -RestartInterval (New-TimeSpan -Minutes 1) -ExecutionTimeLimit ([TimeSpan]::Zero) -MultipleInstances IgnoreNew
Register-ScheduledTask -TaskName $TaskName -Action $action -Trigger $trigger -Principal $principal -Settings $settings `
  -Description 'منصة امتثال رأس المال البشري — مجموعة السلام القابضة' | Out-Null

foreach ($port in 3000, 3443) {
  if (-not (Get-NetFirewallRule -DisplayName "HCM Platform $port" -ErrorAction SilentlyContinue)) {
    New-NetFirewallRule -DisplayName "HCM Platform $port" -Direction Inbound -Action Allow -Protocol TCP -LocalPort $port -Profile Private,Domain | Out-Null
  }
}
Start-ScheduledTask -TaskName $TaskName
Start-Sleep -Seconds 4
$url = if ($Https) { 'https://localhost:3443' } else { 'http://localhost:3000' }
$port = if ($Https) { 3443 } else { 3000 }
$ok = $false
for ($n = 0; $n -lt 10 -and -not $ok; $n++) {
  try { $c = New-Object Net.Sockets.TcpClient; $c.Connect('127.0.0.1', $port); $ok = $c.Connected; $c.Close() } catch { Start-Sleep -Seconds 2 }
}
Write-Host ''
if ($ok) { Say 'تم. المنصة تعمل الآن في الخلفية وتبدأ تلقائيًا مع تشغيل الجهاز.' 'Done. The platform now runs in the background and starts with Windows.' }
else { Say 'سُجّلت الخدمة لكن لم تستجب بعد. راجع data\logs\server.log' 'Service registered but not responding yet. Check data\logs\server.log' }
$ips = (Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue | Where-Object { $_.IPAddress -notlike '127.*' -and $_.IPAddress -notlike '169.254.*' }).IPAddress
Write-Host "  $url"
$proto = if ($Https) { 'https' } else { 'http' }
foreach ($ip in $ips) { Write-Host "  $($proto)://$($ip):$port" }
