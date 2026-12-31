# AetherPhysique — v1.0

Application web d'apprentissage de la **Physique-Chimie** conforme au programme français, de la **Seconde jusqu'aux Classes Préparatoires (MPSI, PCSI, MP, PC, PSI)**, avec **schémas scientifiques SVG annotés** dans chaque cours et rendu **LaTeX (KaTeX)**.

🌐 **Version en ligne (GitHub Pages)** : https://kkawll.github.io/aether-physique/

## Fonctionnalités principales (v1.0)
- **Programme complet (31 chapitres)** :
  - **Lycée (16 chapitres)** : Seconde, Première Spé Physique-Chimie, Terminale Spé Physique-Chimie.
  - **Prépa (15 chapitres)** : Sup (**MPSI**, **PCSI**) et Spé (**MP**, **PC**, **PSI**).
- **30 schémas scientifiques vectoriels SVG** intégrés aux cours (dilution, atome, Snell-Descartes, circuits Ohm/RC/RLC, titrage, lentille mince, prédominance pH, cinétique $t_{1/2}$, tir parabolique, diffraction, cycle de Carnot, lunette afocale, Archimède, ondes EM, puits quantique, loi de Fourier, Venturi/Bernoulli, pile Daniell, rails de Laplace, diagramme de Bode, effet de peau…).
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
