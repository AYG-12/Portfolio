const phrases = document.querySelectorAll('.phrase');
let index = 0;

function changerTexte() {
phrases[index].classList.remove('active');
index = (index + 1) % phrases.length;  // Boucle infinie
phrases[index].classList.add('active');
}

setInterval(changerTexte, 3000);  // Change toutes les 3 secondes