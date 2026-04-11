# Script d'envoi des identifiants aux établissements
# Olympiades de Mathématiques - Académie de Créteil

import csv
import smtplib
import getpass
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

# ============================================================
#  CONFIGURATION - à adapter selon le compte utilisé
# ============================================================
SMTP_SERVER = "smtp.ac-grenoble.fr"   # Remplacer par smtp.ac-creteil.fr pour l'inspecteur
SMTP_PORT   = 587
EXPEDITEUR  = "jean-cosme.garnier@ac-grenoble.fr"  # Adresse de l'expéditeur

SIGNATURE   = """Cordialement,

Jean-Cosme Garnier
Académie de Créteil"""

CSV_FILE    = "identifiants_etablissements.csv"
URL_SITE    = "https://jeancosme.github.io/resultats-olympiades/"
# ============================================================

def construire_emails(uai):
    """Retourne la liste des adresses email pour un UAI donné."""
    # Cas particulier : UAI fusionné (ex: 0930119Z-0932229T)
    if "-" in uai:
        uais = uai.split("-")
        return [f"ce.{u}@ac-creteil.fr" for u in uais]
    return [f"ce.{uai}@ac-creteil.fr"]

def construire_message(nom_etab, uai, mot_de_passe):
    """Construit le corps de l'email."""
    return f"""Madame, Monsieur,

Vous trouverez ci-dessous vos identifiants pour consulter les résultats \
de vos élèves aux Olympiades de Mathématiques 2026 :

  Lien     : {URL_SITE}
  Code UAI : {uai}
  Mot de passe : {mot_de_passe}

Ces identifiants sont strictement personnels et propres à votre établissement.

{SIGNATURE}"""

def envoyer_emails():
    # Demander le mot de passe sans l'afficher
    print("=" * 60)
    print("Envoi des identifiants - Olympiades de Mathématiques 2026")
    print("=" * 60)
    print(f"\nExpéditeur : {EXPEDITEUR}")
    print(f"Serveur    : {SMTP_SERVER}:{SMTP_PORT}\n")
    mot_de_passe_smtp = getpass.getpass("Mot de passe du compte expéditeur : ")

    # Lire le CSV
    with open(CSV_FILE, encoding="utf-8-sig") as f:
        reader = csv.DictReader(f, delimiter=";")
        etablissements = list(reader)

    print(f"\n{len(etablissements)} établissements à traiter...\n")

    envoyes  = []
    echecs   = []

    try:
        serveur = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        serveur.starttls()
        serveur.login(EXPEDITEUR, mot_de_passe_smtp)

        for etab in etablissements:
            uai      = etab["UAI"]
            mdp      = etab["Mot de passe"]
            nom      = etab["Nom Établissement"]
            destinataires = construire_emails(uai)

            for dest in destinataires:
                try:
                    msg = MIMEMultipart()
                    msg["From"]    = EXPEDITEUR
                    msg["To"]      = dest
                    msg["Subject"] = "Olympiades de Mathématiques 2026 – Identifiants de connexion"
                    msg.attach(MIMEText(construire_message(nom, uai, mdp), "plain", "utf-8"))

                    serveur.sendmail(EXPEDITEUR, dest, msg.as_string())
                    print(f"  ✅ {dest}  ({nom})")
                    envoyes.append(dest)

                except Exception as e:
                    print(f"  ❌ {dest}  ({nom}) — Erreur : {e}")
                    echecs.append((dest, str(e)))

        serveur.quit()

    except smtplib.SMTPAuthenticationError:
        print("\n❌ Authentification échouée. Vérifiez votre mot de passe.")
        return
    except Exception as e:
        print(f"\n❌ Impossible de se connecter au serveur : {e}")
        return

    # Rapport final
    print("\n" + "=" * 60)
    print(f"RAPPORT : {len(envoyes)} envoyé(s)  |  {len(echecs)} échec(s)")
    if echecs:
        print("\nÉchecs :")
        for dest, err in echecs:
            print(f"  - {dest} : {err}")
    print("=" * 60)

if __name__ == "__main__":
    envoyer_emails()
    input("\nAppuyez sur Entrée pour fermer...")
