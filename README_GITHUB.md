# 🏆 Application Web - Résultats des Olympiades de Mathématiques

Application web permettant aux élèves de consulter leurs résultats individuels et d'équipe aux Olympiades de Mathématiques de l'Académie de Créteil.

![Aperçu de l'application](Olympiades_maths.png)

## 🎯 Fonctionnalités

- ✅ **Authentification sécurisée** par département, établissement, nom et date de naissance
- 🔍 **Moteur de recherche intelligent** avec autocomplétion pour les établissements
- 📝 **Saisie flexible** des noms composés (avec ou sans tirets/espaces)
- 🎨 **Interface moderne et responsive** (mobile, tablette, desktop)
- 🏆 **Affichage des résultats** individuels et d'équipe avec mentions
- 🎉 **Message de félicitations** personnalisé

## 🚀 Démarrage rapide

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/VOTRE-USERNAME/olympiades-maths.git
   cd olympiades-maths
   ```

2. **Ouvrir l'application**
   - Double-cliquez sur `index.html`
   - Ou utilisez un serveur local

3. **Tester avec un élève**
   - Département : 94
   - Établissement : Nouveau Lycée de Vincennes
   - Nom : BLANQUET
   - Date de naissance : 24/07/2009

## 📊 Mettre à jour les données

Pour intégrer vos propres résultats Excel :

1. Placez votre fichier Excel `Résultats.xlsx` dans le dossier
2. Installez les dépendances Python :
   ```bash
   pip install pandas openpyxl
   ```
3. Exécutez le script de conversion :
   ```bash
   python convert_excel_to_json.py
   ```
   Ou double-cliquez sur `convertir_excel.bat` (Windows)

Le fichier `data.js` sera automatiquement mis à jour.

## 🛠️ Structure du projet

```
olympiades-maths/
├── index.html              # Page principale
├── styles.css              # Feuille de styles
├── script.js               # Logique JavaScript
├── data.js                 # Base de données (JSON)
├── convert_excel_to_json.py # Script de conversion
├── convertir_excel.bat     # Raccourci Windows
├── README.md               # Ce fichier
├── GUIDE_CONVERSION.md     # Guide de conversion détaillé
├── INSTRUCTIONS.md         # Instructions rapides
├── Olympiades_maths.png    # Logo des Olympiades
└── academie-creteil.png    # Logo de l'Académie
```

## 📱 Compatibilité

- ✅ Chrome, Firefox, Edge, Safari (dernières versions)
- ✅ Responsive : fonctionne sur mobile, tablette et ordinateur
- ✅ Pas besoin de serveur : fonctionne en local

## 🎨 Personnalisation

### Modifier les couleurs
Éditez les variables CSS dans `styles.css` :
```css
:root {
    --primary-color: #2563eb;   /* Couleur principale */
    --success-color: #059669;   /* Couleur de succès */
    --warning-color: #d97706;   /* Couleur d'avertissement */
}
```

### Changer les logos
Remplacez les fichiers :
- `Olympiades_maths.png` - Logo des Olympiades
- `academie-creteil.png` - Logo de l'Académie

## 🔒 Sécurité et confidentialité

⚠️ **Important** : Les données sont stockées côté client dans le fichier `data.js`. Pour une version production avec des données sensibles :
- Utilisez un backend avec authentification serveur
- Ne publiez pas le fichier `data.js` sur un dépôt public
- Considérez l'utilisation d'une API sécurisée

## 📄 Format des données

Structure JSON attendue dans `data.js` :
```javascript
{
    "department": "94",
    "establishment": "Nouveau Lycée de Vincennes",
    "studentName": "Prénom NOM",
    "birthDate": "2009-07-24",
    "level": "Seconde",
    "individualResult": "Prestation honorable.",
    "teamResult": "Bonne prestation"
}
```

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer de nouvelles fonctionnalités
- Améliorer la documentation

## 📝 Licence

Ce projet est destiné à un usage éducatif pour l'Académie de Créteil.

## 📧 Contact

Pour toute question ou assistance, contactez l'équipe organisatrice des Olympiades de Mathématiques.

---

© 2025 Olympiades de Mathématiques - Académie de Créteil
