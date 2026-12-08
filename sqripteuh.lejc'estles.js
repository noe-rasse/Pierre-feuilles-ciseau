const inputName = document.querySelector("#name");
const form = document.querySelector("form");

if (inputName && form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault(); 
    localStorage.setItem("playerName", inputName.value);
  });
}

const playerName = localStorage.getItem("playerName");
document.querySelector(".playerName").textContent = playerName
const pierre = document.querySelector(".pierre");
const feuille = document.querySelector(".feuille");
const ciseau = document.querySelector(".ciseaux");

let scoreJoueur = 0;
let scoreIa = 0;
let scoreEgal = 0;

pierre.onclick = () => jouer("pierre");
feuille.onclick = () => jouer("feuille");
ciseau.onclick = () => jouer("ciseaux");

function jouer(joueur) {
    const ia = ["pierre", "feuille", "ciseaux"][Math.floor(Math.random() * 3)];
    if (joueur === ia) {
        scoreEgal++;
        document.querySelector(".nombre-egal").textContent = `${scoreEgal}`;
        document.querySelector(".phrase-score").textContent = `Egalité ! l'IA a joué ${ia}`;
        //alert(`Égalité ! (${scoreJoueur} - ${scoreIa})`);
    } else if (
        (joueur === "pierre" && ia === "ciseaux") ||
        (joueur === "feuille" && ia === "pierre") ||
        (joueur === "ciseaux" && ia === "feuille")
    ) {
        scoreJoueur++;
        document.querySelector(".nombre-joueur").textContent = `${scoreJoueur}`;        
        //alert(`Gagné ! ${scoreJoueur} - ${scoreIa}`);
        document.querySelector(".phrase-score").textContent = `Gagné ! l'IA a joué ${ia}`;
    } else {
        scoreIa++;
        document.querySelector(".nombre-robot").textContent = `${scoreIa}`;
        //alert(`Perdu ! ${scoreJoueur} - ${scoreIa}`);
        document.querySelector(".phrase-score").textContent = `Perdu ! l'IA a joué ${ia}`;
    }
}

const hidden = document.querySelector(".namepfp")
const active = document.querySelector(".pfc-parent")
const btn = document.querySelector(".btn-send")
btn.addEventListener('click', (event) => {
    hidden.style.display = "none" 
    active.style.display = "block"
});