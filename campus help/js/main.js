import { charger, sauvegarder } from "./data/storage.js";
import { ajouter, supprimer, changerStatut, filtrer } from "./services/requestService.js";
import { creerCarte } from "./components/requestCard.js";

const form = document.getElementById("form");
const liste = document.getElementById("listdemandes");
const filtre = document.getElementById("filtre");
const demandes = charger();
const lire = (id) => document.getElementById(id).value.trim();

function render() {
    liste.textContent = "";
    filtrer(demandes, filtre.value).forEach((d) => liste.append(creerCarte(d)));
}

function actualiser() {
    sauvegarder(demandes);
    render();
}

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const infos = {
        nom: lire("nom"),
        titre: lire("titre"),
        description: lire("request"),
        categorie: lire("category")
    };
    if (!infos.nom || !infos.titre || !infos.description) {
        alert("Veuillez remplir tous les champs.");
        return;
    }
    ajouter(demandes, infos);
    actualiser();
    form.reset();
});

liste.addEventListener("click", (event) => {
    const carte = event.target.closest(".carte");
    if (event.target.matches(".details")) {
        const description = carte.querySelector(".description");
        description.hidden = !description.hidden;
    }
    if (event.target.matches(".supprimer")) {
        supprimer(demandes, carte.dataset.id);
        actualiser();
    }
});

liste.addEventListener("change", (event) => {
    const id = event.target.closest(".carte").dataset.id;
    changerStatut(demandes, id, event.target.value);
    actualiser();
});

filtre.addEventListener("change", render);
render();