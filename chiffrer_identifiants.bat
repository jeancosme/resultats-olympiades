@echo off
chcp 65001 > nul
echo ================================================
echo     🔐 Chiffrement des identifiants
echo ================================================
echo.
echo Ce script va chiffrer le fichier establishments.js
echo pour permettre sa publication sécurisée sur GitHub Pages.
echo.
echo Un mot de passe maître vous sera demandé.
echo.
pause

python encrypt_credentials.py

pause
