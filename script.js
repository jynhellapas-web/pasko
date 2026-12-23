
const welcomeScreen = document.getElementById("welcomeScreen");
const letterScreen = document.getElementById("letterScreen");
const yesScreen = document.getElementById("yesScreen");

const openGiftBtn = document.getElementById("openGiftBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const homeBtn = document.getElementById("homeBtn");

const christmasMusic = document.getElementById("christmasMusic");
const noMessage = document.getElementById("noMessage");

let yesCount = 0;

const funnyMessages = [
    "HAHAHAHA try again! 😭",
    "Are you sure jud? 👀",
    "The YES buttons are multiplying! 💗",
    "Grabe, daghan na kaayog YES! 😂",
    "Pasko man unta, Fam! 🎄",
    "SURPRISE! MORE YES BUTTONS! 🎀",
    "The YES army is growing! 😭",
    "HAHAHAHA Merry Christmas!"
];

// OPEN GIFT
openGiftBtn.addEventListener("click", () => {
    welcomeScreen.classList.add("hidden");
    letterScreen.classList.remove("hidden");

    christmasMusic.play().catch(() => {
        console.log("Music playback needs user interaction.");
    });
});

// CREATE YES BUTTONS EVERYWHERE
noBtn.addEventListener("click", () => {

    for (let i = 0; i < 5; i++) {

        if (yesCount >= 60) break;

        const newYes = document.createElement("button");

        newYes.textContent = "YES! 💗";
        newYes.classList.add("yes-btn", "floating-yes");

        const buttonWidth = 120;
        const buttonHeight = 45;

        const maxX = Math.max(0, window.innerWidth - buttonWidth);
        const maxY = Math.max(0, window.innerHeight - buttonHeight);

        newYes.style.left = Math.random() * maxX + "px";
        newYes.style.top = Math.random() * maxY + "px";

        newYes.addEventListener("click", acceptPamasko);

        document.body.appendChild(newYes);

        yesCount++;
    }

    const randomMessage =
        funnyMessages[Math.floor(Math.random() * funnyMessages.length)];

    noMessage.textContent = randomMessage;

    noBtn.textContent = "NO gihapon 😭";
});

// ALL YES BUTTONS LEAD HERE
function acceptPamasko() {

    letterScreen.classList.add("hidden");
    yesScreen.classList.remove("hidden");

    document.querySelectorAll(".floating-yes").forEach(button => {
        button.remove();
    });

    christmasMusic.play().catch(() => {});

    createConfetti();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

yesBtn.addEventListener("click", acceptPamasko);

// BACK TO BEGINNING
homeBtn.addEventListener("click", () => {

    yesScreen.classList.add("hidden");
    welcomeScreen.classList.remove("hidden");

    christmasMusic.pause();
    christmasMusic.currentTime = 0;

    document.querySelectorAll(".floating-yes").forEach(button => {
        button.remove();
    });

    yesCount = 0;
    noBtn.textContent = "NO 😭";
    noMessage.textContent = "";
});

// FALLING SNOW
function createSnow() {

    const snow = document.createElement("div");

    snow.classList.add("snowflake");
    snow.textContent = "❄";

    snow.style.left = Math.random() * 100 + "vw";
    snow.style.fontSize = Math.random() * 12 + 10 + "px";
    snow.style.animationDuration = Math.random() * 3 + 3 + "s";

    document.body.appendChild(snow);

    setTimeout(() => {
        snow.remove();
    }, 6000);
}

setInterval(createSnow, 250);

// CONFETTI
function createConfetti() {

    const emojis = ["🎉", "💗", "🎄", "✨", "🎀", "🎁"];

    for (let i = 0; i < 60; i++) {

        const confetti = document.createElement("div");

        confetti.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-30px";
        confetti.style.fontSize = "22px";
        confetti.style.zIndex = "1000";
        confetti.style.pointerEvents = "none";

        document.body.appendChild(confetti);

        const duration = Math.random() * 3 + 2;

        confetti.animate(
            [
                { transform: "translateY(0) rotate(0deg)", opacity: 1 },
                {
                    transform: `translateY(${window.innerHeight + 50}px) rotate(720deg)`,
                    opacity: 0
                }
            ],
            {
                duration: duration * 1000,
                easing: "linear"
            }
        );

        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}
