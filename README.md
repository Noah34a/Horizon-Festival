# Horizon Festival

## Présentation

Horizon est une application qui permet de consulter le programme d'un festival sur deux jours et de sélectionner les concerts auxquels on souhaite assister.

Le projet est réalisé en React, JavaScript et CSS. Toutes les données sont locales.

## Choix de conception

### Loi de Fitts

J'ai fait des boutons assez grands pour pouvoir appuyer facilement dessus sur un téléphone, notamment lorsqu'on est dans la foule.

### Loi de Hick

J'ai mis seulement deux boutons pour choisir la journée (Samedi et Dimanche). Cela permet de trouver rapidement le programme souhaité sans avoir à chercher dans plusieurs menus.

### Loi de Miller

J'ai gardé uniquement les informations importantes pour chaque concert : le nom de l'artiste, le style, l'horaire et la scène. Cela permet de retenir plus facilement les informations.

### Loi de Gestalt

J'ai regroupé les informations de chaque concert dans un même bloc et séparé les différents concerts par un espace. Cela permet de mieux distinguer chaque artiste.

### Loi de Jakob

J'ai utilisé des boutons Ajouter et Retirer, comme dans la plupart des applications de favoris. L'utilisateur n'a donc pas besoin d'apprendre un nouveau fonctionnement.

## Choix visuels

J'ai choisi un fond clair avec du texte foncé pour que l'application reste lisible en plein soleil.

J'ai également gardé la même disposition des concerts dans le programme et dans la sélection pour ne pas perdre l'utilisateur.

## Lancement

- npm install
- npm run dev