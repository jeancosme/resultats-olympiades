# Guide de Migration - Authentification par Établissement

## 🔄 Modifications Effectuées

### Vue d'ensemble
L'application est passée d'un système d'identification **par élève** à un système d'identification **par établissement**.

---

## 📋 Changements Principaux

### 1. Système d'Authentification

#### AVANT (par élève)
- Département
- Nom de l'établissement
- Nom de famille de l'élève
- Date de naissance

#### APRÈS (par établissement)
- **Code UAI** de l'établissement (identifiant unique)
- **Mot de passe** généré automatiquement

### 2. Affichage des Résultats

#### AVANT
- Résultats individuels d'un seul élève
- 2 cartes : résultat individuel + résultat d'équipe

#### APRÈS
- **Tableau complet** avec tous les élèves de l'établissement
- Colonnes : Nom/Prénom, Date de naissance, Niveau, Résultat Individuel, Résultat Équipe
- **Barre de recherche** pour filtrer par nom d'élève
- **Compteur** d'élèves

---

## 🔧 Fichiers Modifiés

### 1. `convert_excel_to_json.py`
**Ajouts :**
- Extraction des codes UAI depuis la colonne RNE
- Génération automatique de mots de passe sécurisés (8 caractères)
- Création de 2 nouveaux fichiers :
  - `establishments.js` : identifiants pour l'application web
  - `identifiants_etablissements.csv` : fichier Excel à transmettre aux chefs d'établissement

**Nouvelles fonctions :**
```python
generate_password(length=8)  # Génère un mot de passe aléatoire
extract_uai_from_rne(rne)    # Extrait le code UAI
```

### 2. `index.html`
**Modifications :**
- Formulaire simplifié avec 2 champs : UAI + Mot de passe
- Suppression du formulaire complexe (4 champs)
- Ajout d'un tableau HTML pour afficher les résultats
- Ajout d'une barre de recherche
- Import du nouveau fichier `establishments.js`

### 3. `script.js`
**Réécriture complète :**
- Nouvelle fonction `authenticateEstablishment(uai, password)`
- Nouvelle fonction `getStudentsByUAI(uai)` - récupère tous les élèves
- Nouvelle fonction `renderStudentsTable(students)` - affiche le tableau
- Nouvelle fonction `filterStudents(searchTerm)` - filtre par nom
- Suppression de l'autocomplétion des établissements

### 4. `styles.css`
**Ajouts :**
- Styles pour `.results-container`
- Styles pour `.results-table` (tableau)
- Styles pour `.table-controls` (recherche + compteur)
- Styles pour `.search-box`
- Adaptations responsive pour mobile

---

## 📁 Nouveaux Fichiers Générés

### 1. `establishments.js`
Fichier JavaScript contenant les identifiants de tous les établissements.

**Format :**
```javascript
const ESTABLISHMENTS_CREDENTIALS = [
    {
        "uai": "0940123A",
        "name": "Lycée Example",
        "password": "Xf7g9Nt2",
        "department": "94"
    },
    // ...
];
```

### 2. `identifiants_etablissements.csv`
Fichier CSV à transmettre aux chefs d'établissement.

**Colonnes :**
- UAI
- Nom Établissement
- Département
- Mot de passe

**Format :**
```csv
UAI;Nom Établissement;Département;Mot de passe
0940123A;Lycée Example;94;Xf7g9Nt2
```

### 3. `data.js` (modifié)
Ajout du champ `uai` dans chaque résultat d'élève.

---

## 🚀 Utilisation

### Pour l'Administrateur

1. **Exécuter le script de conversion :**
   ```bash
   python convert_excel_to_json.py
   ```
   ou double-cliquer sur `convertir_excel.bat`

2. **Fichiers générés :**
   - `data.js` - données des élèves avec UAI
   - `establishments.js` - identifiants établissements
   - `identifiants_etablissements.csv` - à transmettre

3. **Transmettre le fichier CSV aux établissements**

### Pour les Chefs d'Établissement

1. Recevoir le fichier CSV avec les identifiants
2. Se connecter sur le site avec :
   - **Code UAI** (ex: 0940123A)
   - **Mot de passe** (ex: Xf7g9Nt2)
3. Consulter les résultats de tous les élèves
4. Utiliser la recherche pour filtrer

---

## 🔒 Sécurité

### Mots de passe générés
- **Longueur** : 8 caractères
- **Composition** : Lettres (majuscules + minuscules) + chiffres
- **Exclusions** : Caractères ambigus (0, O, l, I) retirés
- **Aléatoire** : Utilisation du module `secrets` (cryptographiquement sûr)

### Recommandations
- ⚠️ Le fichier `establishments.js` contient les mots de passe en clair
- Ne pas publier ce fichier sur un dépôt public
- Ajouter `establishments.js` au `.gitignore`
- Utiliser HTTPS pour l'hébergement

---

## 📊 Exemple de Flux

```
1. Chef d'établissement reçoit :
   UAI: 0941234X
   MDP: Kp8Qs3Wt

2. Se connecte sur le site

3. Voit le tableau :
   ┌─────────────────┬──────────────┬────────┬────────────────┬───────────────┐
   │ Nom Prénom      │ Date naiss.  │ Niveau │ Résultat Indiv │ Résultat Éq.  │
   ├─────────────────┼──────────────┼────────┼────────────────┼───────────────┤
   │ Adèle DUPONT    │ 04/02/2009   │ 2nde   │ Bonne presta.  │ Bonne presta. │
   │ Marc MARTIN     │ 15/05/2009   │ 2nde   │ Très bonne...  │ Excellente... │
   └─────────────────┴──────────────┴────────┴────────────────┴───────────────┘

4. Peut rechercher un élève spécifique
```

---

## 🎯 Avantages

✅ **Pour les établissements**
- Un seul identifiant pour tout l'établissement
- Vue d'ensemble de tous les élèves
- Recherche rapide

✅ **Pour l'administration**
- Gestion simplifiée des identifiants
- Moins de demandes d'assistance
- Fichier CSV facile à transmettre

✅ **Pour les élèves**
- Parents/élèves peuvent demander au chef d'établissement
- Pas besoin de gérer des identifiants individuels

---

## ⚙️ Configuration Technique

### Prérequis
- Python 3.x
- Pandas (`pip install pandas openpyxl`)

### Structure des données Excel
Le fichier `Résultats.xlsx` doit contenir :
- Colonne **RNE** : Code établissement (ex: 0941234X)
- Colonnes existantes (NOM, PRENOM, etc.)

---

## 🐛 Dépannage

### Problème : "Les identifiants des établissements ne sont pas chargés"
- Vérifier que `establishments.js` existe
- Vérifier l'import dans `index.html` : `<script src="establishments.js"></script>`

### Problème : "Code UAI ou mot de passe incorrect"
- Vérifier le fichier CSV
- UAI doit être en majuscules
- Vérifier qu'il n'y a pas d'espace avant/après

### Problème : Tableau vide
- Vérifier que le champ `uai` est bien rempli dans `data.js`
- Vérifier la console JavaScript pour les erreurs

---

## 📝 Notes Importantes

1. **Régénération des mots de passe**
   - Chaque exécution du script génère de nouveaux mots de passe
   - Conserver une copie du CSV pour référence

2. **Mise à jour des données**
   - Réexécuter le script après modification du fichier Excel
   - Les nouveaux établissements auront de nouveaux mots de passe

3. **Sauvegarde**
   - Conserver `identifiants_etablissements.csv` en lieu sûr
   - Faire des copies de sauvegarde régulières

---

Date de migration : 22 décembre 2025
