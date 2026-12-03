# Techno Complice — site vitrine Jekyll (GitLab Pages)

Le design « Jour protégé » (crème et vert) transformé en site Jekyll. Tout le texte se modifie dans un éditeur en ligne, sans toucher au code.

## Mettre en ligne (GitLab Pages)
1. Créez un projet GitLab et déposez-y tout le contenu de ce dossier (à la racine du dépôt).
2. Le fichier `.gitlab-ci.yml` construit et publie le site à chaque changement sur la branche principale.
3. L'adresse du site apparaît dans **Déploiement > Pages**.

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
