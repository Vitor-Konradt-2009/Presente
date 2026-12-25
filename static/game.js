const CONFIG = {
    nome: "GABRIELY",

    memorias: [
        {
            foto: "foto1.jpg",
            titulo: "O começo",
            frase: "Desde o começo eu sonhava em ter você pra sempre."
        },
        {
            foto: "foto8.jpg",
            titulo: "E assim foi indo",
            frase: "A gente começou a fazer mais coisas juntos, e meu amor crescia junto."
        },
        {
            foto: "foto4.jpg",
            titulo: "Com o tempo... a intimidade",
            frase: "Quando começamos a ser realmente nós mesmos, eu tive certeza."
        },
        {
            foto: "foto2.jpg",
            titulo: "Eu e você, nós",
            frase: "Você virou a minha escolha, agora sim tava perfeito."
        },
        {
            foto: "foto6.jpg",
            titulo: "Juntos é melhor",
            frase: "Fazer as coisas junto com você virou costume, nada poderia ser melhor."
        },
        {
            foto: "foto7.jpg",
            titulo: "Memórias",
            frase: "Tantas coisas que vivemos juntos, experiências novas chegavam a todo vapor."
        },
        {
            foto: "foto5.jpg",
            titulo: "Fiel escudeira",
            frase: "Você me acompanhava em todas as conquistas e me apoiava em todas as dificuldades."
        },
        {
            foto: "foto3.jpg",
            titulo: "Mais que um sonho",
            frase: "Tantos sonhos vividos, e o principal era você."
        }
    ],

    mensagemFinal: "Hoje o dia é seu, o dia que me trouxe alguém tão especial como você, que transforma todos os meus dias. Eu agradeço muito por ter você na minha vida. Você é muito especial para mim, quero que você sempre se sinta confortável comigo. A cada dia que passa eu tenho mais certeza de que você é quem eu quero passar o resto da vida, cada brincadeira, cada sorriso, cada olhar, tudo me leva até você. Todo momento que passamos juntos vai nos formando e deixando tudo ainda mais especial. Te desejo tudo de melhor sempre, e sempre vou te dar o meu melhor. Eu amo muito você! FELIZ ANIVERSÁRIO!!"
};

const $ = id => document.getElementById(id);

const game = $("game");
const music = $("music");

const screens = [
    "intro",
    "challenge",
    "surprise",
    "memories",
    "ending"
];

const flowers = ["🌸", "🌼", "🌷", "🌻", "🌺"];
const plants = ["🌿", "🌱", "🌷", "🌼", "🪻"];

let score = 0;
let memoryIndex = 0;
let currentScreen = "intro";
let soundEnabled = false;
let surpriseTimer = null;

function showScreen(id) {
    screens.forEach(screen => {
        $(screen).hidden = screen !== id;
    });

    currentScreen = id;
}

function random(min, max) {
    return Math.random() * (max - min) + min;
}

function createPlants() {
    $("plants").replaceChildren();

    for (let i = 0; i < 22; i++) {
        const plant = document.createElement("span");

        plant.className = "plant";
        plant.textContent = plants[i % plants.length];

        plant.style.left = `${i * 4.8}%`;
        plant.style.bottom = `${random(-15, 5)}px`;
        plant.style.animationDelay = `${random(-3, 0)}s`;

        $("plants").appendChild(plant);
    }
}

function burst(amount = 20) {
    if (window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches) return;

    const symbols = ["♥", "🌸", "✨", "🌷", "💗"];

    for (let i = 0; i < amount; i++) {
        const particle = document.createElement("span");

        particle.className = "particle";
        particle.textContent =
            symbols[Math.floor(random(0, symbols.length))];

        particle.style.left = `${random(3, 95)}%`;
        particle.style.top = `${random(35, 95)}%`;
        particle.style.fontSize = `${random(15, 29)}px`;
        particle.style.animationDelay = `${random(0, .5)}s`;

        $("particles").appendChild(particle);

        particle.addEventListener("animationend", () => {
            particle.remove();
        }, { once: true });
    }
}

async function toggleMusic() {
    if (soundEnabled) {
        music.pause();
        soundEnabled = false;
        $("sound").textContent = "♪";
        return;
    }

    try {
        music.volume = 0.35;
        await music.play();
        soundEnabled = true;
        $("sound").textContent = "♫";
    } catch {
        soundEnabled = false;
        $("sound").textContent = "♪";
    }
}

function updateScore() {
    $("score").textContent = `Flores: ${score}/5`;
    $("progress-fill").style.width = `${score * 20}%`;
}

function spawnFlower() {
    const field = $("field");
    field.replaceChildren();

    const flower = document.createElement("button");

    flower.className = "flower";
    flower.textContent = flowers[score % flowers.length];
    flower.setAttribute("aria-label", "Coletar flor");

    flower.style.left = `${random(15, 85)}%`;
    flower.style.top = `${random(20, 80)}%`;

    flower.addEventListener("click", () => {
        if (currentScreen !== "challenge") return;

        flower.disabled = true;
        score++;

        updateScore();
        burst(8);

        $("cat").style.left = `${random(12, 78)}%`;
        $("cat").style.bottom = `${random(8, 22)}%`;

        field.replaceChildren();

        if (score >= 5) {
            finishChallenge();
        } else {
            spawnFlower();
        }
    }, { once: true });

    field.appendChild(flower);
}

function startGame() {
    clearTimeout(surpriseTimer);

    score = 0;
    memoryIndex = 0;

    game.classList.remove("celebration");

    updateScore();
    showScreen("challenge");
    spawnFlower();
}

function finishChallenge() {
    $("challenge").hidden = true;
    game.classList.add("celebration");

    burst(35);

    surpriseTimer = setTimeout(() => {
        showScreen("surprise");
    }, 700);
}

function showMemory() {
    const memory = CONFIG.memorias[memoryIndex];

    if (!memory) {
        showEnding();
        return;
    }

    $("memory-number").textContent =
        `Memória ${memoryIndex + 1} de ${CONFIG.memorias.length}`;

    $("memory-photo").src =
        `/static/fotos/${encodeURIComponent(memory.foto)}`;

    $("memory-title").textContent = memory.titulo;
    $("memory-text").textContent = memory.frase;

    $("next").textContent =
        memoryIndex === CONFIG.memorias.length - 1
            ? "Ver mensagem final"
            : "Próxima lembrança";

    showScreen("memories");
    burst(12);
}

function showEnding() {
    $("final-message").textContent = CONFIG.mensagemFinal;

    showScreen("ending");
    burst(45);
}

$("start").addEventListener("click", startGame);

$("sound").addEventListener("click", toggleMusic);

$("reveal").addEventListener("click", () => {
    memoryIndex = 0;
    showMemory();
});

$("next").addEventListener("click", () => {
    memoryIndex++;
    showMemory();
});

$("replay").addEventListener("click", () => {
    game.classList.remove("celebration");
    $("particles").replaceChildren();
    showScreen("intro");
});

createPlants();
showScreen("intro");