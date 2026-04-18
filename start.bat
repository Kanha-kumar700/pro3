@echo off
echo Starting Chuzi's Birthday Website...
start http://localhost:3000
python -m http.server 3000 --directory .
pause
