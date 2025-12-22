# Application Web - Résultats des Olympiades de Mathématiques

## Lien Web
https://jeancosme.github.io/resultats-olympiades/

## 📋 Description
Application web permettant aux élèves de consulter leurs résultats individuels et d'équipe aux Olympiades de Mathématiques.

## 🎯 Fonctionnalités
- ✅ Authentification par département, établissement, nom et date de naissance
- ✅ Affichage des résultats individuels (score et classement)
- ✅ Affichage des résultats d'équipe (score et classement)
- ✅ Liste des membres de l'équipe
- ✅ Statistiques globales (participants par département, établissement)
- ✅ Design moderne et responsive (ordinateur, tablette, mobile)

## 📁 Fichiers
- `index.html` - Structure de la page web
- `styles.css` - Design et mise en forme
- `script.js` - Logique de l'application
- `data.js` - Base de données des résultats (À REMPLIR)
- `Olympiades_maths.png` - Logo de l'application

## 🚀 Installation et utilisation

### 1. Préparer vos données
Ouvrez le fichier `data.js` et remplacez les données d'exemple par vos vrais résultats.

**Format requis pour chaque élève :**
```javascript
{
    department: "93",                    // 77, 93 ou 94
    establishment: "Collège Jean Jaurès", // Nom exact de l'établissement
    studentName: "Sophie Martin",         // Prénom et Nom
    birthDate: "2010-05-15",             // Format YYYY-MM-DD
    level: "3ème",                       // Niveau scolaire
    individualScore: 85,                 // Score individuel
    individualRank: "12ème sur 250",     // Classement individuel
    teamName: "Les Matheux",             // Nom de l'équipe
    teamScore: 165,                      // Score de l'équipe
    teamRank: "5ème sur 50",            // Classement de l'équipe
    teamMembers: ["Sophie Martin", "Lucas Dubois", "Emma Bernard", "Noah Petit"]
}
```

### 2. Convertir vos données Excel en JSON

#### Option A : Conversion manuelle
1. Ouvrez votre fichier `Résultats.xlsx`
2. Copiez chaque ligne de données
3. Créez un objet JavaScript dans `data.js` avec le format ci-dessus

#### Option B : Conversion automatique
Vous pouvez utiliser un convertisseur Excel vers JSON en ligne :
- https://www.convertcsv.com/excel-to-json.htm
- Exportez d'abord votre Excel en CSV
- Convertissez le CSV en JSON
- Adaptez le format au modèle requis

### 3. Lancer l'application
1. Placez tous les fichiers dans le même dossier
2. Ouvrez `index.html` dans un navigateur web (Chrome, Firefox, Edge, Safari)
3. L'application est prête à être utilisée !

## 🔐 Authentification
Les élèves doivent saisir :
1. **Département** : Choisir parmi 77, 93 ou 94
2. **Nom de l'établissement** : Saisir le nom exact (la recherche est insensible à la casse et aux accents)
3. **Nom de l'élève** : Prénom et nom (la recherche est insensible à la casse et aux accents)
4. **Date de naissance** : Sélectionner la date exacte

⚠️ **Important** : Toutes les informations doivent correspondre exactement aux données enregistrées.

## 📊 Exemple d'utilisation

1. Un élève arrive sur la page d'accueil
2. Il remplit le formulaire :
   - Département : 93
   - Établissement : Collège Jean Jaurès
   - Nom : Sophie Martin
   - Date de naissance : 15/05/2010
3. Il clique sur "Consulter mes résultats"
4. Ses résultats s'affichent :
   - Score individuel : 85 points (12ème sur 250)
   - Score d'équipe : 165 points (5ème sur 50)
   - Membres de son équipe
   - Statistiques de participation

## 🎨 Personnalisation

### Modifier les couleurs
Dans `styles.css`, modifiez les variables CSS au début du fichier :
```css
:root {
    --primary-color: #2563eb;   /* Couleur principale */
    --success-color: #059669;   /* Couleur de succès */
    --warning-color: #d97706;   /* Couleur d'avertissement */
}
```

### Changer le logo
Remplacez le fichier `Olympiades_maths.png` par votre propre image.

## 📱 Compatibilité
- ✅ Chrome, Firefox, Edge, Safari (dernières versions)
- ✅ Responsive : fonctionne sur mobile, tablette et ordinateur
- ✅ Pas besoin de serveur : fonctionne en local

## 🛠️ Support technique

### Problème : "Aucun résultat trouvé"
**Solutions** :
- Vérifiez que les données sont bien dans `data.js`
- Vérifiez l'orthographe du nom de l'élève et de l'établissement
- Vérifiez que la date de naissance est exacte
- Vérifiez que le département correspond

### Problème : Les données ne s'affichent pas
**Solutions** :
- Ouvrez la console du navigateur (F12)
- Vérifiez qu'il n'y a pas d'erreurs JavaScript
- Vérifiez que tous les fichiers sont dans le même dossier
- Vérifiez la syntaxe JSON dans `data.js`

## 📝 Notes importantes

1. **Sécurité** : Cette application affiche les données côté client. Si vous souhaitez plus de sécurité, il faudrait développer une version avec authentification serveur.

2. **Performance** : L'application peut gérer plusieurs milliers de résultats sans problème.

3. **Maintenance** : Pour ajouter de nouveaux résultats, il suffit d'éditer le fichier `data.js`.

## 🔄 Mise à jour des résultats

Pour mettre à jour les résultats après l'événement :
1. Ouvrez `data.js`
2. Ajoutez ou modifiez les entrées dans le tableau `RESULTS_DATA`
3. Sauvegardez le fichier
4. Rechargez la page dans le navigateur (F5)

## 📧 Contact
Pour toute question ou assistance, contactez l'équipe organisatrice des Olympiades de Mathématiques.

---

© 2025 Olympiades de Mathématiques - Académie de Créteil
