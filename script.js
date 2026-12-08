
const welcome = document.getElementById("welcome");
const letterPage = document.getElementById("letterPage");
const ending = document.getElementById("ending");

const envelope = document.querySelector(".envelope");
const openButton = document.getElementById("openButton");
const confession = document.getElementById("confession");
const revealButton = document.getElementById("revealButton");

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

const letterText = `Hiii Loriannn,

If you're seeing this, I want to say something that I've been keeping for a while now.

I like you more than a friend. Tbh, hindi ko alam kung kailan o paano nangyari 'to. Hindi naman siya biglaan. It just happened slowly hanggang sa dumating yung point na hindi ko na ma-deny sa sarili ko na you're important to me.

I think one of the reasons kung bakit kita nagustuhan is I have a soft spot for you. There's just something about you that makes me feel different. Kahit nga simpleng bagay na ginagawa mo, big deal na sa akin yon and it makes me happy.

I'm not telling you this kasi nag-e-expect ako ng something in return. Gusto ko lang na maging honest and direct sa kung ano ang nararamdaman ko.

If you don't feel the same way, that's completely okay. I respect your feelings towards me.`;

function showPage(page) {
  document.querySelectorAll(".page").forEach(p => {
    p.classList.remove("active");
  });

  page.classList.add("active");
}

openButton.addEventListener("click", openLetter);
envelope.addEventListener("click", openLetter);

let opened = false;

function openLetter() {
    
  if (opened) return;
  opened = true;

   playBackgroundMusic();

  envelope.classList.add("open");
  openButton.disabled = true;
  openButton.textContent = "Opening...";

  setTimeout(() => {
    showPage(letterPage);
    startWriting();
  }, 1300);
}

let writingTimer;

function startWriting() {
  confession.textContent = "";
  let index = 0;

  revealButton.style.display = "inline-block";

  clearInterval(writingTimer);

  writingTimer = setInterval(() => {
    if (index < letterText.length) {
      confession.textContent += letterText[index];
      index++;
    } else {
        clearInterval(writingTimer);
        revealButton.textContent = "Continue ♡";
        revealButton.style.display = "inline-block";
    }
  }, 65);
}

revealButton.addEventListener("click", () => {
  if (confession.textContent !== letterText) {
    clearInterval(writingTimer);
    confession.textContent = letterText;
    revealButton.textContent = "Continue ♡";
  } else {
    showPage(ending);
  }
});

function restartWebsite() {
  opened = false;
  clearInterval(writingTimer);

  confession.textContent = "";
  envelope.classList.remove("open");

  openButton.disabled = false;
  openButton.textContent = "Open My Letter ♡";

  showPage(welcome);
}

const heartsContainer = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("span");

  heart.classList.add("heart");
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";

  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (12 + Math.random() * 20) + "px";
  heart.style.animationDuration = (5 + Math.random() * 6) + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 11000);
}

setInterval(createHeart, 600);

// BACKGROUND MUSIC

// Attempt autoplay when the website loads
window.addEventListener("load", () => {
  music.volume = 0.5;

  music.play().catch(() => {
    console.log("Music will start after the first interaction.");
  });
});

// Start music when the envelope is clicked
function playBackgroundMusic() {
  if (music.paused) {
    music.play().catch(error => {
      console.log("Music playback unavailable:", error);
    });
  }
}