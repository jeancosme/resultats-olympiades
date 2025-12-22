# Script pour chiffrer le fichier establishments.js
# Ce fichier chiffré peut être publié sur GitHub en toute sécurité

import json
import base64
import sys
try:
    from getpass import getpass
except:
    def getpass(prompt):
        print(prompt, end='', flush=True)
        return input()

def simple_encrypt(data, key):
    """Chiffrement XOR simple (à améliorer pour production)"""
    key_bytes = key.encode('utf-8')
    data_bytes = data.encode('utf-8')
    encrypted = bytearray()
    
    for i, byte in enumerate(data_bytes):
        encrypted.append(byte ^ key_bytes[i % len(key_bytes)])
    
    return base64.b64encode(encrypted).decode('utf-8')

def encrypt_establishments():
    """Chiffre le fichier establishments.js"""
    print("="*60)
    print("🔐 Chiffrement du fichier establishments.js")
    print("="*60 + "\n")
    
    # Demander le mot de passe maître
    master_password = getpass("Entrez le mot de passe maître pour chiffrer : ")
    master_password_confirm = getpass("Confirmez le mot de passe maître : ")
    
    if master_password != master_password_confirm:
        print("❌ Les mots de passe ne correspondent pas!")
        return
    
    if len(master_password) < 8:
        print("❌ Le mot de passe doit contenir au moins 8 caractères!")
        return
    
    # Lire le fichier establishments.js
    try:
        with open('establishments.js', 'r', encoding='utf-8') as f:
            content = f.read()
            
        # Extraire les données JSON
        start = content.find('[')
        end = content.rfind(']') + 1
        json_data = content[start:end]
        
        # Chiffrer
        encrypted = simple_encrypt(json_data, master_password)
        
        # Écrire le fichier chiffré
        with open('establishments_encrypted.js', 'w', encoding='utf-8') as f:
            f.write("// Fichier chiffré - Ne contient pas de mots de passe en clair\n")
            f.write("// Nécessite un mot de passe maître pour déchiffrer\n\n")
            f.write("const ENCRYPTED_CREDENTIALS = ")
            f.write(json.dumps({"data": encrypted}, indent=4))
            f.write(";\n\n")
            f.write("// Exporter les données\n")
            f.write("if (typeof module !== 'undefined' && module.exports) {\n")
            f.write("    module.exports = ENCRYPTED_CREDENTIALS;\n")
            f.write("}\n")
        
        print("✅ Fichier establishments_encrypted.js créé avec succès!")
        print(f"📝 Taille du fichier chiffré : {len(encrypted)} caractères")
        print("\n⚠️  IMPORTANT :")
        print("   - Notez bien le mot de passe maître")
        print("   - Ce mot de passe sera demandé sur le site web")
        print("   - Ne le perdez pas, sinon vous ne pourrez plus déchiffrer les identifiants!")
        
    except FileNotFoundError:
        print("❌ Fichier establishments.js non trouvé!")
    except Exception as e:
        print(f"❌ Erreur : {str(e)}")

if __name__ == "__main__":
    encrypt_establishments()
    input("\nAppuyez sur Entrée pour fermer...")
