export function charger() {
    return JSON.parse(localStorage.getItem("demandes")) || []; //pour changer les textes en données
}

export function sauvegarder(demandes) {
    localStorage.setItem("demandes", JSON.stringify(demandes));
}