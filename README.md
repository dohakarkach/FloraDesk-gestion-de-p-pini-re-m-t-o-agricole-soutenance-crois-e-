# 🌱 FloraDesk — Gestion de pépinière & météo agricole

## 📌 Présentation du projet

**FloraDesk** est une application web de gestion de pépinière qui permet de gérer un inventaire de plantes et de consulter la météo d'une ville afin d'adapter les besoins d'arrosage aux conditions météorologiques.

Ce projet a été réalisé individuellement dans le cadre du Sprint 3 de la formation **YouCode — UM6P**.

## 🎯 Objectifs

- Simplifier la gestion du stock des plantes.
- Calculer automatiquement les indicateurs du tableau de bord.
- Faciliter la recherche, le filtrage et le tri des plantes.
- Consulter les conditions météorologiques d'une ville.
- Fournir des conseils d'arrosage adaptés à la météo.

## ✨ Fonctionnalités

### 📊 Tableau de bord
- Affichage du nombre total de références.
- Calcul de la quantité totale en stock.
- Calcul de la valeur totale du stock en DH.
- Mise à jour automatique des indicateurs après chaque modification.

### 🌦️ Météo agricole
- Recherche météo par nom de ville.
- Récupération des coordonnées géographiques avec Open-Meteo Geocoding.
- Consultation de la température, du vent et des précipitations.
- Affichage de conseils d'arrosage.
- Indicateur de chargement pendant les requêtes.
- Gestion des erreurs : ville introuvable ou problème de connexion.

### 🪴 Gestion de l'inventaire
- Affichage des plantes sous forme de cartes.
- Ajout de nouvelles plantes.
- Modification des informations d'une plante.
- Suppression avec confirmation.
- Validation des formulaires.
- Détection des stocks critiques lorsque la quantité est inférieure ou égale à 5.

### 🔎 Recherche, filtrage et tri
- Recherche par nom commun ou scientifique.
- Filtrage par catégorie.
- Tri par nom, prix ou quantité.
- Message informatif lorsqu'aucun résultat ne correspond à la recherche.

## 🛠️ Technologies utilisées

- **HTML5** : structure de l'application.
- **CSS3** : mise en page et design responsive.
- **JavaScript ES6+** : logique et interactions dynamiques.
- **Open-Meteo API** : récupération des données météorologiques.
- **JSON** : stockage initial des données des plantes.
- **Git & GitHub** : gestion de versions et suivi du projet.

## 🌐 API utilisée

Le projet utilise l'API gratuite **Open-Meteo**, sans clé API.

Deux requêtes sont nécessaires :

1. **Geocoding API** : recherche d'une ville et récupération de sa latitude et longitude.
2. **Forecast API** : récupération des données météorologiques à partir des coordonnées.

Documentation : https://open-meteo.com/

## 🚀 Installation et lancement

1. Cloner le dépôt GitHub :

   ```bash
   git clone URL_DU_DEPOT
   ```

2. Accéder au dossier du projet