
const toggle = document.getElementById("chat-toggle");
const close = document.getElementById("chat-close");
const windowChat = document.getElementById("chat-window");
const form = document.getElementById("chat-form");
const input = document.getElementById("chat-input");
const messages = document.getElementById("chat-messages");

toggle.addEventListener("click", () => {
    windowChat.classList.toggle("chat-hidden");
});

close.addEventListener("click", () => {
    windowChat.classList.add("chat-hidden");
});

function ajouterMessage(texte, classe) {
    const message = document.createElement("div");
    message.className = classe;
    message.textContent = texte;
    messages.appendChild(message);
    messages.scrollTop = messages.scrollHeight;
}

function repondre(question) {
    const q = question.toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    if (q.includes("bonjour") || q.includes("coucou") || q.includes("salut")) {
        return "Coucou ! 🌸 Ravie de discuter avec toi ! Que souhaites-tu découvrir ?";
    }

    if (q.includes("serie") || q.includes("maxton") || q.includes("campus")) {
        return "Les séries préférées présentées sur le site sont Maxton Hall, L'été où je suis devenue jolie et Off Campus ! 📺";
    }

    if (q.includes("film") || q.includes("titanic") || q.includes("choriste") || q.includes("pearl harbor")) {
        return "Les films préférés d'Anaïs sont Titanic, Les Choristes et Pearl Harbor. Son grand favori est Titanic ! 🎬";
    }

    if (q.includes("piano") || q.includes("casio") || q.includes("musique")) {
        return "Anaïs joue du piano en autodidacte depuis 2 ans avec des tutoriels YouTube. Elle possède un Casio Privia blanc. 🎹";
    }

    if (q.includes("morceau") || q.includes("chanson") || q.includes("jouer")) {
        return "Anaïs sait notamment jouer My Heart Will Go On, la musique de Titanic, et Zombie des Cranberries ! 🎶";
    }

    if (q.includes("ville") || q.includes("londres") || q.includes("tokyo") || q.includes("cannes")) {
        return "Les trois villes préférées présentées sur le site sont Londres, Tokyo et Cannes. 🌍";
    }

    if (q.includes("tahiti") || q.includes("reve") || q.includes("voyage")) {
        return "Le rêve d'Anaïs depuis toute petite est de partir à Tahiti ! Une destination qui la fait rêver. 🌺";
    }

    if (q.includes("anais") || q.includes("qui es")) {
        return "Anaïs est la créatrice de ce site. Elle habite à Léognan et joue du piano en autodidacte depuis 2 ans. 🌸";
    }

    if (q.includes("contact") || q.includes("contacter")) {
        return "Tu peux retrouver le formulaire de contact dans la rubrique Contact du site ! 💌";
    }

    if (q.includes("merci")) {
        return "Avec plaisir ! Merci pour ta visite dans le petit monde d'Anaïs ! 🌷";
    }

    return "Je ne connais pas encore la réponse à cette question ! Mais tu peux me demander des informations sur les séries, les films, le piano, les morceaux, les villes ou Tahiti. 🎹";
}

function envoyer(question) {
    const texte = question.trim();

    if (!texte) return;

    ajouterMessage(texte, "user-message");

    const reponse = repondre(texte);

    setTimeout(() => {
        ajouterMessage(reponse, "bot-message");
    }, 400);
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    envoyer(input.value);
    input.value = "";
});

document.querySelectorAll(".chat-suggestions button").forEach(button => {
    button.addEventListener("click", () => {
        envoyer(button.dataset.question);
    });
});
