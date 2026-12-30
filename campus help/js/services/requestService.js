export function ajouter(demandes, infos) {
    demandes.push({ ...infos, id: Date.now().toString(), statut: "En attente" });
}

export function supprimer(demandes, id) {
    const index = demandes.findIndex((d) => d.id === id);
    if (index !== -1) demandes.splice(index, 1);
}

export function changerStatut(demandes, id, statut) {
    demandes.find((d) => d.id === id).statut = statut;
}

export function filtrer(demandes, categorie) {
    return demandes.filter((d) => categorie === "" || d.categorie === categorie);
}