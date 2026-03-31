document.addEventListener("DOMContentLoaded", function () {
    let compteur = 0;
    let total = 0;

    let boutons = document.querySelectorAll(".produit button");
    let affichageCompteur = document.getElementById("compteur");
    let affichageTotal = document.getElementById("total");
    let boutonVider = document.getElementById("vider-panier");

    boutons.forEach(function (bouton) {
        bouton.addEventListener("click", function () {
            let produit = bouton.parentElement;
            let prix = parseInt(produit.getAttribute("data-prix"));

            compteur++;
            total += prix;

            affichageCompteur.textContent = compteur;
            affichageTotal.textContent = total;
        });
    });

    boutonVider.addEventListener("click", function () {
        compteur = 0;
        total = 0;

        affichageCompteur.textContent = compteur;
        affichageTotal.textContent = total;
    });
});