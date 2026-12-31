# AetherPhysique — v1.2 (Programme complet 64 chapitres · PWA)

Application web installable (**PWA**) d'apprentissage de la **Physique-Chimie** conforme au programme français, de la **Seconde jusqu'aux Classes Préparatoires (MPSI, PCSI, MP, PC, PSI)**, avec **schémas scientifiques SVG annotés**, rendu **LaTeX (KaTeX)** et **mode hors-ligne**.

🌐 **Version en ligne (GitHub Pages)** : https://kkawll.github.io/aether-physique/

## Installer comme application (PC & Mobile)
- **PC (Chrome / Edge)** : ouvre https://kkawll.github.io/aether-physique/ puis clique sur l'icône **Installer** dans la barre d'adresse (ou via **Paramètres ⚙ → Installer l'application**).
- **Android (Chrome)** : ouvre le lien puis **Menu ⋮ → Installer l'application**.
- **iPhone / iPad (Safari)** : ouvre le lien puis **Partager → Sur l'écran d'accueil**.
- **Mode hors-ligne** : une fois ouverte une première fois, l'appli fonctionne même sans connexion internet grâce au Service Worker (`sw.js`).

## Fonctionnalités principales (v1.2)
- **Programme complet (64 chapitres alignés sur Hatier 2nde/1ère/Term, Dunod Tout-en-Un MPSI/PCSI/MP/PC/PSI et H-Prépa Chimie)** :
  - **Lycée (24 chapitres)** : Seconde (7), Première Spé (8), Terminale Spé (9).
  - **Prépa (40 chapitres)** : Sup (**MPSI** 8, **PCSI** 8) et Spé (**MP** 8, **PC** 8, **PSI** 8).
- **40 schémas scientifiques vectoriels SVG** intégrés aux cours (dilution, atome, VSEPR, radioactivité, photoélectrique, Snell-Descartes, circuits Ohm/RC/RLC, titrage, lentille mince, prédominance pH, cinétique $t_{1/2}$, tir parabolique, diffraction, Michelson, Gauss, Lorentz, Coriolis, corde stationnaire, cycle de Carnot, lunette afocale, Archimède, ondes EM, puits quantique, effet tunnel, loi de Fourier, Venturi/Bernoulli, pile Daniell, diagramme E-pH, rails de Laplace, diagramme de Bode, effet de peau…).
- **Parcours pédagogique par chapitre** : cours détaillé + schéma + exemple résolu pas à pas → série de **10 exercices** (validation ≥ 80 %) → **test de conclusion**.
- **📐 Démonstrations de lois exigibles** (Terminale Spé & Prépa) dans le Cours et dans l'Espace Révision.
- **Espace Révision complet** : **Flashcards**, **QCM Flash**, **Cartes Mentales**, **Fiches de révision**, **Rédaction DS/Concours** et **Démonstrations**.
- **Système de Rangs & XP indépendant** (**Fer → Légende**, 2400 XP par parcours, désactivable dans les paramètres) pour le **Lycée** et chaque filière **Prépa**.
- **Personnalisation & ergonomie** : Français / Anglais, mode Sombre / Clair, **palette de 8 couleurs de thème** (**Bleu** par défaut), effets sonores, format **PC** et **Téléphone**.

## Lancer en local
Aucune dépendance ni build requis :
- Ouvrez directement `index.html` dans votre navigateur, **ou**
- Lancez le serveur local PowerShell :
  ```powershell
  powershell -ExecutionPolicy Bypass -File .\serve.ps1 -Port 8096
  ```
  Puis ouvrez `http://127.0.0.1:8096/`.
