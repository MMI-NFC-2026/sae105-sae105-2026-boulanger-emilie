# Portfolio — SAÉ 105 · Les Pieds dans la Terre

Compétence : « Développer pour le web et les médias numériques »

## Mes quatre apprentissages critiques

> Les niveaux sont proposés d’après ce que je vois dans mes fichiers.
> À confirmer ou corriger : « pas abordé », « fait avec aide », « fait seul », « je sais l’expliquer ».
> Sans preuve, le niveau ne compte pas.

| Apprentissage critique | Mon niveau | Ma preuve |
|---|---|---|
| AC14.01 · Environnement de développement efficace et productif | [À COMPLÉTER] | [un commit, une ligne de NOTES.md] |
| AC14.02 · Pages statiques et fluides, balisage sémantique | [fait seul ? / je sais l’expliquer ?] | `ferme-du-grand-jardin.html` l. 58 (`<dl>` pour la fiche d’infos) ; `l-amap.html` l. 66-72 (tableau avec `scope`, région au clavier) |
| AC14.03 · Pages générées à partir de données structurées, interactions simples | [À COMPLÉTER — voir remarque] | Interactions : `script.js`, carrousel et visionneuse (`showModal`, l. 114) |
| AC14.04 · Mise en ligne avec un hébergement standard | [À COMPLÉTER] | [URL en ligne, capture] — `mentions-legales.html` l. 53 : hébergeur encore à compléter |

Remarque AC14.03 : mes pages sont écrites à la main. Mes interactions sont des interactions simples, mais je ne vois pas de page générée à partir de données. Je ne dois pas le surévaluer.

## Ma trace : la visionneuse de photos (ticket #3)

**Situer.** Vendredi 11 décembre, demande de Léna Roy (ticket #3) : ouvrir en grand chaque photo des fiches `ferme-du-grand-jardin.html` et `verger-des-cotes.html`, avec précédent, suivant, fermer et légende.

**Argumenter.**
- J’ai utilisé l’élément `<dialog>` natif avec `showModal()` : le navigateur gère Échap, le piège du focus et l’arrière-plan inerte, donc moins de code et moins de risques d’erreur d’accessibilité.
- Les photos restent de simples images sans JavaScript ; le script les transforme en boutons « agrandir » (`data-agrandir`), pour que la fiche marche même si le script ne charge pas.
- Pour « revenir au même endroit », je rends le focus à la photo cliquée avec `preventScroll`, donc la page ne bouge pas.
- Un blocage rencontré : les deux fiches chargeaient `visionneuse.js`, un fichier inexistant, donc rien ne s’ouvrait ; j’ai corrigé le chemin.
- [À COMPLÉTER — ce que je ferais autrement : par ex. légendes pour les photos de la galerie, test sur vrai téléphone, séparer ou non le JavaScript.]

**Composante essentielle illustrée :** [À COMPLÉTER — nom exact dans la grille ; à mon avis, celle sur l’accessibilité et la robustesse]