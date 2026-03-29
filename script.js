document.addEventListener("DOMContentLoaded", function () {
    let compteur = 0;
    let boutons = document.querySelectorAll(".produit button");
    let affichageCompteur = document.getElementById("compteur");

    boutons.forEach(function (bouton) {
        bouton.addEventListener("click", function () {
            compteur++;
            affichageCompteur.textContent = compteur;

        });
    });
});