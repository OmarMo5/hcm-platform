# One-click update: stops the platform, backs up the database, replaces the program files from a new
# hcm-platform zip (keeping data and .env), installs packages and starts it again.
# Usage: double-click update.bat (it finds the newest hcm-platform*.zip next to this folder or in Downloads),
# or drag the zip file onto update.bat.
param([string]$Zip)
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

if (-not $Zip) {
  $places = @((Split-Path $root -Parent), (Join-Path $env:USERPROFILE 'Downloads'), $root)
  $found = Get-ChildItem -Path $places -Filter 'hcm-platform*.zip' -File -ErrorAction SilentlyContinue | Sort-Object LastWriteTime -Descending | Select-Object -First 1
  if (-not $found) { Say 'لم يُعثر على ملف تحديث hcm-platform*.zip. ضعه في التنزيلات أو اسحبه فوق update.bat' 'No hcm-platform*.zip found.'; exit 1 }
  $Zip = $found.FullName
}
Say ("ملف التحديث: " + $Zip) $Zip
$answer = Read-Host '  متابعة التحديث؟ (Y/N)'
if ($answer -notin @('y', 'Y', 'نعم', 'ن')) { exit 0 }

$task = Get-ScheduledTask -TaskName $TaskName -ErrorAction SilentlyContinue
if ($task) { Stop-ScheduledTask -TaskName $TaskName }
Stop-PlatformProcesses
Start-Sleep -Seconds 2

$stamp = Get-Date -Format 'yyyy-MM-dd_HHmmss'
$bk = Join-Path $root 'data\backups'; New-Item -ItemType Directory -Force -Path $bk | Out-Null
if (Test-Path (Join-Path $root 'data\platform.db')) { Copy-Item (Join-Path $root 'data\platform.db') (Join-Path $bk "pre-update-$stamp.db") }
Say 'أُخذت نسخة احتياطية من قاعدة البيانات.' "Backup: data\backups\pre-update-$stamp.db"

$tmp = Join-Path $env:TEMP ('hcm-update-' + [guid]::NewGuid())
Expand-Archive -Path $Zip -DestinationPath $tmp -Force
$src = $tmp
if (-not (Test-Path (Join-Path $src 'server.js'))) { $inner = Get-ChildItem $tmp -Directory | Where-Object { Test-Path (Join-Path $_.FullName 'server.js') } | Select-Object -First 1; if ($inner) { $src = $inner.FullName } }
if (-not (Test-Path (Join-Path $src 'server.js'))) { Say 'الملف ليس نسخة صحيحة من المنصة.' 'Not a platform package.'; Remove-Item $tmp -Recurse -Force; exit 1 }
robocopy $src $root /E /XD data node_modules .git /XF .env /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { Say 'تعذّر نسخ الملفات.' "robocopy failed ($LASTEXITCODE)"; exit 1 }
Remove-Item $tmp -Recurse -Force
Set-Location $root
Say 'تحديث المكتبات…' 'Installing packages…'
& npm install --omit=dev | Out-Null

if ($task) { Start-ScheduledTask -TaskName $TaskName; Say 'تم التحديث، وأُعيد تشغيل الخدمة.' 'Updated and restarted.' }
else { Say 'تم التحديث. شغّل start.bat أو start-https.bat.' 'Updated. Run start.bat or start-https.bat.' }
