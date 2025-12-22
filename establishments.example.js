// Identifiants des établissements (UAI + mot de passe)
// EXEMPLE - Ce fichier sera généré automatiquement par convert_excel_to_json.py
// NE PAS PUBLIER CE FICHIER - Il contient les mots de passe

const ESTABLISHMENTS_CREDENTIALS = [
    {
        "uai": "0940000A",
        "name": "Exemple Lycée 1",
        "password": "Exemple1",
        "department": "94"
    },
    {
        "uai": "0930000B",
        "name": "Exemple Collège 2",
        "password": "Exemple2",
        "department": "93"
    }
    // Les vrais identifiants seront générés automatiquement
    // lors de l'exécution du script Python
];

// Exporter les données
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ESTABLISHMENTS_CREDENTIALS;
}
