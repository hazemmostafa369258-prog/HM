@echo off
chcp 65001 >nul
cd /d "%~dp0.."
git add config.js images
git commit -m "update from admin panel"
git push
echo.
echo Done. Vercel will update the site in about a minute.
pause
