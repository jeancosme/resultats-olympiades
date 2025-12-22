@echo off
chcp 65001 > nul
echo ================================================
echo     🚀 TEST: Chiffrement avec mot de passe test
echo ================================================
echo.
echo Test automatique avec le mot de passe: Olympiades2025
echo.

cd /d "%~dp0"
echo Olympiades2025> temp_pwd.txt
echo Olympiades2025>> temp_pwd.txt

python encrypt_credentials.py < temp_pwd.txt

del temp_pwd.txt

echo.
echo ✅ Test terminé !
echo.
echo Si le fichier establishments_encrypted.js a été créé,
echo le système fonctionne correctement.
echo.
pause
