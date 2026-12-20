# Site web du MRCP (Mini Racing Club Palois)

## Contexte
Site vitrine du club de modélisme RC MRCP (Pau). Il est géré par Alexis, avec éventuellement Grégoire (président), collaborateur du repo.
Hébergement : **GitHub Pages**, gratuit, sans nom de domaine pour l'instant (`<compte>.github.io/<repo>`).
Langue du site : français.

## Stack technique
- HTML, CSS et JS **statiques**, **sans framework ni étape de build**. Il faut pouvoir publier par un simple `git push`.
- Un seul fichier CSS commun (`assets/css/style.css`) et un JS commun léger (`assets/js/main.js`).
- Responsive, pensé d'abord pour le mobile : la plupart des visiteurs viennent du téléphone, souvent depuis la piste.
- Pas de dépendance externe lourde. Les polices système suffisent.
- Accessibilité : bons contrastes, textes alternatifs sur les images, navigation au clavier.

## Charte graphique
- Couleurs du logo MRCP : **vert course** (environ `#3fbf3f`, à ajuster sur le logo), **noir** (`#0d0d0d`), **blanc**.
  Accent secondaire possible : un gris anthracite pour les fonds de cartes.
- Ambiance course, sportive et dynamique, sans surcharge.
- Logo : `assets/img/logo-mrcp.png`, fourni par Alexis.

## Arborescence
```
index.html          Accueil + présentation
live.html           Live YouTube + chrono
calendrier.html     Calendrier + résultats
adhesion.html       Adhésion + contact
assets/css/style.css
assets/js/main.js
assets/img/         logo, photos de la piste
documents/          PDF du club (règlement, fiche d'adhésion, renseignements…)
```
Le menu de navigation est identique sur toutes les pages (header + footer).

## Contenu des pages

### Accueil (`index.html`)
- Bandeau avec le logo, un slogan et un bouton « Voir le live ».
- Présentation du club : historique et esprit.
- La piste : photos, surfaces (bitume et TT).
- Catégories : TT 1/8 thermique et électrique, TT 1/10 2RM et 4RM, Tamiya M-chassis.
- Horaires d'ouverture, accès et plan (lien Google Maps).
- Encarts vers les autres pages.

### Live + chrono (`live.html`)
- Lecteur **YouTube en direct** de la chaîne du club :
  `https://www.youtube.com/embed/live_stream?channel=UCIzJAAUF3gJn5-x7nEO-UTQ`
  avec un message de repli « Pas de live en cours » et un lien vers la chaîne.
  Le live tourne en principe de 8h à 20h.
- Rubrique **chrono du jour** : pour l'instant un simple lien vers le dashboard MRCP existant.
  Phase 2 : afficher les temps en direct. Les données vivent sur le serveur local du club
  (`live_decoder_state.json`, non accessible depuis Internet). Il faudra donc d'abord les publier vers l'extérieur
  (Firebase Realtime DB, ou commit JSON régulier). Ne pas l'implémenter sans validation.

### Calendrier + résultats (`calendrier.html`)
- Liste des événements à venir : courses, endurances 8h Tamiya M-chassis, Challenge Chocolatine 2027 (interclub TT 1/8),
  formations du dimanche matin.
- Données dans un fichier `assets/data/calendrier.json`, facile à modifier sans toucher au HTML.
- Résultats passés : liens vers le dashboard MRCP et les pages de session existantes.

### Adhésion + contact (`adhesion.html`)
- Tarifs et démarche d'adhésion.
- Téléchargement des documents (`documents/` : fiche d'adhésion, règlement intérieur, renseignements).
- Contact : adresse Gmail du club (à fournir) via un lien `mailto:`. Pas de formulaire nécessitant un back-end.

## Contenus à fournir par Alexis
Horaires, tarifs, adresse, texte de présentation, photos et PDF existants (règlements, fiche d'adhésion, renseignements).
En attendant, utiliser des **textes de remplissage clairement marqués** `[À COMPLÉTER]`, jamais d'informations inventées
présentées comme réelles.

## Règles de travail
- Petites modifications, commits clairs, en français.
- Tester en local (`python -m http.server`) avant chaque push.
- Ne jamais committer de secret : clé de stream YouTube, mots de passe, tokens.
- Publication : Settings → Pages → branche `main`, dossier `/` (racine).
