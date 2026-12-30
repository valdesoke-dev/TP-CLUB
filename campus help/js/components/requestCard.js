function creer(balise, texte, classe = "") {
    const element = document.createElement(balise);
    element.textContent = texte;
    element.className = classe;
    return element;
}

export function creerCarte(demande) {
    const carte = creer("div", "", "carte");
    carte.dataset.id = demande.id;

    const description = creer("p", demande.description, "description");
    description.hidden = true;

    const statut = document.createElement("select");
    ["En attente", "En cours", "Résolu"].forEach((s) => statut.add(new Option(s, s)));
    statut.value = demande.statut;

    carte.append(
        creer("h3", demande.titre),
        creer("p", `${demande.nom} | ${demande.categorie}`),
        description,
        creer("button", "Détails", "details"),
        statut,
        creer("button", "Supprimer", "supprimer")
    );
    return carte;
}