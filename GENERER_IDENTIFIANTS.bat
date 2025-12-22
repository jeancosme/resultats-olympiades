@echo off
chcp 65001 > nul
echo ============================================================
echo   🔄 CONVERSION EXCEL → JSON + GÉNÉRATION IDENTIFIANTS
echo ============================================================
echo.
echo Ce script va :
echo  1. Lire Résultats.xlsx
echo  2. Générer data.js
echo  3. Générer establishments.js (CONFIDENTIEL)
echo  4. Générer identifiants_etablissements.csv (À TRANSMETTRE)
echo.
echo ============================================================
echo.
pause

python convert_excel_to_json.py

echo.
echo ============================================================
echo.
echo ✅ Si tout s'est bien passé, les fichiers sont créés :
echo    - data.js
echo    - establishments.js
echo    - identifiants_etablissements.csv
echo.
echo 📧 Transmettez le fichier CSV aux établissements
echo 🔒 NE PAS PUBLIER establishments.js (contient les mots de passe)
echo.
echo ============================================================
pause
