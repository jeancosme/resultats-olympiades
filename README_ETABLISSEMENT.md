# Application de Consultation des Résultats - Olympiades de Mathématiques

## 🎯 Version : Authentification par Établissement

Cette application permet aux **chefs d'établissement** de consulter les résultats de **tous leurs élèves** aux Olympiades de Mathématiques.

---

## 🚀 Démarrage Rapide

### Pour les Administrateurs

1. **Préparez le fichier Excel** `Résultats.xlsx` avec les colonnes :
   - RNE (code UAI)
   - NOM ETABLISSEMENT
   - NOM, PRENOM
   - DATE NAISSANCE
   - Niveau
   - Résultat à l'épreuve individuelle
   - Résultat à l'épreuve en équipe

2. **Exécutez le script de conversion :**
   ```bash
   python convert_excel_to_json.py
   ```
   ou double-cliquez sur `convertir_excel.bat`

3. **Fichiers générés :**
   - `data.js` - Résultats des élèves
   - `establishments.js` - Identifiants établissements ⚠️ CONFIDENTIEL
   - `identifiants_etablissements.csv` - À transmettre aux établissements

4. **Transmettez le fichier CSV** aux chefs d'établissement

### Pour les Chefs d'Établissement

1. **Recevez vos identifiants** dans le fichier CSV
2. **Ouvrez l'application** : `index.html`
3. **Connectez-vous** avec :
   - Code UAI (ex: 0940123A)
   - Mot de passe fourni
4. **Consultez les résultats** de tous vos élèves

---

## 📋 Fonctionnalités

### ✨ Pour les Établissements
- ✅ Authentification sécurisée par UAI + mot de passe
- ✅ Vue d'ensemble de tous les élèves
- ✅ Tableau avec tri alphabétique
- ✅ Barre de recherche pour filtrer par nom
- ✅ Affichage des résultats individuels et d'équipe
- ✅ Design responsive (mobile, tablette, desktop)

### 🎨 Interface
- Tableau clair et lisible
- Recherche instantanée
- Compteur d'élèves
- Messages d'erreur explicites
- Design moderne et professionnel

---

## 🔧 Installation

### Prérequis
- **Python 3.x** pour la conversion
- **Navigateur web** moderne (Chrome, Firefox, Edge, Safari)
- Bibliothèques Python :
  ```bash
  pip install pandas openpyxl
  ```

### Structure des Fichiers
```
resultats-olympiades/
├── index.html                          # Application web principale
├── script.js                           # Logique JavaScript
├── styles.css                          # Styles CSS
├── data.js                             # Données élèves (généré)
├── establishments.js                   # Identifiants (généré) ⚠️
├── establishments.example.js           # Exemple
├── convert_excel_to_json.py           # Script de conversion
├── convertir_excel.bat                # Lancement Windows
├── Résultats.xlsx                     # Fichier source
├── identifiants_etablissements.csv    # À transmettre (généré)
├── GUIDE_MIGRATION.md                 # Guide technique
├── README.md                          # Ce fichier
└── .gitignore                         # Fichiers à ignorer
```

---

## 🔒 Sécurité

### ⚠️ IMPORTANT - Fichiers Confidentiels

Ces fichiers contiennent des mots de passe et **NE DOIVENT PAS** être publiés :
- `establishments.js`
- `identifiants_etablissements.csv`
- `Résultats.xlsx`

Ils sont automatiquement exclus par `.gitignore`.

### Mots de passe générés
- 8 caractères aléatoires
- Mélange majuscules, minuscules, chiffres
- Caractères ambigus exclus (0, O, l, I)
- Génération cryptographiquement sûre

### Recommandations
1. Utiliser HTTPS pour l'hébergement
2. Conserver `identifiants_etablissements.csv` en lieu sûr
3. Ne jamais commiter `establishments.js` sur Git
4. Régénérer les mots de passe si nécessaire

---

## 📊 Format des Données

### Fichier Excel (Résultats.xlsx)
```
RNE         | NOM ETABLISSEMENT        | NOM      | PRENOM | DATE NAISSANCE | ...
0941234X    | Lycée Victor Hugo        | DUPONT   | Marie  | 15/03/2009     | ...
0941234X    | Lycée Victor Hugo        | MARTIN   | Paul   | 22/07/2009     | ...
```

### Fichier CSV Généré (identifiants_etablissements.csv)
```csv
UAI;Nom Établissement;Département;Mot de passe
0941234X;Lycée Victor Hugo;94;Kp8Qs3Wt
0930567Y;Collège Jean Moulin;93;Xf7g9Nt2
```

---

## 🎯 Utilisation

### Connexion
1. Ouvrir `index.html` dans un navigateur
2. Saisir le **Code UAI** (ex: 0941234X)
3. Saisir le **Mot de passe**
4. Cliquer sur "Consulter les résultats"

### Consultation des Résultats
- **Tableau** : Liste complète des élèves
- **Recherche** : Taper un nom pour filtrer
- **Compteur** : Nombre d'élèves affichés
- **Déconnexion** : Bouton en haut à droite

---

## 🛠️ Développement

### Technologies
- **HTML5** : Structure
- **CSS3** : Styles (design moderne)
- **JavaScript Vanilla** : Logique (pas de framework)
- **Python** : Conversion des données

### Personnalisation

#### Modifier les couleurs (styles.css)
```css
:root {
    --primary-color: #2563eb;     /* Bleu principal */
    --success-color: #059669;     /* Vert (résultats) */
    --warning-color: #d97706;     /* Orange (équipe) */
}
```

#### Modifier la longueur du mot de passe (convert_excel_to_json.py)
```python
password = generate_password(8)  # Changer 8 par la longueur souhaitée
```

---

## 📱 Responsive Design

L'application s'adapte automatiquement :
- **Desktop** : Tableau large, toutes colonnes visibles
- **Tablette** : Tableau adapté, scroll horizontal
- **Mobile** : Tableau compact, colonnes réduites

---

## 🐛 Dépannage

### Erreur : "Les identifiants des établissements ne sont pas chargés"
**Solution :** Exécuter `python convert_excel_to_json.py` pour générer `establishments.js`

### Erreur : "Code UAI ou mot de passe incorrect"
**Vérifications :**
- UAI doit être en majuscules
- Pas d'espaces avant/après
- Vérifier le fichier CSV

### Tableau vide après connexion
**Solutions :**
- Vérifier que le fichier Excel contient la colonne RNE
- Vérifier que les UAI sont corrects
- Ouvrir la console JavaScript (F12) pour voir les erreurs

### Le script Python ne fonctionne pas
**Solutions :**
```bash
pip install --upgrade pandas openpyxl
```

---

## 📚 Documentation

- **[GUIDE_MIGRATION.md](GUIDE_MIGRATION.md)** : Guide technique complet
- **[GUIDE_CONVERSION.md](GUIDE_CONVERSION.md)** : Guide conversion Excel
- **[INSTRUCTIONS.md](INSTRUCTIONS.md)** : Instructions détaillées

---

## 🎓 À Propos

**Application créée pour :** Académie de Créteil  
**Événement :** Olympiades de Mathématiques  
**Version :** 2.0 - Authentification par établissement  
**Date :** Décembre 2025

---

## 📞 Support

Pour toute question ou problème :
1. Consulter la documentation
2. Vérifier les fichiers de log
3. Contacter l'administrateur de l'application

---

## 📝 Notes de Version

### v2.0 (Décembre 2025) - Version Établissement
- ✨ Authentification par UAI + mot de passe
- ✨ Affichage de tous les élèves d'un établissement
- ✨ Tableau avec recherche et tri
- ✨ Génération automatique des identifiants
- ✨ Fichier CSV pour transmission

### v1.0 (Version précédente)
- Authentification par élève individuel
- Affichage des résultats d'un seul élève

---

## ⚖️ Licence

Usage interne - Académie de Créteil

---

**Bon usage ! 🎉**
