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

## Actualités en direct (facultatif)

Les navigateurs interdisent à une page de lire directement Google Actualités. Le dossier `cloudflare-worker/` contient un petit relais gratuit (Cloudflare Worker) qui lit le flux d'actualités et le renvoie à la page.

1. Cloudflare → Workers & Pages → Create → Worker → nommez-le `wommat-actualites` → Deploy.
2. Edit code : remplacez tout par le contenu de `cloudflare-worker/actualites.js` → Deploy.
3. Copiez l'adresse du Worker (ex. `https://wommat-actualites.<compte>.workers.dev`) dans `index.html`, ligne `const NEWS_PROXY='';`.

Tant que `NEWS_PROXY` est vide, la case « Chercher aussi dans l'actualité » affiche seulement des liens vers Google, Bing et DuckDuckGo Actualités.
