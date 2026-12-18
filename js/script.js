
/* =========================================
   NAVIGATION ENTRE LES PAGES
========================================= */

const pages = document.querySelectorAll(".page");
const liensMenu = document.querySelectorAll("nav a");

function afficherPage() {
    let pageDemandee = window.location.hash.substring(1);

    if (!pageDemandee) {
        pageDemandee = "accueil";
    }

    let pageExiste = false;

    pages.forEach(function(page) {
        if (page.id === pageDemandee) {
            page.classList.add("visible");
            pageExiste = true;
        } else {
            page.classList.remove("visible");
        }
    });

    if (!pageExiste) {
        document.getElementById("accueil")?.classList.add("visible");
        pageDemandee = "accueil";
    }

    liensMenu.forEach(function(lien) {
        if (lien.getAttribute("href") === "#" + pageDemandee) {
            lien.classList.add("actif");
        } else {
            lien.classList.remove("actif");
        }
    });
}

window.addEventListener("hashchange", afficherPage);
afficherPage();


/* =========================================
   PIANO INTERACTIF
========================================= */

const clavier = document.getElementById("clavier");

if (clavier) {

    const touchesBlanches = [
        { note: "C4", son: 261.63, touche: "Q" },
        { note: "D4", son: 293.66, touche: "S" },
        { note: "E4", son: 329.63, touche: "D" },
        { note: "F4", son: 349.23, touche: "F" },
        { note: "G4", son: 392.00, touche: "G" },
        { note: "A4", son: 440.00, touche: "H" },
        { note: "B4", son: 493.88, touche: "J" },
        { note: "C5", son: 523.25, touche: "K" },
        { note: "D5", son: 587.33, touche: "L" },
        { note: "E5", son: 659.25, touche: "M" }
    ];

    const touchesNoires = [
        { note: "C#4", son: 277.18, touche: "Z", position: 7.5 },
        { note: "D#4", son: 311.13, touche: "E", position: 17.5 },
        { note: "F#4", son: 369.99, touche: "T", position: 37.5 },
        { note: "G#4", son: 415.30, touche: "Y", position: 47.5 },
        { note: "A#4", son: 466.16, touche: "U", position: 57.5 },
        { note: "C#5", son: 554.37, touche: "O", position: 77.5 },
        { note: "D#5", son: 622.25, touche: "P", position: 87.5 }
    ];

    let contexteAudio;

    function jouerSon(frequence) {
        if (!contexteAudio) {
            contexteAudio = new (window.AudioContext || window.webkitAudioContext)();
        }

        if (contexteAudio.state === "suspended") {
            contexteAudio.resume();
        }

        const oscillateur = contexteAudio.createOscillator();
        const volume = contexteAudio.createGain();

        oscillateur.type = "sine";
        oscillateur.frequency.value = frequence;

        volume.gain.setValueAtTime(0.25, contexteAudio.currentTime);
        volume.gain.exponentialRampToValueAtTime(
            0.001,
            contexteAudio.currentTime + 1
        );

        oscillateur.connect(volume);
        volume.connect(contexteAudio.destination);

        oscillateur.start();
        oscillateur.stop(contexteAudio.currentTime + 1);
    }

    function creerTouche(note, couleur) {
        const bouton = document.createElement("button");

        bouton.type = "button";
        bouton.className = "touche " + couleur;
        bouton.textContent = note.touche;
        bouton.setAttribute("aria-label", note.note);

        if (couleur === "noire") {
            bouton.style.left = note.position + "%";
        }

        function activer() {
            jouerSon(note.son);
            bouton.classList.add("enfoncee");
        }

        function desactiver() {
            bouton.classList.remove("enfoncee");
        }

        bouton.addEventListener("pointerdown", activer);
        bouton.addEventListener("pointerup", desactiver);
        bouton.addEventListener("pointerleave", desactiver);
        bouton.addEventListener("pointercancel", desactiver);

        clavier.appendChild(bouton);
    }

    touchesBlanches.forEach(function(note) {
        creerTouche(note, "blanche");
    });

    touchesNoires.forEach(function(note) {
        creerTouche(note, "noire");
    });

    document.addEventListener("keydown", function(event) {
        if (event.repeat) return;

        if (
            event.target.tagName === "INPUT" ||
            event.target.tagName === "TEXTAREA"
        ) {
            return;
        }

        const touche = event.key.toUpperCase();

        const blanche = touchesBlanches.find(n => n.touche === touche);
        const noire = touchesNoires.find(n => n.touche === touche);

        const note = blanche || noire;

        if (note) {
            jouerSon(note.son);

            const bouton = Array.from(clavier.children).find(
                b => b.getAttribute("aria-label") === note.note
            );

            bouton?.classList.add("enfoncee");
        }
    });

    document.addEventListener("keyup", function(event) {
        const touche = event.key.toUpperCase();

        const note = [...touchesBlanches, ...touchesNoires].find(
            n => n.touche === touche
        );

        if (note) {
            const bouton = Array.from(clavier.children).find(
                b => b.getAttribute("aria-label") === note.note
            );

            bouton?.classList.remove("enfoncee");
        }
    });
}


/* =========================================
   CHATBOT LILI
========================================= */

(function() {

    const boutonChat = document.getElementById("chat-toggle");
    const boutonFermer = document.getElementById("chat-close");
    const fenetreChat = document.getElementById("chat-window");
    const formulaire = document.getElementById("chat-form");
    const champMessage = document.getElementById("chat-input");
    const messages = document.getElementById("chat-messages");
    const suggestions = document.querySelectorAll(".chat-suggestions button");

    if (!boutonChat || !fenetreChat || !formulaire || !champMessage || !messages) {
        return;
    }

    // Ouvrir le chat
    boutonChat.addEventListener("click", function() {
        fenetreChat.classList.toggle("chat-hidden");
    });

    // Fermer le chat
    if (boutonFermer) {
        boutonFermer.addEventListener("click", function() {
            fenetreChat.classList.add("chat-hidden");
        });
    }

    // Afficher les messages
    function ajouterMessage(texte, classe) {
        const message = document.createElement("div");

        message.className = classe;
        message.textContent = texte;

        messages.appendChild(message);
        messages.scrollTop = messages.scrollHeight;
    }

    // Réponses de Lili
    function repondre(texte) {

        const question = texte.toLowerCase();

        if (
            question.includes("bonjour") ||
            question.includes("salut") ||
            question.includes("coucou")
        ) {
            return "Coucou ! 🌸 Bienvenue dans le petit monde d'Anaïs ! Que veux-tu découvrir ?";
        }

        if (
            question.includes("série") ||
            question.includes("serie") ||
            question.includes("maxton") ||
            question.includes("campus")
        ) {
            return "Anaïs aime les séries romantiques ! Ses préférées sont Maxton Hall, L'été où je suis devenue jolie et Off Campus. 📺";
        }

        if (
            question.includes("film") ||
            question.includes("titanic") ||
            question.includes("choristes") ||
            question.includes("pearl")
        ) {
            return "Anaïs aime particulièrement Titanic, mais aussi Les Choristes et Pearl Harbor. Titanic fait partie de ses grands favoris ! 🎬";
        }

        if (
            question.includes("piano") ||
            question.includes("musique") ||
            question.includes("jouer")
        ) {
            return "Anaïs joue du piano en autodidacte depuis deux ans grâce à des tutoriels YouTube. Elle possède un Casio Privia blanc. 🎹";
        }

        if (
            question.includes("ville") ||
            question.includes("londres") ||
            question.includes("tokyo") ||
            question.includes("cannes")
        ) {
            return "Ses villes préférées sont Londres, Tokyo et Cannes. Chacune a son charme ! 🌍";
        }

        if (
            question.includes("tahiti") ||
            question.includes("voyage")
        ) {
            return "Anaïs rêve d'aller à Tahiti depuis toute petite. C'est l'un de ses grands rêves de voyage ! 🌺";
        }

        if (
            question.includes("anaïs") ||
            question.includes("anais")
        ) {
            return "Anaïs est la créatrice de ce site ! Elle aime les séries, les films, le piano et découvrir de nouvelles villes. 💗";
        }

        if (
            question.includes("contact") ||
            question.includes("contacter")
        ) {
            return "Tu peux retrouver la rubrique Contact sur le site pour envoyer un message à Anaïs. ✉️";
        }

        return "Je ne connais pas encore la réponse à cette question ! Essaie de me demander quelque chose sur les séries, les films, le piano, les villes ou Tahiti. 🌸";
    }

    // Envoyer un message
    formulaire.addEventListener("submit", function(event) {
        event.preventDefault();

        const texte = champMessage.value.trim();

        if (texte === "") return;

        ajouterMessage(texte, "user-message");

        champMessage.value = "";

        setTimeout(function() {
            ajouterMessage(repondre(texte), "bot-message");
        }, 400);
    });

    // Boutons de suggestions
    suggestions.forEach(function(bouton) {

        bouton.addEventListener("click", function() {

            const question = bouton.dataset.question;

            if (!question) return;

            ajouterMessage(question, "user-message");

            setTimeout(function() {
                ajouterMessage(repondre(question), "bot-message");
            }, 400);

        });

    });

})();
