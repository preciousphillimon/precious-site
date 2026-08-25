/* =========================================
   ELEMENTS
========================================= */

const intro = document.getElementById("intro");
const mainSite = document.getElementById("mainSite");

const openBtn = document.getElementById("openBtn");

const envelope = document.getElementById("envelope");
const letterBtn = document.getElementById("letterBtn");

const musicBtn = document.getElementById("musicBtn");
const music = document.getElementById("loveMusic");

const heartContainer = document.getElementById("heartContainer");


/* =========================================
   OPEN WEBSITE
========================================= */

openBtn.addEventListener("click", () => {

  intro.style.opacity = "0";

  intro.style.transform = "scale(1.05)";

  intro.style.transition = "1s ease";

  setTimeout(() => {

    intro.style.display = "none";

    mainSite.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "instant"
    });

    startHearts();

    try {
      music.play();
    } catch (error) {
      console.log("Music needs user interaction.");
    }

  }, 900);

});


/* =========================================
   LETTER
========================================= */

letterBtn.addEventListener("click", () => {

  envelope.classList.toggle("open");

  if (envelope.classList.contains("open")) {

    letterBtn.innerHTML = "Close the letter ♡";

  } else {

    letterBtn.innerHTML = "Open the letter 💌";

  }

});


/* =========================================
   MUSIC
========================================= */

let musicPlaying = false;

musicBtn.addEventListener("click", () => {

  if (!music.src && music.children.length === 0) {

    alert(
      "Add your romantic MP3 file inside the audio element in index.html."
    );

    return;

  }

  if (musicPlaying) {

    music.pause();

    musicBtn.textContent = "♪";

    musicPlaying = false;

  } else {

    music.play();

    musicBtn.textContent = "♫";

    musicPlaying = true;

  }

});


/* =========================================
   FLOATING HEARTS
========================================= */

function createHeart() {

  const heart = document.createElement("div");

  heart.className = "floating-heart";

  const symbols = [
    "♥",
    "♡",
    "❤",
    "💕",
    "♡"
  ];

  heart.textContent =
    symbols[Math.floor(Math.random() * symbols.length)];

  heart.style.left =
    Math.random() * 100 + "vw";

  heart.style.fontSize =
    Math.random() * 15 + 10 + "px";

  heart.style.animationDuration =
    Math.random() * 3 + 4 + "s";

  heart.style.opacity =
    Math.random() * .6 + .3;

  heartContainer.appendChild(heart);

  setTimeout(() => {

    heart.remove();

  }, 7000);

}


function startHearts() {

  setInterval(() => {

    createHeart();

  }, 900);

}


/* =========================================
   CLICK HEART EFFECT
========================================= */

document.addEventListener("click", (event) => {

  if (
    event.target.tagName === "BUTTON" ||
    event.target.closest("button")
  ) {
    return;
  }

  const heart = document.createElement("div");

  heart.className = "floating-heart";

  heart.textContent = "♥";

  heart.style.left = event.clientX + "px";

  heart.style.bottom =
    window.innerHeight - event.clientY + "px";

  heart.style.fontSize = "18px";

  heart.style.animationDuration = "2.5s";

  heartContainer.appendChild(heart);

  setTimeout(() => {

    heart.remove();

  }, 3000);

});


/* =========================================
   SCROLL REVEAL
========================================= */

const revealElements = document.querySelectorAll(
  ".reason-card, .future-card, .section-heading"
);

const observer = new IntersectionObserver(
  (entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.style.opacity = "1";

        entry.target.style.transform =
          "translateY(0)";

        observer.unobserve(entry.target);

      }

    });

  },
  {
    threshold: 0.15
  }
);


revealElements.forEach((element) => {

  element.style.opacity = "0";

  element.style.transform = "translateY(30px)";

  element.style.transition =
    "opacity .8s ease, transform .8s ease";

  observer.observe(element);

});


/* =========================================
   SECRET KONAMI-STYLE SURPRISE
========================================= */

let secretCode = [];

const targetCode = [
  "s",
  "a",
  "m",
  "a",
  "n",
  "t",
  "h",
  "a"
];

document.addEventListener("keydown", (event) => {

  secretCode.push(event.key.toLowerCase());

  if (secretCode.length > targetCode.length) {

    secretCode.shift();

  }

  if (
    JSON.stringify(secretCode) ===
    JSON.stringify(targetCode)
  ) {

    secretSurprise();

    secretCode = [];

  }

});


/* =========================================
   SECRET SURPRISE
========================================= */

function secretSurprise() {

  for (let i = 0; i < 30; i++) {

    setTimeout(() => {

      createHeart();

    }, i * 100);

  }

  alert(
    "Samantha, you found the secret! ❤️\n\n" +
    "I love you more than this little website can explain.\n\n" +
    "— Precious"
  );

}


/* =========================================
   PAGE VISIBILITY
========================================= */

document.addEventListener(
  "visibilitychange",
  () => {

    if (document.hidden) {

      document.title =
        "Come back, Samantha ❤️";

    } else {

      document.title =
        "Precious ❤️ Samantha";

    }

  }
);