# 🎉 Application Web Olympiades - PRÊTE À L'EMPLOI

## ✅ Vos données ont été converties avec succès !

**1404 résultats** sont maintenant disponibles dans l'application.

---

## 🚀 Comment utiliser l'application

### Pour tester l'application :

1. **Ouvrez** le fichier `index.html` dans un navigateur
2. **Remplissez le formulaire** avec les informations d'un élève :
   - Département : 94 (par exemple)
   - Établissement : Nouveau Lycée de Vincennes
   - Nom de l'élève : Aurélien BLANQUET
   - Date de naissance : 24/07/2009

3. **Cliquez** sur "Consulter mes résultats"

---

## 📊 Structure de vos données

Vos données Excel ont été converties avec les informations suivantes :

✅ **Département** : Extrait automatiquement du code RNE (77, 93, 94)
✅ **Établissement** : Nom complet de l'établissement
✅ **Nom de l'élève** : Prénom + Nom
✅ **Date de naissance** : Format AAAA-MM-JJ
✅ **Niveau** : Seconde (par défaut)
✅ **Résultat individuel** : Appréciation textuelle
✅ **Résultat d'équipe** : Appréciation textuelle

---

## 🔄 Pour mettre à jour les données

Si vous modifiez le fichier Excel `Résultats.xlsx` :

```powershell
C:/Python313/python.exe convert_excel_to_json.py
```

Le fichier `data.js` sera automatiquement régénéré.

---

## 📱 Partage de l'application

### Option 1 : Fichiers locaux
Copiez tous les fichiers sur une clé USB ou envoyez-les par email

### Option 2 : Hébergement web
Uploadez les fichiers sur un serveur web :
- GitHub Pages (gratuit)
- Netlify (gratuit)
- Vercel (gratuit)

---

## 🔐 Important - Confidentialité

⚠️ **Les données sont visibles dans le code source** (fichier data.js)

Si vous souhaitez plus de sécurité :
- Ne partagez pas le fichier data.js publiquement
- Utilisez l'application en local uniquement
- Ou développez une version avec authentification serveur

---

## 🎨 Personnalisation

### Changer les couleurs
Éditez le fichier `styles.css` (lignes 2-15)

### Changer le logo
Remplacez le fichier `Olympiades_maths.png`

### Modifier les textes
Éditez le fichier `index.html`

---

## 📞 Exemples d'élèves pour tester

Voici quelques exemples d'élèves dans la base de données :

| Nom | Date de naissance | Établissement | Département |
|-----|-------------------|---------------|-------------|
| Aurélien BLANQUET | 24/07/2009 | Nouveau Lycée de Vincennes | 94 |
| Adèle VINEL--JAHARD | 04/02/2009 | Nouveau Lycée de Vincennes | 94 |
| Billy WANG | 16/09/2008 | Nouveau Lycée de Vincennes | 94 |

---

## ✨ Félicitations !

Votre application est **100% fonctionnelle** et prête à être utilisée ! 🎉

Les élèves peuvent maintenant consulter leurs résultats en toute simplicité.