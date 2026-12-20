// =========================================================
// CartoDrone — script.js (À ÉCRIRE)
// Un seul script pour toutes les pages : il est chargé partout.
// Chaque partie commence donc par vérifier que ses éléments existent :
// sur les pages où ils sont absents, querySelector renvoie null,
// et null.addEventListener(…) casse tout le reste du script.
//
// Règles du jeu (comme au sprint 1) :
// - const par défaut, let si la valeur change, jamais var ; === plutôt que == ;
// - addEventListener, jamais onclick="…" dans le HTML ;
// - classes plutôt que style : le JS décide QUAND, le CSS décide COMMENT ;
// - textContent plutôt qu'innerHTML pour afficher des données ;
// - noms en français et en camelCase (boutonMenu, afficherResultat) ;
// - des fonctions courtes, commentées : expliquez le POURQUOI ;
// - console propre avant le rendu : 0 erreur, 0 console.log oublié.
//
// Sur pages/recommandation.html, js/donnees.js est chargé AVANT ce fichier :
// les constantes analyseSol et besoinsCultures y sont donc utilisables.
// =========================================================

// ===== MENU =====
const entete = document.querySelector('.entete');
const boutonBurger = document.querySelector('.burger');
const menu = document.querySelector('#menu-principal');
const liensMenu = document.querySelectorAll('.menu a');
const sections = document.querySelectorAll('.etape');
const boutonRetourHaut = document.querySelector('.retour-haut');
const affichageLargeur = document.querySelector('#largeur');

const SEUIL_BOUTON = 400; // en pixels : au-delà, le bouton « retour en haut » apparaît
const LARGEUR_ORDINATEUR = 700; // même valeur que la media query du CSS


window.addEventListener('scroll', () => {

    if (window.scrollY > SEUIL_BOUTON) {
        boutonRetourHaut.classList.remove('cache');
    } else {
        boutonRetourHaut.classList.add('cache');
    }
    console.log(window.scrollY);
});



function majBoutonRetourHaut() {
    if (window.scrollY > SEUIL_BOUTON) {
        boutonRetourHaut.classList.remove('cache');
    } else {
        boutonRetourHaut.classList.add('cache');
    }

}


window.addEventListener('click', (event) => {
    if (event.target === boutonRetourHaut) {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
});

function majMenuActif() {
    let indexSectionActive = -1;
    const seuil = entete.offsetHeight + 40;

    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top < seuil) {
            indexSectionActive = index;
        }
    });

    liensMenu.forEach((lien, index) => {
        if (index === indexSectionActive) {
            lien.classList.add('actif');
            lien.setAttribute('aria-current', 'true');
        } else {
            lien.classList.remove('actif');
            lien.removeAttribute('aria-current');
        }
    });
}


function toggleMenu() {
    const isOpen = menu.classList.toggle('ouvert');
    boutonBurger.setAttribute('aria-expanded', isOpen);
}

boutonBurger.addEventListener('click', toggleMenu);

liensMenu.forEach((lien) => {
    lien.addEventListener('click', () => {
        menu.classList.remove('ouvert');
        boutonBurger.setAttribute('aria-expanded', 'false');
    });
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        menu.classList.remove('ouvert');
        boutonBurger.setAttribute('aria-expanded', 'false');
    }
});



function majLargeur() {
    affichageLargeur.textContent = window.innerWidth;

    if (window.innerWidth >= LARGEUR_ORDINATEUR) {
        menu.classList.remove('ouvert');
        boutonBurger.setAttribute('aria-expanded', 'false');
    }
}
window.addEventListener('resize', majLargeur);


window.addEventListener('scroll', () => {
    requestAnimationFrame(() => {
        majMenuActif();
    });
});





// ===== OUTIL DE RECOMMANDATION (pages/recommandation.html) =====
// Récupération des éléments HTML
/*const champCulture = document.querySelector("#culture");
const boutonAnalyser = document.querySelector("#btn-analyser");
const resultat = document.querySelector("#resultat");
console.log(analyseSol.ph);
console.log(analyseSol.texture);
console.log(analyseSol.azote);

besoinsCultures.forEach((culture) => {
  console.log(culture.nom);
});                
console.log(cultureChoisie); 
function analyserCulture(culture) {

  const phCorrect =
    analyseSol.ph >= culture.phMin &&
    analyseSol.ph <= culture.phMax;

  
  const azoteCorrect =
    analyseSol.azote >= culture.azote;

  const phosphoreCorrect =
    analyseSol.phosphore >= culture.phosphore;
  const potassiumCorrect =
    analyseSol.potassium >= culture.potassium;
  const moCorrect =
    analyseSol.matiereOrganique >= culture.matiereOrganiqueMin;

  const textureCorrecte =
    culture.textures.includes(analyseSol.texture);

  return {
    phCorrect,
    azoteCorrect,
    phosphoreCorrect,
    potassiumCorrect,
    moCorrect,
    textureCorrecte
  };
}
*/


// ===== FORMULAIRE DE CONTACT (pages/contact.html) =====


/*Date du jour*/
const aujourdhui = new Date();
aujourdhui.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
document.querySelector("#date-du-jour").textContent = aujourdhui.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
document.querySelector.textContent= new Date();

/*Heure*/
function afficherDateHeure() {
  const maintenant = new Date();

  document.querySelector("#date-du-jour").textContent =
    maintenant.toLocaleDateString("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });

  document.querySelector("#heure-actuelle").textContent =
    maintenant.toLocaleTimeString("fr-FR");
}

afficherDateHeure();

setInterval(afficherDateHeure, 1000);