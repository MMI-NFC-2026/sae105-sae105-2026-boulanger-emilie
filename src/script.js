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

/* ==========================================================================
   Visionneuse de photos (fiches producteurs) — R112, ticket #3
   Pages où on la voit : ferme-du-grand-jardin.html et verger-des-cotes.html
   (photo principale + galerie « En images »).
   Amélioration progressive : sans JavaScript, les photos restent de simples
   images. Les images à agrandir portent l’attribut data-agrandir ; si une
   version plus grande existe, on l’indique avec data-grand="chemin.avif".
   ========================================================================== */
(() => {
  const photos = [...document.querySelectorAll("img[data-agrandir]")];
  if (!photos.length || typeof HTMLDialogElement === "undefined") return;

  /* 1. La fenêtre (dialog natif : Échap, piège du focus et arrière-plan inerte gérés par le navigateur) */
  const dialog = document.createElement("dialog");
  dialog.className = "visionneuse";
  dialog.setAttribute("aria-label", "Photo agrandie");
  dialog.innerHTML = `
    <div class="visionneuse__cadre">
      <button class="visionneuse__btn visionneuse__fermer" type="button" aria-label="Fermer la photo" autofocus>
        <img src="icône/fermer.svg" alt="" width="22" height="22">
      </button>
      <figure class="visionneuse__figure">
        <img class="visionneuse__image" src="" alt="">
        <figcaption class="visionneuse__legende" hidden></figcaption>
      </figure>
      <div class="visionneuse__nav">
        <button class="visionneuse__btn visionneuse__precedent" type="button" aria-label="Photo précédente">
          <img src="icône/fleche.svg" alt="" width="22" height="22">
        </button>
        <button class="visionneuse__btn visionneuse__suivant" type="button" aria-label="Photo suivante">
          <img src="icône/fleche.svg" alt="" width="22" height="22">
        </button>
      </div>
      <p class="sr-only" role="status"></p>
    </div>`;
  document.body.append(dialog);

  const image = dialog.querySelector(".visionneuse__image");
  const legende = dialog.querySelector(".visionneuse__legende");
  const statut = dialog.querySelector("[role=status]");
  let courant = 0;
  let declencheur = null;

  const source = (img) => img.dataset.grand || img.currentSrc || img.src;

  /* 2. Afficher la photo n° i (on boucle : après la dernière, retour à la première) */
  const afficher = (i) => {
    courant = (i + photos.length) % photos.length;
    const img = photos[courant];
    image.src = source(img);
    image.alt = img.alt;
    const fig = img.closest("figure");
    const texte = fig ? fig.querySelector("figcaption") : null;
    legende.textContent = texte ? texte.textContent.trim() : "";
    legende.hidden = !texte;
    statut.textContent = `Photo ${courant + 1} sur ${photos.length}`;
    // précharge les voisines pour que le changement soit instantané
    [courant - 1, courant + 1].forEach((n) => {
      new Image().src = source(photos[(n + photos.length) % photos.length]);
    });
  };

  /* 3. Chaque photo devient un bouton « agrandir » */
  photos.forEach((img, i) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "photo-agrandir";
    bouton.setAttribute("aria-haspopup", "dialog");
    const consigne = document.createElement("span");
    consigne.className = "sr-only";
    consigne.textContent = "Agrandir la photo : ";
    img.replaceWith(bouton);
    bouton.append(consigne, img);
    bouton.addEventListener("click", () => {
      declencheur = bouton;
      afficher(i);
      dialog.showModal();
    });
  });

  /* 4. Commandes */
  dialog.querySelector(".visionneuse__fermer").addEventListener("click", () => dialog.close());
  dialog.querySelector(".visionneuse__precedent").addEventListener("click", () => afficher(courant - 1));
  dialog.querySelector(".visionneuse__suivant").addEventListener("click", () => afficher(courant + 1));

  dialog.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") afficher(courant - 1);
    if (e.key === "ArrowRight") afficher(courant + 1);
  });

  // un clic à côté de la photo et des boutons referme
  dialog.addEventListener("click", (e) => {
    if (!e.target.closest(".visionneuse__figure, .visionneuse__btn")) dialog.close();
  });

  // glissement du doigt : gauche = suivante, droite = précédente
  let departX = null;
  dialog.addEventListener("touchstart", (e) => { departX = e.touches[0].clientX; }, { passive: true });
  dialog.addEventListener("touchend", (e) => {
    if (departX === null) return;
    const dx = e.changedTouches[0].clientX - departX;
    departX = null;
    if (Math.abs(dx) > 50) afficher(courant + (dx < 0 ? 1 : -1));
  });

  // à la fermeture, on revient sur la photo cliquée, la page n’a pas bougé
  dialog.addEventListener("close", () => {
    if (declencheur) declencheur.focus({ preventScroll: true });
  });
})();