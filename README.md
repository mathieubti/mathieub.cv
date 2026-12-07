# Techno Complice — site vitrine Jekyll (GitLab Pages ou GitHub Pages)

Le design « Jour protégé » (crème et vert) transformé en site Jekyll. Tout le texte se modifie dans un éditeur en ligne, sans toucher au code.

## Mettre en ligne (GitLab Pages)
1. Créez un projet GitLab et déposez-y tout le contenu de ce dossier (à la racine du dépôt).
2. Le fichier `.gitlab-ci.yml` construit et publie le site à chaque changement sur la branche principale.
3. L'adresse du site apparaît dans **Déploiement > Pages**.

## Mettre en ligne (GitHub Pages)
1. Créez un dépôt GitHub et déposez-y tout le contenu de ce dossier.
2. Une fois : **Settings > Pages > Source : GitHub Actions**.
3. `.github/workflows/pages.yml` publie à chaque envoi sur `main` et chaque jour (épisodes programmés). Voir `BDreadme.md`.
4. Éditeur : connexion par jeton d'accès personnel GitHub.

## Thème clair / sombre
Un bouton rond ☾ / ☀ dans l'en-tête permet au visiteur de basculer entre deux thèmes. Son choix est mémorisé dans son navigateur.
- Dans l'éditeur (`/admin/` > Mon site > Contenu du site) : **Thème clair**, **Thème sombre** et **Thème au premier affichage** (selon l'appareil du visiteur, toujours clair ou toujours sombre).
- Dans le code, `_data/site.yml` : `theme`, `theme_dark`, `theme_mode` (`auto`, `clair` ou `sombre`).
- N'importe lequel des 7 thèmes peut être utilisé comme thème clair ou sombre. Si les deux sont identiques, le bouton disparaît.

## Apparence (7 thèmes)
Réglez `theme:` dans `_data/site.yml`, ou choisissez « Apparence du site » en haut de la fiche « Contenu du site » dans l'éditeur.

| Valeur | Style |
|---|---|
| `jour` (défaut) | clair, crème et vert |
| `nuit` | sombre, encre bleutée et vert menthe |
| `minuit` | sombre, bleu profond, cyan et orange |
| `foret` | sombre, vert profond, sauge et or |
| `aubergine` | sombre, prune, rose et turquoise |
| `ardoise` | sombre, graphite neutre et ambre |
| `terminal` | noir, vert phosphore, titres en police mono, coins carrés |

Une valeur inconnue revient au thème `jour`. À l'impression, tous les thèmes passent en noir sur blanc.

## Modifier le texte
- **En ligne** : ouvrez `/admin/` sur votre site. Une seule fiche, « Contenu du site », regroupe toutes les sections.
- **Dans le code** : tout est dans `_data/site.yml`.
- Une section sans titre (ou dont la liste est vide) n'est pas affichée. Exemple : videz la liste des tarifs pour masquer cette section et son lien de menu.

## Connexion simple à l'éditeur
Par défaut, l'éditeur demande un jeton d'accès GitLab. Pour un bouton « Se connecter avec GitLab » :
1. GitLab > votre profil > **Applications** > nouvelle application, cochez *Confidentielle : non* et la portée `api`.
2. Adresse de redirection : `https://VOTRE-SITE/admin/`.
3. Collez l'ID de l'application dans `_config.yml` (`cms.app_id`).

## Site bilingue (français / anglais)
- Français : `/` ; anglais : `/en/`. Un bouton **EN / FR** dans le menu change de langue sur chaque page (accueil, BD, pages légales).
- **Textes français** : `_data/site.yml`. **Textes anglais** : `_data/site_en.yml` (mêmes champs). Dans l'éditeur : « Mon site » > « Contenu du site » et « Site anglais (textes) ».
- Le **thème** (apparence), choisi dans `site.yml`, s'applique aux deux langues.
- **Courriel et service de formulaire** : s'ils sont vides dans `site_en.yml`, ceux de `site.yml` sont utilisés.
- **Ajouter une page** : créez `ma-page.md` (français, `lang: fr`) et `en/my-page.md` (anglais, `lang: en`), avec `alt_url` pointant vers l'autre version et `show_in_menu: true` pour l'afficher dans le menu.
- Les textes de la BD sont dans `_data/bd.yml` et `_data/bd_en.yml`.

## La BD hebdomadaire « Les aventures du Bouclier »
Le site contient la BD : une section sur l'accueil (les 3 derniers épisodes), un lien « La BD » dans le menu, la page `/bd/` (tous les épisodes) et le flux RSS `/bd/feed.xml`. Les couleurs suivent le thème choisi.

**Ajouter un épisode chaque semaine** (marche à suivre détaillée : `BDreadme.md`). Le site est bilingue : français `/bd/`, anglais `/en/bd/`
- **En ligne** : `/admin/` > « BD : épisodes » > Nouvel épisode. Téléversez la planche et remplissez les champs.
- **Dans le code** : copiez `docs/episode-modele.md` dans `_episodes/` (ex. `03-faux-conseiller-bancaire.md`) et déposez l'image dans `assets/uploads/bd/`.
- `docs/PROMPT-HEBDO.md` : la consigne à donner chaque semaine à ChatGPT ou Claude pour obtenir le dossier et le fichier de l'épisode.
- **Programmer** : mettez une date future. L'épisode paraît à la première reconstruction après cette date ; créez un pipeline planifié (GitLab > Build > Pipeline schedules, tous les jours) pour que ce soit automatique.

Chaque conseil est étiqueté « Source officielle » ou « Conseil général » ; seuls les faits confirmés vont dans la fiche mémo. Les textes de la BD (accueil, devise, avertissement) se changent dans `/admin/` > « BD : textes » (`_data/bd.yml`). Pour masquer la BD de l'accueil, videz `home_title` ; pour retirer le lien du menu, videz « La BD » dans les mots du menu.

À vérifier : la date de l'épisode 1 (26 novembre 2026) est une hypothèse.

## À personnaliser avant le partage
1. **Courriel** : `contact.email` dans `_data/site.yml`. Tant que le courriel (ou le service de formulaire) est vide, la section contact, le bouton « Décrire mon besoin » et le lien du menu sont masqués.
2. **Formulaire** : sans service, le bouton ouvre le courriel du visiteur avec le message rempli. Pour recevoir les messages directement, renseignez `contact.form_action` (Formspree, Netlify Forms…).
3. **Prénom Nom, zone desservie, portrait** (format 4:5, téléversé dans l'éditeur).
4. **Tarifs** : les montants sont des exemples.
5. **Témoignage** : remplacez l'exemple par un vrai, puis videz la « note d'aide ».
6. **Image de partage** : une image 1200×630 dans `og_image`.

## Ajouter une page
Créez un fichier `.md` à la racine (voir `mentions-legales.md`). Ajoutez `show_in_menu: true` et `order: 2` pour l'afficher dans le menu.

## Aperçu sur votre ordinateur
```
bundle install
bundle exec jekyll serve
```
Puis ouvrez http://localhost:4000.

## Technique
- Jekyll 4.4, plugin `jekyll-sitemap`, aucune dépendance JavaScript externe, aucune police à télécharger (polices du système).
- Éditeur : Sveltia CMS 5.1.0 (version fixée dans `admin/index.html`).
- Adaptations par rapport à la maquette : boutons et textes d'étiquette légèrement assombris pour un meilleur contraste, contenu visible même sans JavaScript, lien « Aller au contenu ».
- Langue : français seulement pour l'instant.

## Accessibilité et conformité

- Cible : WCAG 2.2 niveau AA. Vérifié le 2026-12-05 avec axe-core (0 violation, 14 pages × 7 thèmes), contrastes, clavier, 320 px, espacement du texte, tailles de cibles. Pas d'audit par un tiers ni d'essai avec lecteurs d'écran réels.
- Pages à compléter avant la mise en ligne (les crochets `[à compléter]`) : `mentions-legales.md`, `confidentialite.md`, `accessibilite.md` et leurs versions dans `en/`. Ce sont des modèles, pas des avis juridiques.
- Si vous ajoutez des témoins, des statistiques ou un service de formulaire, mettez à jour la politique de confidentialité (Loi 25).
- La bande dessinée garde une transcription texte : conservez-la pour chaque nouvel épisode.

## Accueil des personnes âgées (débutants)

- Accueil : gros bouton « Commencer » vers le premier épisode, étapes, promesses et glossaire (`_includes/debut.html`, `_includes/glossaire.html`). Les textes sont dans `_data/bd_i18n.yml` (clés `start_*`, `safe_*`, `gloss`).
- Taille du texte : boutons A−/A+ (4 niveaux, 18 px par défaut), mémorisée dans le navigateur.
- Épisodes : barre d'étapes (lire, quiz, fiche), boutons « Étape suivante », bouton d'écoute (voix de l'appareil, pas de fichier audio) et envoi à un proche par courriel.
- Animation de la page d'accueil : à l'arrêt par défaut.
- Menu simplifié : Domaines, La BD, À propos, Nous joindre.
- À fournir par vous : un moyen d'aide humaine (courriel dans `contact.email`; ajoutez un numéro de téléphone si vous voulez en offrir un) et la version audio enregistrée si vous voulez mieux que la voix de l'appareil.
- Test avec de vraies personnes : voir `docs/TEST-UTILISATEURS.md`.

## Page « J'ai un doute maintenant »

- Pages : `j-ai-un-doute.md` (FR) et `en/im-in-doubt.md` (EN). Lien dans le menu, le pied de page et le bloc d'accueil.
- Contenu (questions, étapes, sources) : `_data/doute.yml`. Chaque étape est marquée `verifie` (confirmée par les sources listées) ou `general`. Quand vous modifiez un conseil, gardez le bon statut et vérifiez les coordonnées officielles.
- Sans JavaScript, toute la page reste lisible (toutes les situations affichées à la suite).

## Pages « Comment faire »
- Contenu : `_data/commentfaire.yml` (FR et EN). Chaque étape a un statut `verifie` (confirmée dans la source citée) ou `general`.
- Chaque guide a une page dans `comment-faire/` et `en/how-to/` (inclusion `_includes/commentfaire.html`). Pour ajouter un guide : ajouter l'entrée dans les deux langues du YAML puis copier une page existante.
- Les étapes d'appareils (iPhone, Android) changent avec les mises à jour : revérifier les pages sources citées au moins une fois par an.
- Limites : captures d'écran non incluses ; les étapes de transfert au 7726 et d'activation de la double vérification par service sont des conseils généraux.

## Épisodes 3 à 7 (sans planche illustrée)
- Épisodes : faux agent du fisc, faux soutien technique, faux ami en ligne, promesse de gros rendements, faux courriel de la banque (FR et EN). Ils sont générés avec du texte, quiz, aide-mémoire, sources et audio ; **les planches illustrées sont à fournir**.
- Tant que `image:` est absent du fichier de l'épisode, la page affiche « La planche illustrée arrive bientôt », ouvre la version texte et la liste des épisodes montre une vignette de remplacement. Pour ajouter la planche : renseigner `image`, `image_alt`, `thumb`, `image_share` (ou le champ « Image » dans l'administration).
- Les dates de publication sont au 6 décembre 2026 : modifiez `date:` pour étaler la publication (avec `future: false`, un épisode daté dans le futur est masqué jusqu'à cette date après reconstruction du site).
- Les sources sont des pages officielles lues le 6 décembre 2026 (copies enregistrées) : revérifiez avant publication. Voir le bloc `verification` de chaque épisode pour les limites.
- Si vous modifiez le texte d'un épisode, régénérez l'audio (`tools/audio.py`).

## FAQ
- Contenu : `_data/faq.yml` (FR et EN), pages `faq.md` et `en/faq.md`. Chaque réponse cite sa source officielle et sa date. Les questions dont la réponse n'a pas pu être vérifiée (ex. « que fait la police après une plainte ? ») ne sont volontairement pas incluses.
