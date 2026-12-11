/* Carrousel des producteurs (accueil)
   Amélioration progressive : sans JavaScript, les cartes restent en grille
   et les boutons restent cachés (attribut hidden). */
document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const piste = carousel.querySelector(".carousel__piste");
  const commandes = carousel.querySelector(".carousel__commandes");
  const precedent = carousel.querySelector(".carousel__btn--precedent");
  const suivant = carousel.querySelector(".carousel__btn--suivant");
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)");

  carousel.classList.add("carousel--actif");
  commandes.hidden = false;

  // distance d’une carte + l’espace entre deux cartes
  const pas = () => {
    const carte = piste.querySelector(".carte");
    const ecart = parseFloat(getComputedStyle(piste).columnGap) || 0;
    return carte.offsetWidth + ecart;
  };

  // grise le bouton quand on est au début ou à la fin
  const majBoutons = () => {
    const max = piste.scrollWidth - piste.clientWidth - 2;
    precedent.disabled = piste.scrollLeft <= 2;
    suivant.disabled = piste.scrollLeft >= max;
  };

  const defiler = (sens) =>
    piste.scrollBy({ left: sens * pas(), behavior: reduit.matches ? "auto" : "smooth" });

  precedent.addEventListener("click", () => defiler(-1));
  suivant.addEventListener("click", () => defiler(1));
  piste.addEventListener("scroll", majBoutons, { passive: true });
  window.addEventListener("resize", majBoutons);
  majBoutons();
});