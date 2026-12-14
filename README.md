# Wommat View

Recherche multicritère dans vos documents, directement dans le navigateur.

- Déposez des fichiers de tout type : PDF, Word (.docx), Excel / CSV, PowerPoint, OpenDocument, texte, images.
- Recherchez avec des critères : tous les mots, au moins un mot, expression exacte, mot entier, majuscules et accents, type de fichier, document, contenu ou nom, période de modification.
- Astuces : « guillemets » pour une expression, un tiret pour exclure (`-enfant`).
- Résultats au choix : passages trouvés, liste des documents, statistiques, liens vers l'actualité.

## Confidentialité

Les fichiers sont lus **uniquement dans votre navigateur**. Ils ne sont envoyés nulle part et disparaissent à la fermeture de la page.

## Fonctions Claude

« Réponse rédigée par Claude » et « Lire l'image avec Claude » ne fonctionnent que lorsque la page est ouverte dans Claude. Ailleurs (GitHub Pages, ordinateur), elles sont désactivées automatiquement ; le reste de l'outil fonctionne normalement.

## Utilisation

Ouvrez `index.html` dans un navigateur, ou publiez le dépôt avec GitHub Pages. Une connexion internet est nécessaire pour la police et les bibliothèques de lecture (pdf.js, mammoth, xlsx, JSZip) chargées depuis cdnjs.

## Actualités

La case « Chercher aussi dans l'actualité » cherche dans `actualites.json`, collecté **toutes les heures** par GitHub Actions (workflow « Actualités Wommat View ») depuis Google Actualités (édition Sénégal, en français), pour chaque sujet de `sujets.txt`. Les articles des 45 derniers jours sont conservés.

- Pour suivre d'autres sujets : modifiez `sujets.txt` (un sujet par ligne). La collecte se relance aussitôt.
- Pour forcer une mise à jour : onglet **Actions** → « Actualités Wommat View » → **Run workflow**.

### Option : recherche en direct sur n'importe quel sujet

Le dossier `cloudflare-worker/` contient un relais gratuit (Cloudflare Worker). Une fois déployé, mettez son adresse dans `index.html`, ligne `const NEWS_PROXY='';` : la page cherchera alors en direct dans Google Actualités au lieu du fichier collecté.
