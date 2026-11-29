@echo off
REM Run once as Administrator: allows other devices on the network to reach the platform (3000 = http, 3443 = https)
netsh advfirewall firewall add rule name="HCM Platform 3000" dir=in action=allow protocol=TCP localport=3000 profile=private,domain
netsh advfirewall firewall add rule name="HCM Platform 3443" dir=in action=allow protocol=TCP localport=3443 profile=private,domain
pause
