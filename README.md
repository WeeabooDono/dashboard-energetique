# ⚡ Exercice Technique --- Angular 21

## Smart Energy Dashboard

------------------------------------------------------------------------

## 🎯 Objectif

Développer un **dashboard énergétique temps réel** permettant de :

1.  Afficher l'état courant de chaque centrale électrique
2.  Afficher un résumé agrégé par région
3.  Détecter les centrales en surcharge

L'exercice est réalisé en **Angular 21**. 


------------------------------------------------------------------------

## 🧩 Contexte

Des centrales électriques envoient une mesure de consommation toutes les
secondes.

Chaque centrale possède :

-   Un identifiant
-   Un nom
-   Une région
-   Une capacité maximale (MW)

Chaque mesure contient :

-   L'identifiant de la centrale
-   Un timestamp
-   Une consommation instantanée (MW)

------------------------------------------------------------------------

## 📋 Travail demandé

### 1️⃣ Tableau des centrales

Afficher des cards par centrales contenant :

-   Nom
-   Consommation actuelle (dernière mesure reçue)
-   Capacité maximale
-   Pourcentage de charge
-   Indicateur visuel :

| Charge | Statut |
|--------|--------|
| < 70%  | 🟢 |
| 70–90% | 🟡 |
| > 90%  | 🔴 |

------------------------------------------------------------------------

### 2️⃣ Résumé par région

Afficher pour chaque région :

-   Consommation totale actuelle
-   Capacité totale
-   Pourcentage global de charge
------------------------------------------------------------------------

### 3️⃣ Centrales en surcharge

Une partie doit contenir les centrales dont la charge dépasse **95 %**.

## 🏁 Résultat attendu

Un dashboard fonctionnel, réactif et correctement structuré, prêt pour
un contexte production.
