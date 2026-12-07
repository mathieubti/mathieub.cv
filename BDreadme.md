# BDreadme — ajouter un épisode de « Les aventures du Bouclier »

Un épisode = un fichier dans `_episodes/` (français) + un fichier dans `_episodes_en/` (anglais) + les images. Tout le site est bilingue (`/` et `/en/`) ; la BD est sur `/bd/` (français) et `/en/bd/` (anglais), avec un lien « English version » / « Version française » sur chaque épisode. Le site fait le reste : page de l'épisode, accueil, archive, flux RSS, quiz, fiche à imprimer.

## Avant de commencer
- Les épisodes 1 et 2 sont déjà en place : le prochain est le **numéro 3**.
- Chaque conseil doit être marqué `verifie` (confirmé par une source officielle) ou `general` (conseil général). **Seuls les faits confirmés vont dans la fiche mémo.**
- N'inventez jamais de chiffre, de numéro de téléphone, de lien ni de citation. Ce qui n'est pas confirmé va dans `verification.caveats`.

## Étape 1 — Préparer le contenu (≈ 30 min)
1. Ouvrez `docs/PROMPT-HEBDO.md`, copiez la consigne dans ChatGPT ou Claude, ajoutez la liste des épisodes déjà publiés et joignez `docs/episode-modele.md`.
2. Vous recevez le scénario, la description de la planche, les conseils, le quiz, la fiche mémo, les ressources et le fichier de l'épisode.
3. Vérifiez vous-même les liens et les coordonnées sur les sites officiels (Centre antifraude du Canada, Centre canadien pour la cybersécurité, Gouvernement du Québec, GRC, Sûreté du Québec). Notez la date de consultation.

## Étape 2 — Créer la planche
1. Générez l'image avec la description reçue (format carré, environ 1312 × 1199 px). Gardez le même robot, bleu, jaune et blanc.
2. Relisez chaque texte de l'image : corrigez ou régénérez si une lettre est fausse.
3. Préparez 3 fichiers (nom : `episode-NN-sujet`, sans accent ni espace) :
   - `episode-03-sujet.webp` : la planche (compressée, moins de 500 Ko si possible) ;
   - `episode-03-sujet-vignette.webp` : même image, 640 px de large (cartes de l'accueil) ;
   - `episode-03-sujet-partage.jpg` : image 1200 × 630 pour les partages (Facebook, courriel).

## Étape 3 — Ajouter l'épisode

### Option A : par l'éditeur en ligne (le plus simple)
1. Ouvrez `https://VOTRE-SITE/admin/` et connectez-vous.
2. Cliquez sur **BD : épisodes** > **Nouvel épisode**.
3. Remplissez les champs dans l'ordre : numéro, titre, sous-titre, **date de publication**, image (téléversez la planche), texte alternatif, résumé, objectif, cases, conseils, quiz, fiche, ressources, vérification.
4. **Enregistrez**. Le site se met à jour en quelques minutes.
5. Les images de vignette et de partage se téléversent aussi dans l'éditeur (champs « image_share » et « thumb »), ou déposez-les dans `assets/uploads/bd/`.

### Option B : dans le code
1. Copiez `docs/episode-modele.md` vers `_episodes/03-sujet.md`.
2. Déposez les 3 images dans `assets/uploads/bd/`.
3. Remplissez le fichier (voir « Les champs » plus bas), puis envoyez les changements :
   ```
   git add _episodes assets/uploads/bd
   git commit -m "Épisode 3 : titre"
   git push
   ```


## Version anglaise (chaque épisode)
Chaque épisode existe en deux versions reliées par le champ `ref` (exemple : `ep3` dans les deux fichiers).
1. **Traduisez** le fichier français : copiez `docs/episode-modele-en.md` vers `_episodes_en/03-subject.md`, mettez le **même `ref`** et `lang: en`, et traduisez tous les textes. Gardez les mêmes `number`, `date` et `answer` (bonne réponse du quiz).
2. **Ressources** : utilisez les pages officielles **en anglais** (Canada.ca/en, cyber.gc.ca/en, antifraudcentre-centreantifraude.ca, pages `...-eng.htm`). Ouvrez chaque lien et vérifiez qu'il correspond ; ne devinez jamais une adresse. Si seule une page française existe, indiquez « (in French) » dans le titre.
3. **Planche anglaise** : générez la planche avec le texte en anglais (ou faites traduire l'image), puis déposez les 3 fichiers dans `assets/uploads/bd/en/` : `episode-03-subject.webp`, `episode-03-subject-thumb.webp`, `episode-03-subject-share.jpg`.
4. **Éditeur en ligne** : « BD : épisodes en anglais » pour la version anglaise, « BD : textes en anglais » pour les textes de la page d'accueil anglaise. Le champ « Identifiant FR/EN » doit être identique dans les deux versions.
5. Réglez la date de publication de la même façon que pour le français. La version anglaise a son propre flux RSS : `/en/bd/feed.xml`.
6. En anglais, la mascotte s'appelle « Shield » et la marque « DIGITAL SHIELD » (« Bouclier » et « BOUCLIER NUMÉRIQUE » en français). Devise anglaise : « Inform • Prevent • Protect ». Phrase-clé : « We stop. We check. We talk. »
7. Si une version manque, le lien de changement de langue n'apparaît pas sur cet épisode : publiez toujours les deux.

## Audio de l'épisode (facultatif, recommandé)

Chaque épisode peut avoir un fichier audio (mp3) qui lit le titre, les cases, les points à retenir et la devise. S'il y a un champ `audio:` dans l'épisode, la page affiche un lecteur ; sinon, elle propose la lecture avec la voix de l'appareil.

**Option A — générer la voix avec l'outil du projet** (`tools/audio.py`, voix de synthèse) :

1. Installer : `pip install kokoro-onnx soundfile` et avoir `ffmpeg`.
2. Télécharger deux fichiers de la page GitHub « thewh1teagle/kokoro-onnx », version `model-files-v1.0` : `kokoro-v1.0.onnx` et `voices-v1.0.bin`. Les mettre dans un dossier, par exemple `~/kokoro`.
3. Lancer, depuis la racine du site : `KOKORO_DIR=~/kokoro python3 tools/audio.py _episodes/NN-sujet.md` (et la version `_episodes_en/…`). Le fichier est créé dans `assets/uploads/bd/audio/`.
4. Ajouter dans l'épisode : `audio: /assets/uploads/bd/audio/NN-sujet.mp3` (ou utiliser le champ « Audio » dans l'administration).
5. **Écouter le fichier en entier avant de publier** : surveiller les noms propres, les chiffres et les sigles.

**Option B — enregistrer votre propre voix** : exportez un mp3 mono et ajoutez-le avec le champ « Audio ». C'est souvent plus chaleureux.

Si vous modifiez le texte d'un épisode, régénérez l'audio : il ne se met pas à jour tout seul.

## Étape 4 — Choisir la date de publication
- **Publier tout de suite** : mettez la date d'aujourd'hui (ou passée).
- **Programmer** : mettez une date future (par exemple jeudi prochain). L'épisode reste caché jusqu'à cette date. Il apparaît à la première reconstruction du site **après** cette date. Pour que ce soit automatique : GitHub le fait chaque jour (déjà configuré dans `.github/workflows/pages.yml`) ; sur GitLab, créez une fois un pipeline planifié (voir « GitLab » plus bas).

## Étape 5 — Vérifier en ligne
1. Attendez la fin du déploiement (GitHub : onglet **Actions** ; GitLab : **Build > Pipelines**).
2. Ouvrez l'accueil : l'épisode doit être le premier de la section BD.
3. Ouvrez la page de l'épisode et vérifiez : image, texte alternatif, transcription, conseils (étiquettes « Source officielle » / « Conseil général »), quiz (répondez une fois), bouton « Imprimer la fiche » (aperçu : une seule page), liens des ressources, bloc « Comment ces conseils ont été vérifiés ».
4. Corrigez dans l'éditeur au besoin : un enregistrement republie le site.

## Les champs d'un épisode (`_episodes/NN-sujet.md`)
| Champ | Contenu |
|---|---|
| `number` | numéro (3, 4…) |
| `title`, `subtitle` | titre et sous-titre de la planche |
| `date` | date de publication `AAAA-MM-JJ` |
| `category`, `audience`, `level` | ex. « Fraudes par téléphone », « 6 à 80 ans et plus », « Débutant » |
| `ref`, `lang` | `ref` : identifiant commun FR/EN (ex. `ep3`) ; `lang` : `fr` ou `en` |
| `image`, `thumb`, `image_share` | chemins `/assets/uploads/bd/…` (anglais : `/assets/uploads/bd/en/…`) |
| `image_alt` | description détaillée de la planche, pour les personnes qui ne la voient pas |
| `summary`, `objective`, `learn` | résumé (2 phrases), objectif, 2 à 4 apprentissages |
| `motto` | phrase-clé de l'épisode |
| `panels` | une entrée par case : `title`, `scene`, `dialogue` |
| `tips` | conseils : `title`, `text`, `status` (`verifie` ou `general`) |
| `after_title`, `after_intro`, `after` | « Et si tu as déjà… ? » avec des étapes (`text`, `status`) |
| `quiz` | 4 questions : `q`, `options` (3), `answer` (1, 2 ou 3), `explain` |
| `memo` | `title`, `tagline`, `rules` (4 à 5 règles **confirmées**) |
| `resources` | `org`, `title`, `url`, `date` (publication ou mise à jour), `note` |
| `verification` | `date` (consultation), `confirmed`, `general`, `caveats` |
| `next_suggestion` | idée pour l'épisode suivant (non affichée, pour vous) |
| texte sous les champs | note facultative affichée dans « Ce qu'on apprend » |

Les numéros peuvent avoir des trous. L'ordre d'affichage suit `number`.

## Liste de contrôle avant de publier
- [ ] Chaque lien des ressources s'ouvre et correspond au bon organisme.
- [ ] Les numéros de téléphone sont copiés d'une source officielle.
- [ ] Chaque ressource a une date (ou la mention « date non confirmée » dans `caveats`).
- [ ] La fiche mémo ne contient que des conseils `verifie`.
- [ ] Le quiz : `answer` pointe sur la bonne option et l'explication est correcte.
- [ ] Le ton reste rassurant : pas de culpabilisation, pas d'alarmisme.
- [ ] Les exemples de messages sont fictifs.
- [ ] Les deux versions (FR et EN) ont le même `ref`, la même date, les mêmes réponses de quiz.
- [ ] Les liens anglais ont été ouverts un à un.

## Déploiement : GitLab Pages ou GitHub Pages
Le site est prêt pour les deux. Les fichiers `.gitlab-ci.yml` et `.github/workflows/pages.yml` s'occupent de tout ; les adresses et le dépôt se règlent automatiquement (`scripts/ci_config.rb`).

### GitLab
1. Créez un projet GitLab et déposez-y tout le contenu du dossier (à la racine).
2. Chaque changement sur la branche principale reconstruit et publie le site. L'adresse est dans **Déploiement > Pages**.
3. Pour les épisodes programmés : **Build > Pipeline schedules > New schedule**, intervalle « tous les jours », branche principale.
4. Éditeur : connexion par jeton d'accès ou par application OAuth (voir `README.md`, variable `CMS_APP_ID`).

### GitHub
1. Créez un dépôt GitHub et déposez-y tout le contenu du dossier (à la racine).
2. **Une seule fois** : **Settings > Pages > Build and deployment > Source : GitHub Actions**.
3. Chaque envoi sur `main` (ou `master`) publie le site, et un déploiement automatique a lieu chaque jour à 9 h 17 UTC pour les épisodes programmés. Lancement manuel possible : onglet **Actions > Publier sur GitHub Pages > Run workflow**.
4. Adresse : `https://VOTRE-NOM.github.io/NOM-DU-DEPOT/` (ou votre domaine : **Settings > Pages > Custom domain**).
5. Éditeur : sur `/admin/`, choisissez la connexion par **jeton d'accès personnel** GitHub (portée « repo » ou « contents: write » sur ce dépôt).

Ne gardez qu'un seul des deux déploiements si vous préférez : supprimez `.github/` ou `.gitlab-ci.yml`.

## En cas de problème
| Symptôme | Cause probable |
|---|---|
| L'épisode n'apparaît pas | date future, ou déploiement pas terminé ; `number` ou `date` manquant |
| Image absente | chemin différent du fichier déposé dans `assets/uploads/bd/` (vérifiez les majuscules) |
| Le site ne se construit plus | erreur dans le texte du fichier : un `:` ou un guillemet non fermé. Mettez les phrases entre guillemets `"…"` |
| Quiz faux | `answer` compte à partir de 1 (1 = première option) |
| Page 404 sur GitHub | Source de Pages pas réglée sur « GitHub Actions » |
