# Résultats Olympiades de Mathématiques

Application web pour consulter les résultats des Olympiades de Mathématiques - Académie de Créteil.

## 🌐 Accès en ligne

Le site sera disponible via GitHub Pages après publication.

## 🔐 Sécurité

Cette application utilise un système de double authentification :
1. **Mot de passe maître** : pour déchiffrer les identifiants des établissements
2. **UAI + mot de passe** : pour accéder aux résultats de chaque établissement

## 📋 Fonctionnalités

- ✅ Authentification sécurisée par établissement (code UAI)
- 🔍 Recherche d'élève en temps réel
- 📊 Affichage des résultats individuels et d'équipe
- 📥 Export des résultats en PDF, Excel, CSV, ODS

## 🚀 Mise à jour des résultats

### 1. Convertir le fichier Excel

Placez votre fichier `Résultats.xlsx` dans le dossier et exécutez :
```bash
convertir_excel.bat
```

### 2. Chiffrer les identifiants pour GitHub

```bash
chiffrer_identifiants.bat
```

⚠️ **Notez bien le mot de passe maître** : il sera demandé sur le site web !

### 3. Publier sur GitHub

```bash
git add data.js establishments_encrypted.js
git commit -m "Mise à jour des résultats"
git push
```

**Ne jamais publier** :
- ❌ `establishments.js` (mots de passe en clair)
- ❌ `identifiants_etablissements.csv`
- ❌ `Résultats.xlsx`

## 📁 Fichiers

- **Publics (GitHub)** : index.html, script.js, styles.css, data.js, establishments_encrypted.js
- **Privés (local uniquement)** : establishments.js, identifiants_etablissements.csv, Résultats.xlsx

## 🔧 Configuration GitHub Pages

1. Settings → Pages
2. Source : branche `main`
3. Save

---

© 2025 Olympiades de Mathématiques - Académie de Créteil
