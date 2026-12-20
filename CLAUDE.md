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
Source : « Charte graphique MRCP » du 27/11/2026 (hors dépôt, dans `C:\Users\33658\mrcp-site-sources`).
- Couleurs : vert MRCP `#62AD3A` (accents), vert vif `#8DD45A` (mots forts sur fond noir),
  vert foncé `#3E7A22` (texte vert sur fond clair), vert pâle `#EEF7E8` (mentions « à définir »),
  noir `#0B0B0B` (bandeaux), blanc (fond des pages), gris ligne `#E3E5E2` (filets).
- Polices : Exo 2 Black italique majuscules pour les titres, Inter pour le texte.
  Hébergées dans `assets/fonts/` (woff2, sous-ensemble latin, licence OFL), aucun appel à Google Fonts.
- Éléments : damier, barre verte dégradée sous le bloc logo, biseau vert devant chaque titre de section.
- Logo : `assets/img/logo-mrcp.png`, toujours sur fond blanc (jamais sur noir : le buggy disparaît).

## AssoConnect
Le club a aussi un site AssoConnect : https://mini-racing-club-palois.assoconnect.com/page/1708849-presentation
Il reste l'outil d'adhésion en ligne, de paiement et de gestion des membres. Notre site est la vitrine
et renvoie vers AssoConnect pour adhérer. Ne pas refaire ces fonctions ici.

## Arborescence
```
index.html          Accueil + présentation
live.html           Live YouTube
chrono.html         Chrono (dashboard MRCP intégré)
calendrier.html     Calendrier + résultats
photos.html         Photos (pistes ; d'autres photos à venir, choisies par Alexis)
adhesion.html       Adhésion
contact.html        Contact, accès, horaires, bureau
assets/css/style.css
assets/js/main.js
assets/img/         logo, photos de la piste
documents/          PDF publics du club (bulletins, autorisation parentale, règlement intérieur)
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

### Live (`live.html`)
- Lecteur **YouTube en direct** de la chaîne du club :
  `https://www.youtube.com/embed/live_stream?channel=UCIzJAAUF3gJn5-x7nEO-UTQ`
  avec un message de repli « Pas de live en cours » et un lien vers la chaîne.
  Le live tourne en principe de 8h à 20h.

### Chrono (`chrono.html`)
- Le dashboard MRCP existant affiché dans une iframe, avec des liens plein écran, sessions et records.
  Phase 2 : afficher les temps en direct. Les données vivent sur le serveur local du club
  (`live_decoder_state.json`, non accessible depuis Internet). Il faudra donc d'abord les publier vers l'extérieur
  (Firebase Realtime DB, ou commit JSON régulier). Ne pas l'implémenter sans validation.

### Calendrier + résultats (`calendrier.html`)
- Liste des événements à venir : courses, endurances 8h Tamiya M-chassis, Challenge Chocolatine 2027 (interclub TT 1/8),
  formations du dimanche matin.
- Données dans un fichier `assets/data/calendrier.json`, facile à modifier sans toucher au HTML.
- Résultats passés : liens vers le dashboard MRCP et les pages de session existantes.

### Adhésion (`adhesion.html`)
- Tarifs et démarche d'adhésion.
- Téléchargement des documents (`documents/` : fiche d'adhésion, règlement intérieur, renseignements).

### Contact (`contact.html`)
- Adresse et itinéraire, horaires, bureau, liens Facebook (https://www.facebook.com/MiniRacingClubPalois), AssoConnect et YouTube.
- Contact : `mrcp.pau.diffusion@gmail.com` (lien `mailto:`) et téléphone. Pas de formulaire nécessitant un back-end.

## Contenus
Déjà intégrés (sources : règlement intérieur, bulletins et visuels 2027) : horaires, adresse, contact, tarifs 2027,
les trois pistes, le bureau 2027, les PDF publics.
Dashboard chrono MRCP : https://mrcp-dashboard.github.io/mrcp-dashboard/index_v2.html#/ (routes `#/sessions`, `#/records-club`).
Restent à fournir : dates du calendrier pas encore fixées (Challenge Chocolatine, endurance, formations).
En attendant, utiliser des **textes de remplissage clairement marqués** `[À COMPLÉTER]`, jamais d'informations inventées
présentées comme réelles.

**Le dépôt est public et `documents/` est publié** : n'y mettre que des documents destinés au public
(bulletins vierges, règlement). Les documents internes (qui fait quoi, suivi des chantiers, captures d'administration)
restent dans `C:\Users\33658\mrcp-site-sources`, hors du dépôt.

## Travail à deux
Alexis et Grégoire travaillent en parallèle sur la branche `main`, chacun avec son Claude Code.
Chaque push sur `main` est publié en ligne environ une minute plus tard.
- Avant de commencer : `git pull`. Juste avant chaque push : `git pull --rebase`.
- Petites modifications poussées vite, pour limiter les conflits.
- En cas de conflit : ne jamais choisir une version à l'aveugle ni écraser le travail de l'autre.
  Montrer le conflit et demander.
- Jamais de `git push --force`, de `reset --hard` ni de réécriture de l'historique de `main`.
- L'en-tête et le pied de page (copiés dans les 4 pages) et `assets/css/style.css` sont partagés par tout le site :
  prévenir avant de les modifier en profondeur.
- Le dossier `mrcp-site-sources` n'existe que sur le PC d'Alexis : le demander à Alexis si besoin.
- Montrer ce qui va partir et attendre l'accord avant de commiter et de pousser.

## Règles de travail
- Petites modifications, commits clairs, en français.
- Tester en local (`python -m http.server`) avant chaque push.
- Ne jamais committer de secret : clé de stream YouTube, mots de passe, tokens.
- Publication : Settings → Pages → branche `main`, dossier `/` (racine).
