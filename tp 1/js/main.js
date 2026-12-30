
    // CODE À REFACTORISER.

    let demandes = [
      { id: 1, nom: "Koffi Dossou", mail: "koffi@example.com", categorie: "Connexion", priorite: "Urgente", description: "Je n'arrive pas à accéder au Wi-Fi du campus.", statut: "En attente" },
      { id: 2, nom: "Sara A.", mail: "sara@example.com", categorie: "Scolarité", priorite: "Normale", description: "Je souhaite obtenir des informations sur mon relevé.", statut: "En attente" },
      { id: 3, nom: "Junior M.", mail: "junior@example.com", categorie: "Matériel", priorite: "Normale", description: "Un ordinateur de la salle ne démarre plus.", statut: "En attente" }
    ];
    let prochainId = 4;
    let formulaire = document.getElementById("f");
    let conteneurResultats = document.getElementById("resultats");
    let filtre = document.getElementById("filtre");
    let retour = document.getElementById("retour");

    function afficherDemandes() {
      conteneurResultats.innerHTML = "";
      let choix = filtre.value;
      const liste = filtrerDemandes();
      if (liste.length === 0) {
        conteneurResultats.textContent = "Aucune demande dans cette catégorie.";
        return ;
      }
      liste.forEach( demande => {
        const article = creerCarte(demande);
        conteneurResultats.appendChild(article);
      });
    }
 
    function filtrerDemandes() {
    const choix = filtre.value;

    return demandes.filter(demande =>
        choix === "Toutes" || demande.categorie === choix
    );
   }
   
   function creerCarte(demande) {
    const article = document.createElement("article");
    article.className = "carte";

    article.innerHTML = `
        <strong>${demande.nom}</strong> — ${demande.categorie}
        <p>${demande.description}</p>
        <p class="petit">
            Priorité : ${demande.priorite}
            | Statut : ${demande.statut}
            | Contact : ${demande.mail}
            <button class="btn-traiter">
            Marquer comme traitée
        </button>
        </p>
    `;

     const bouton = article.querySelector(".btn-traiter");

      bouton.addEventListener("click", function() {
        marquerCommeTraitee(demande.id);
     });

    return article;
   }

    function marquerCommeTraitee(id) {
      let trouve = demandes.find(function(t) { return t.id === id; });
      if (trouve) trouve.statut = "Traitée";
      afficherDemandes();
    }

    formulaire.addEventListener("submit", function(e) {
      e.preventDefault();
      let nom = document.getElementById("n").value.trim();
      let mail = document.getElementById("m").value.trim();
      let categorie = document.getElementById("c").value;
      let priorite = document.getElementById("p").value;
      let description = document.getElementById("d").value.trim();
      const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nom || !mail || !description) {
        retour.textContent = "Tous les champs sont obligatoires.";
        retour.className = "erreur";
        return;
      }

      if (!regexEmail.test(mail)) {
        retour.textContent = "L'adresse e-mail n'est pas valide.";
        retour.className = "erreur";
        return;
      }

      prochainId = demandes.length
      ? demandes[demandes.length - 1].id + 1
      : 1;
      demandes.push({
        id: prochainId,
        nom: nom,
        mail: mail,
        categorie: categorie,
        priorite: priorite,
        description: description,
        statut: "En attente"
      });
      prochainId = prochainId + 1;
      formulaire.reset();
      retour.textContent = "La demande a été enregistrée.";
      retour.className = "";
      afficherDemandes();
    });

    filtre.addEventListener("change", afficherDemandes);

    afficherDemandes();
