# 📊 Guide de Conversion Excel → JSON

## 🎯 Objectif
Convertir votre fichier `Résultats.xlsx` en format JSON pour l'utiliser dans l'application web.

---

## 🚀 MÉTHODE 1 : Script Python Automatique (RECOMMANDÉ)

### Étape 1 : Installer Python et les dépendances

1. **Vérifier si Python est installé** :
   ```powershell
   python --version
   ```

2. **Si Python n'est pas installé**, téléchargez-le depuis :
   https://www.python.org/downloads/

3. **Installer les bibliothèques nécessaires** :
   ```powershell
   pip install pandas openpyxl
   ```

### Étape 2 : Préparer votre fichier Excel

Votre fichier Excel doit contenir ces colonnes (les noms exacts peuvent varier) :

| Colonne | Exemple | Description |
|---------|---------|-------------|
| Département | 93 | 77, 93 ou 94 |
| Établissement | Collège Jean Jaurès | Nom de l'établissement |
| Nom Élève | Sophie Martin | Prénom et nom |
| Date de naissance | 15/05/2010 | Format JJ/MM/AAAA |
| Niveau | 3ème | Classe de l'élève |
| Score Individuel | 85 | Points obtenus |
| Classement Individuel | 12ème sur 250 | Rang |
| Nom Équipe | Les Matheux | Nom de l'équipe |
| Score Équipe | 165 | Points de l'équipe |
| Classement Équipe | 5ème sur 50 | Rang de l'équipe |
| Membres Équipe | Sophie Martin, Lucas Dubois | Noms séparés par virgules |

### Étape 3 : Exécuter le script

1. **Ouvrir PowerShell** dans le dossier de l'application

2. **Lancer le script** :
   ```powershell
   python convert_excel_to_json.py
   ```

3. Le fichier `data.js` sera automatiquement créé ! ✅

---

## 📝 MÉTHODE 2 : Conversion en ligne (Rapide mais manuelle)

### Étape 1 : Exporter en CSV

1. Ouvrez `Résultats.xlsx` dans Excel
2. Cliquez sur **Fichier → Enregistrer sous**
3. Choisissez le format **CSV (délimité par des virgules) (*.csv)**
4. Enregistrez sous le nom `Résultats.csv`

### Étape 2 : Convertir CSV en JSON

1. Allez sur https://www.convertcsv.com/csv-to-json.htm
2. Cliquez sur **Choose File** et sélectionnez `Résultats.csv`
3. Configurez les options :
   - **Output: JSON - Array of Objects**
   - Cochez **First row is column names**
4. Cliquez sur **Convert CSV to JSON**
5. Copiez le résultat

### Étape 3 : Adapter le format

1. Ouvrez `data.js` dans un éditeur de texte
2. Remplacez le contenu de `RESULTS_DATA` par les données copiées
3. Adaptez les noms de colonnes pour correspondre au format requis :

```javascript
const RESULTS_DATA = [
    {
        "department": "93",
        "establishment": "Collège Jean Jaurès",
        "studentName": "Sophie Martin",
        "birthDate": "2010-05-15",
        "level": "3ème",
        "individualScore": 85,
        "individualRank": "12ème sur 250",
        "teamName": "Les Matheux",
        "teamScore": 165,
        "teamRank": "5ème sur 50",
        "teamMembers": ["Sophie Martin", "Lucas Dubois", "Emma Bernard"]
    }
    // ... autres élèves
];
```

---

## ✍️ MÉTHODE 3 : Saisie manuelle (Petit nombre de résultats)

Si vous avez peu de résultats (< 20), vous pouvez les saisir manuellement :

1. Ouvrez `data.js`
2. Copiez ce modèle pour chaque élève :

```javascript
{
    department: "93",
    establishment: "Collège Jean Jaurès",
    studentName: "Sophie Martin",
    birthDate: "2010-05-15",
    level: "3ème",
    individualScore: 85,
    individualRank: "12ème sur 250",
    teamName: "Les Matheux",
    teamScore: 165,
    teamRank: "5ème sur 50",
    teamMembers: ["Sophie Martin", "Lucas Dubois", "Emma Bernard", "Noah Petit"]
},
```

3. Ajoutez une virgule entre chaque élève
4. N'oubliez pas d'enlever la virgule après le dernier élève

---

## 🔍 Vérification des données

### Tester le format JSON

1. Copiez le contenu de votre `data.js` (seulement la partie entre `[` et `]`)
2. Allez sur https://jsonlint.com/
3. Collez et cliquez sur **Validate JSON**
4. Corrigez les erreurs si nécessaire

### Tester dans l'application

1. Ouvrez `index.html` dans votre navigateur
2. Ouvrez la console (F12)
3. Vous devriez voir : "Base de données chargée : X résultats disponibles"
4. Essayez de vous connecter avec un élève

---

## ⚠️ Points d'attention

### Format de la date de naissance
- ✅ Correct : `"2010-05-15"` (AAAA-MM-JJ)
- ❌ Incorrect : `"15/05/2010"` ou `"15-05-2010"`

### Département
- ✅ Correct : `"93"` (entre guillemets)
- ⚠️ Acceptable : `93` (sans guillemets)
- ❌ Incorrect : `Seine-Saint-Denis`

### Membres de l'équipe
- ✅ Correct : `["Sophie Martin", "Lucas Dubois"]` (tableau)
- ❌ Incorrect : `"Sophie Martin, Lucas Dubois"` (chaîne de caractères)

### Caractères spéciaux
- Les accents sont autorisés : `"Élève"` ✅
- Les apostrophes doivent être échappées : `"L'équipe"` → `"L\\'équipe"` ou utiliser des guillemets doubles

---

## 🛠️ Résolution des problèmes

### Erreur : "SyntaxError: Unexpected token"
→ Problème de syntaxe JSON. Vérifiez :
- Les virgules entre les objets
- Les guillemets autour des chaînes de caractères
- Les crochets `[` et `]` pour les tableaux

### Erreur : "pandas not found" ou "openpyxl not found"
→ Les bibliothèques Python ne sont pas installées :
```powershell
pip install pandas openpyxl
```

### Erreur : "FileNotFoundError"
→ Le fichier Excel n'est pas trouvé :
- Vérifiez le nom du fichier (doit être exactement `Résultats.xlsx`)
- Assurez-vous qu'il est dans le même dossier que le script

### Les données ne s'affichent pas dans l'application
→ Ouvrez la console du navigateur (F12) et vérifiez les erreurs

---

## 📞 Besoin d'aide ?

Si vous rencontrez des difficultés :
1. Vérifiez que votre fichier Excel a les bonnes colonnes
2. Essayez d'abord avec quelques lignes de test
3. Utilisez la console du navigateur pour voir les erreurs

Bonne conversion ! 🎉