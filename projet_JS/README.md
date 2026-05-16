# Markov Lyrics Prediction

Generateur de phrases basé sur les chaines de Markov, appliqué a des paroles de chansons.
A partir d'un mot de départ, le programme prédit les mots suivants en se basant sur les enchaînements observés dans le texte source.

## Technologies

Le projet utilise Node.js (version 18 minimum), Ramda pour la programmation fonctionnelle, et Biome pour le lint et le formatage du code.

## Installation

Installe les dépendances avec :

'bash npm install'

## Utilisation

Lance le programme avec :

'bash npm start'


Tu peux aussi utiliser 'npm run lint' pour vérifier le code, 'npm run format' pour le formater automatiquement, ou 'npm run check' pour formater et lancer le programme en une seule commande.

## Fonctionnement

Le texte source est d'abord nettoyé et découpé en liste de mots via une pipeline de transformation. Ces mots sont ensuite analysés par paires pour construire un dictionnaire associant chaque mot à ses successeurs possibles dans le texte. A partir d'un mot de départ, le programme pioche aléatoirement un successeur, puis un successeur du successeur, et ainsi de suite jusqu'à atteindre la limite fixée.

