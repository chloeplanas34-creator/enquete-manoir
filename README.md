# Dossiers Noirs — jeu d'enquête (ex « L'Affaire du Manoir Rougemont »)

Jeu d'investigation en français, 100 % navigateur (HTML/CSS/JS, aucune dépendance, sauvegarde locale).
Jouable ici : https://chloeplanas34-creator.github.io/enquete-manoir/

## Le jeu
Vous incarnez un détective. Chaque affaire propose :
- **des scènes à explorer** (plan des lieux, objets, documents, photos, SMS, énigmes à code / message chiffré, analyses de laboratoire) ;
- **des interrogatoires interactifs** : choix du ton (courtois / neutre / ferme), jauges de *confiance* et de *pression*, présentation de pièces, contradictions, confidences et aveux ;
- **un tableau d'enquête** : cartes déplaçables, ficelles à tendre entre les pièces, déductions qui deviennent de nouvelles cartes ;
- **un carnet** : notes, déclarations, chronologie, hypothèses (avec détection d'incohérences), journal ;
- **fausses pistes, rebondissements, plusieurs fins** selon vos déductions et la solidité de vos preuves ;
- **une progression** : rangs de détective (Stagiaire → Grand Détective), XP, étoiles, 13 récompenses, statistiques, archives.

## Les affaires
1. **L'Affaire du Manoir Rougemont** (★) — le dossier d'origine, enrichi.
2. **Le Dernier Rideau** (★★) — un lustre s'effondre en pleine première.
3. **Le Nord-Express n° 13** (★★★) — meurtre en voiture-lit.
4. **Le Phare de Kermor** (★★★★) — ce que la tempête a laissé sur les rochers.

## Structure
```
index.html            point d'entrée
css/style.css         ambiance bureau de détective
js/art.js             portraits, décors, plans, bureau (SVG générés)
js/audio.js           ambiance et bruitages (WebAudio, sans fichier)
js/engine.js          moteur : faits, déductions, interrogatoires, XP, badges
js/ui.js              écrans et interactions
js/cases/*.js         un fichier de scénario par affaire
tests/validate.html   validateur + simulateur de joueur (ouvrir dans un navigateur)
```

## Ajouter une affaire
Créer `js/cases/<id>.js` sur le modèle de `manoir.js` (`CASES.push({...})`), l'ajouter dans `index.html`
et ouvrir `tests/validate.html` : il vérifie les références, simule un joueur et liste les fins atteignables.
