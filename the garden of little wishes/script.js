const enterButton = document.getElementById("enterGarden");
const welcomeScreen = document.getElementById("welcomeScreen");
const gardenScreen = document.getElementById("gardenScreen");
console.log(enterButton);
console.log(welcomeScreen);
console.log(gardenScreen);

const leftGate = document.querySelector(".left-gate");
const rightGate = document.querySelector(".right-gate");
enterButton.addEventListener("click", function() {
    leftGate.classList.add("open");
    rightGate.classList.add("open");

    setTimeout(function() {
        welcomeScreen.style.display = "none";
        gardenScreen.style.display = "block";
    }, 1200);
});
    
let plantedFlowers = [];

function plantFlower(name) {
    const flower = document.querySelector(
        `[data-flower="${name}"]`
    );

    if (!flower || plantedFlowers.includes(name)) return;

    flower.classList.add("planted");
    plantedFlowers.push(name);

    if (plantedFlowers.length === 5) {
        document.getElementById("gardenMessage").textContent =
            "Look at the little garden you've grown, Anshra! ♡";
    }
}

document.querySelector('[data-flower="cherry"]').addEventListener("click", function () {
    if (this.classList.contains("planted")) {
        this.classList.toggle("show-message");
    }
});

document.querySelector('[data-flower="lily"]').addEventListener("click", function () {
    if (this.classList.contains("planted")) {
        this.classList.toggle("show-message");
    }
});

document.querySelector('[data-flower="tulip"]').addEventListener("click", function () {
    if (this.classList.contains("planted")) {
        this.classList.toggle("show-message");
    }
});

document.querySelector('[data-flower="lavender"]').addEventListener("click", function () {
    if (this.classList.contains("planted")) {
        this.classList.toggle("show-message");
    }
});

document.querySelector('[data-flower="daisy"]').addEventListener("click", function () {
    if (this.classList.contains("planted")) {
        this.classList.toggle("show-message");
    }
});

function toggleMusic() {
    const music = document.getElementById("gardenMusic");
    const button = document.getElementById("musicToggle");

    if (music.paused) {
        music.play();
        button.textContent = "♫ Turn music off";
    } else {
        music.pause();
        button.textContent = "♫ Turn music on";
    }
}