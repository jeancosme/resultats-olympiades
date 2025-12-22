# 🚀 DÉMARRAGE RAPIDE - 3 ÉTAPES

## Vous venez de faire les modifications et voulez tester ?

---

## ÉTAPE 1️⃣ : GÉNÉRER LES IDENTIFIANTS

### Windows
**Double-cliquer sur l'un de ces fichiers :**
```
convertir_excel.bat
```
OU
```
GENERER_IDENTIFIANTS.bat
```
(Les deux font la même chose)

### Ligne de commande
```bash
python convert_excel_to_json.py
```

### ✅ Résultat
Vous devriez voir :
```
📖 Lecture du fichier Excel...
✅ X lignes trouvées
✅ X résultats convertis avec succès
🔑 Génération des identifiants établissements...
✅ X établissements trouvés
📝 Génération du fichier establishments.js...
✅ Fichier establishments.js créé avec succès !
📝 Génération du fichier identifiants_etablissements.csv...
✅ Fichier identifiants_etablissements.csv créé avec succès !
🎉 Conversion terminée !
```

---

## ÉTAPE 2️⃣ : VÉRIFIER LES FICHIERS

### Fichiers qui doivent maintenant exister :

#### 📄 `data.js`
Contient tous les résultats avec les UAI
```javascript
const RESULTS_DATA = [
    {
        "uai": "0941234X",
        "department": "94",
        "establishment": "Lycée Victor Hugo",
        "studentName": "Marie DUPONT",
        ...
    }
];
```

#### 🔐 `establishments.js` (CONFIDENTIEL)
Contient les identifiants
```javascript
const ESTABLISHMENTS_CREDENTIALS = [
    {
        "uai": "0941234X",
        "name": "Lycée Victor Hugo",
        "password": "Kp8Qs3Wt",
        "department": "94"
    }
];
```

#### 📧 `identifiants_etablissements.csv` (À TRANSMETTRE)
Fichier à envoyer aux établissements
```csv
UAI;Nom Établissement;Département;Mot de passe
0941234X;Lycée Victor Hugo;94;Kp8Qs3Wt
```

---

## ÉTAPE 3️⃣ : TESTER L'APPLICATION

### 1. Ouvrir l'application
```
Double-cliquer sur : index.html
```

### 2. Prendre des identifiants de test
Ouvrir `identifiants_etablissements.csv` et copier :
- Un UAI (ex: 0941234X)
- Son mot de passe (ex: Kp8Qs3Wt)

### 3. Se connecter
Dans l'application :
- **Code UAI :** `0941234X`
- **Mot de passe :** `Kp8Qs3Wt`
- Cliquer sur **"Consulter les résultats"**

### 4. Vérifier l'affichage
Vous devriez voir :
```
┌─────────────────────────────────────────────────────┐
│ Résultats de l'établissement                        │
│                                   [Déconnexion]     │
├─────────────────────────────────────────────────────┤
│ Lycée Victor Hugo                                   │
│ Code UAI : 0941234X - Département 94 - X élèves    │
├─────────────────────────────────────────────────────┤
│ [Rechercher un élève...]           X élève(s)       │
├─────────────────────────────────────────────────────┤
│ Nom Prénom  │ Date     │ Niveau │ Indiv. │ Équipe  │
├─────────────┼──────────┼────────┼────────┼─────────┤
│ Marie DUPONT│15/03/2009│ 2nde   │ Bonne  │ Bonne   │
│ Paul MARTIN │22/07/2009│ 2nde   │ Très..│ Excel.. │
└─────────────┴──────────┴────────┴────────┴─────────┘
```

### 5. Tester la recherche
- Taper un nom dans la barre de recherche
- Vérifier que le tableau se filtre
- Vérifier que le compteur se met à jour

---

## ✅ CHECKLIST DE VALIDATION

- [ ] Le script Python s'est exécuté sans erreur
- [ ] Le fichier `data.js` existe et contient des données
- [ ] Le fichier `establishments.js` existe
- [ ] Le fichier `identifiants_etablissements.csv` existe
- [ ] L'application `index.html` s'ouvre dans le navigateur
- [ ] Je peux me connecter avec un UAI + mot de passe du CSV
- [ ] Le tableau affiche tous les élèves de l'établissement
- [ ] La recherche fonctionne correctement
- [ ] Le compteur d'élèves s'affiche
- [ ] Le bouton "Déconnexion" fonctionne

---

## 🐛 PROBLÈMES FRÉQUENTS

### ❌ "Python est introuvable"
**Solution :** Installer Python depuis python.org

### ❌ "No module named 'pandas'"
**Solution :** 
```bash
pip install pandas openpyxl
```

### ❌ "FileNotFoundError: Résultats.xlsx"
**Solution :** Vérifier que le fichier Excel est bien dans le dossier

### ❌ "Les identifiants des établissements ne sont pas chargés"
**Solution :** Vérifier que `establishments.js` existe

### ❌ "Code UAI ou mot de passe incorrect"
**Solution :** 
- UAI doit être en MAJUSCULES
- Vérifier le fichier CSV
- Pas d'espaces avant/après

### ❌ Console JavaScript affiche une erreur
**Solution :** 
1. Appuyer sur F12 dans le navigateur
2. Aller dans l'onglet "Console"
3. Lire l'erreur affichée
4. Vérifier que tous les fichiers .js sont chargés

---

## 📧 TRANSMISSION AUX ÉTABLISSEMENTS

Une fois validé, envoyer le fichier **`identifiants_etablissements.csv`** avec ce message :

```
Objet : Identifiants de consultation - Olympiades de Mathématiques

Bonjour,

Vous trouverez ci-joint vos identifiants pour consulter les résultats 
des Olympiades de Mathématiques de votre établissement.

🔑 Vos identifiants :
- Code UAI : [Votre code dans le CSV]
- Mot de passe : [Votre mot de passe dans le CSV]

🌐 Pour vous connecter :
1. Rendez-vous sur : [URL DE L'APPLICATION]
2. Saisissez votre code UAI
3. Saisissez votre mot de passe
4. Cliquez sur "Consulter les résultats"

📊 Vous pourrez :
- Voir les résultats de tous vos élèves
- Utiliser la barre de recherche pour trouver un élève
- Consulter les résultats individuels et d'équipe

Pour toute question : [VOTRE EMAIL]

Cordialement,
L'équipe des Olympiades de Mathématiques
Académie de Créteil
```

---

## 🎯 PRÊT !

Si toutes les étapes fonctionnent, vous êtes prêt à :

1. ✅ Héberger l'application sur un serveur (avec HTTPS)
2. ✅ Transmettre les identifiants aux établissements
3. ✅ Recevoir moins de demandes de support 😊

---

## 📚 BESOIN D'AIDE ?

Consulter :
- **A_LIRE_IMPORTANT.md** - Vue d'ensemble
- **GUIDE_MIGRATION.md** - Détails techniques
- **README_ETABLISSEMENT.md** - Guide complet

---

**Dernière mise à jour :** 22 décembre 2025  
**Version :** 2.0 - Système par établissement  

🎉 **Bon déploiement !**
