# Belote entre potes ! : installer le jeu sur votre téléphone

Ce dossier contient le jeu en version installable : une icône sur l'écran d'accueil, un affichage plein écran, et le jeu fonctionne hors connexion. Il doit d'abord être mis en ligne une fois. GitHub Pages fait ça gratuitement.

## 1. Mettre le jeu en ligne avec GitHub Pages (environ 10 minutes, depuis un ordinateur)

1. Créez un compte gratuit sur github.com, si vous n'en avez pas.
2. Cliquez sur **New repository** (le bouton « + » en haut à droite). Nommez-le `belote`, choisissez **Public**, puis cliquez sur **Create repository**.
3. Sur la page du dépôt, cliquez sur le lien **uploading an existing file**. Faites glisser tout le contenu de ce dossier : les fichiers (`index.html`, `manifest.webmanifest`, `sw.js`, les images `.png`) **et le dossier `cards`** avec les cartes. Avec Chrome ou Edge, le dossier se glisse tel quel. Cliquez ensuite sur **Commit changes**.
4. Allez dans **Settings** puis **Pages**. Sous « Branch », choisissez `main`, laissez le dossier `/ (root)`, puis cliquez sur **Save**.
5. Après une minute ou deux, l'adresse du jeu s'affiche en haut de cette page. Elle ressemble à `https://votre-identifiant.github.io/belote/`.

## 2. Installer le jeu sur le téléphone

- **iPhone (Safari)** : ouvrez l'adresse, touchez le bouton Partager (le carré avec une flèche), puis **Sur l'écran d'accueil**.
- **Android (Chrome)** : ouvrez l'adresse, touchez le menu ⋮, puis **Installer l'application** ou **Ajouter à l'écran d'accueil**.

L'icône « Belote potes » apparaît sur l'écran d'accueil. Après une première ouverture avec une connexion, le jeu marche aussi en mode avion.

## 3. Jouer avec des amis

Vos amis n'ont besoin ni de compte ni d'appli : il leur suffit d'ouvrir le lien.

1. Dans le jeu, ouvrez le menu (☰), puis **Jouer avec des amis**. Indiquez votre prénom et touchez **Créer une table**.
2. Un code de 5 lettres s'affiche. Touchez **Partager le lien** pour l'envoyer par SMS ou WhatsApp. Vos amis peuvent aussi ouvrir le jeu, toucher **Jouer avec des amis** et taper le code.
3. Le premier arrivé s'assoit en face de vous (votre partenaire), les suivants à côté. Le bouton ⇄ change un joueur de place. Les places vides sont tenues par l'ordinateur.
4. Touchez **Lancer la partie**. Le type de jeu, l'objectif et la difficulté de l'ordinateur sont ceux de votre menu.

À savoir :
- C'est le téléphone de celui qui crée la table qui fait tourner la partie : il doit garder le jeu ouvert à l'écran, sans le mettre en veille.
- Si un ami perd la connexion, l'ordinateur joue à sa place. Il peut revenir avec le même lien.
- Il faut une connexion internet (wifi ou 4G/5G). Les messages passent par des serveurs relais publics gratuits ; ils sont chiffrés avec le code de la table.

## Mettre à jour le jeu

Remplacez les fichiers sur GitHub par ceux de la nouvelle version. Les téléphones la récupèrent la fois suivante où ils ouvrent le jeu avec une connexion. Il faut parfois l'ouvrir deux fois.


© 2026 Nico Vernay – Tous droits réservés. Cartes : dessins de Chris Aguilar (licence LGPL 3.0, voir cards/LICENSE.txt).
