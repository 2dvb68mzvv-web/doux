# Doux — Guide alimentaire

Application web progressive francophone pour explorer des repères de tolérance alimentaire en cas de brûlures, de gastrite ou de reflux. Elle est éducative et ne constitue pas un outil de diagnostic, de prescription ou de guérison. Les classifications d'aliments sont des estimations pratiques, pas des recommandations validées aliment par aliment.

## Utilisation

1. Ouvrir le site HTTPS avec internet.
2. Sur iPhone, dans Safari : Partager → Sur l'écran d'accueil.
3. Ouvrir depuis l'icône, attendre **Hors ligne prêt** et tester en mode avion.
4. Rechercher un aliment par son nom français ou anglais, ouvrir sa fiche, comparer le plateau repas et enregistrer ses propres observations.

Les données personnelles de tolérance et favoris sont conservées dans le stockage local du navigateur uniquement. Aucun compte, serveur, suivi publicitaire ni API n'est nécessaire. L'export JSON permet de conserver une sauvegarde. Le catalogue et tous les fichiers sont mis en cache grâce au service worker. Si le navigateur efface les données, il faut rouvrir le site avec internet.

## Déploiement GitHub Pages

Publier les fichiers statiques depuis la racine de la branche principale. Dans Settings → Pages, choisir Deploy from a branch, main, /(root). Aucun build ni dépendance.

## Développement

Servir le dossier avec un serveur HTTP local sur localhost (ou HTTPS). Le service worker est désactivé sur file://. Modifier les deux constantes de version de cache dans app.js et sw.js à chaque mise à jour des fichiers mis en cache.

## Sources

- [NIDDK, Eating, Diet & Nutrition for Gastritis & Gastropathy](https://www.niddk.nih.gov/health-information/digestive-diseases/gastritis-gastropathy/eating-diet-nutrition)
- [NHS, Gastritis](https://www.nhs.uk/conditions/gastritis/)
- [Assurance Maladie, RGO adulte : diagnostic et traitements](https://www.ameli.fr/assure/sante/themes/rgo-adulte/diagnostic-traitements)
- [HAS, Traitement probabiliste de l'infection par H. pylori](https://www.has-sante.fr/upload/docs/application/pdf/2021-08/fiche_memo_helicobacter_probabiliste_durees_antibiotherapies.pdf)

Les conseils cliniques ne remplacent pas le traitement, le contrôle d'éradication de H. pylori ni le suivi d'une perte de poids involontaire par un professionnel de santé.
