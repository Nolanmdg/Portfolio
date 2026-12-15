// Définition du tableau contenant les formations
let listeFormations = [
    {
        nom: "Introduction à la cybersécurité",
        anneeOrigine: "2026 - Cisco Networking Academy",
        lienCertificat: ""
    }
];

// Définition du tableau contenant les tps
let listeTps = [
    {
        photo: "./logosTps/logoVirtualBox.png",
        nom: "TP1 - Virtualisation",
        description: "Création d'une machine virtuelle avec VirtualBox et gestion de ses utilisateurs et de leurs permissions",
        competences: [
            "VirtualBox",
            "Virtualisation",
            "Gestion des utilisateurs",
            "Gestion des permissions",
            "Multiboot"
        ],
        lienTp: "./pdfs/tp01_virtualbox.pdf"
    },
    {
        photo: "./logosTps/logoWindows.png",
        nom: "TP2 - Paramétrages Windows",
        description: "Paramétrage de Windows pour optimiser les performances, faciliter l'utilisation et sécuriser le système",
        competences: [
            "Configuration Windows",
            "Optimisation",
            "Sécurisation",
            "Maintenance système"
        ],
        lienTp: "./pdfs/tp02_parametrages_windows.pdf"
    },
    {
        photo: "./logosTps/logoReseau.png",
        nom: "TP3 - Simulateur Réseaux",
        description: "Création de réseaux sur simulateur, configuration des adresses IP et routage entre plusieurs réseaux",
        competences: [
            "Adressage IP",
            "Configuration réseau",
            "Routage",
            "Diagnostic réseau"
        ],
        lienTp: "./pdfs/tp03_simulateur.pdf"
    }
];

// Définition du tableau contenant les projets
let listeProjets = [
    {
        photo: "./logosProjets/logoUbuntuServer.svg",
        nom: "Projet - Machine virtuelle Ubuntu Server",
        periode: "Décembre 2025 · IUT d'Amiens",
        description: "Installation d'une machine virtuelle VirtualBox sous Ubuntu Server et programmation d'un script en Shell",
        competences: [
            "VirtualBox",
            "Ubuntu Server",
            "Shell",
            "Scripting"
        ]
    },
    {
        photo: "./logosProjets/logoPortail.svg",
        nom: "Projet Terminale - Portail automatique",
        periode: "Mars 2025 · Lycée Édouard Branly, Amiens",
        description: "Automatisation d'un portail automatique : câblage du système et programmation en C avec Arduino",
        competences: [
            "Arduino",
            "Programmation en C",
            "Câblage",
            "Automatisation"
        ]
    }
];

// Récupération des éléments
const bouton = document.getElementById("menuBurger");
const liensNav = document.getElementById("liensNav");
const liensReseaux = document.getElementById("liensReseaux");

// Au clic sur le bouton
bouton.addEventListener("click", function() {

    // Ajoute ou enlève les classes actives
    liensNav.classList.toggle("active");
    liensReseaux.classList.toggle("active");

});

// Fonction principale pour afficher la grille
function afficherCartes(liste, idConteneur) {
    let conteneur = document.getElementById(idConteneur);
    conteneur.innerHTML = ""; // On vide la grille

    let contenu = "";

    // Boucle 'for' pour parcourir les objets
    for (let i = 0; i < liste.length; i++) {
        let item = liste[i];

        if (idConteneur == "grille-formations") {

            // Création du code HTML de la formation
            contenu += `
                <li>
                    <div>
                        <h3>${item.nom}</h3>
                        <p>${item.anneeOrigine}</p>
                    </div>
                    <a href="${item.lienCertificat}" class="PDFdownload" target="_blank">Voir la certification</a>
                </li>
            `;
        } else {

            // Création du code HTML du tp/projet
            contenu += `
                <div class="carte">
                    <div class="image-container">
                        <img src="${item.photo}" alt="Photo de ${item.nom}">
                    </div>
                    <div class="infos">
                        <h3>${item.nom}</h3>
                        ${item.periode ? `<p class="periode">${item.periode}</p>` : ""}
                        <p>${item.description}</p>

                        <div class="competences">
                            ${(item.competences || []).map(competence => `
                            <span>${competence}</span>
                            `).join("")}
                        </div>

                        ${item.lienTp ? `<a href="${item.lienTp}" class="PDFdownload" target="_blank">Télécharger le PDF</a>` : ""}
                    </div>
                </div>
            `;
        }
    }

    conteneur.innerHTML = contenu;
}   

// Retour sur la page après l'envoi sur le formulaire de contact
const formulaire = document.querySelector("#contact form");
const retour = document.getElementById("retourForm");

formulaire.addEventListener("submit", async function(e) {
    e.preventDefault(); // empêche le rechargement de la page

    const reponse = await fetch(formulaire.action, {
        method: "POST",
        body: new FormData(formulaire),
        headers: { "Accept": "application/json" }
    });

    if (reponse.ok) {
        retour.textContent = "Message envoyé, merci !";
        formulaire.reset();
    } else {
        retour.textContent = "Erreur lors de l'envoi, réessaie plus tard.";
    }
});

// Premier affichage au chargement de la page
afficherCartes(listeFormations, "grille-formations");
afficherCartes(listeTps, "grille-etudiants");
afficherCartes(listeProjets, "grille-projets");