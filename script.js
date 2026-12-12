const screens = [...document.querySelectorAll(".screen")];
const curtain = document.getElementById("curtain");
const clickSound = document.getElementById("clickSound");

function playClick() {
  if (!clickSound) return;
  clickSound.currentTime = 0;
  clickSound.play().catch(() => {});
}

function goTo(id) {
  const next = document.getElementById(id);
  if (!next || next.classList.contains("active")) return;
  playClick();
  curtain.classList.remove("play");
  void curtain.offsetWidth;
  curtain.classList.add("play");

  const current = document.querySelector(".screen.active");
  if (current) {
    current.classList.add("leaving");
    current.classList.remove("active");
    setTimeout(() => current.classList.remove("leaving"), 700);
  }
  setTimeout(() => next.classList.add("active"), 240);
}

document.getElementById("yesButton").addEventListener("click", () => goTo("envelope"));
document.getElementById("noButton").addEventListener("click", () => goTo("error"));
document.getElementById("openEnvelope").addEventListener("click", () => {
  goTo("letter");

  setTimeout(() => {
    typeWriter(document.getElementById("letterText"), 35);
  }, 500);
});
document.getElementById("toSong").addEventListener("click", () => {
  goTo("song");
  const song = document.getElementById("dedicatedSong");
  if (song) song.play().catch(() => {});
});
document.getElementById("revealFinal").addEventListener("click", () => goTo("ending"));
document.getElementById("errorOk").addEventListener("click", () => goTo("invitation"));
document.getElementById("replay").addEventListener("click", () => goTo("invitation"));
const revealExplanation = document.getElementById("revealExplanation");
const songExplanation = document.getElementById("songExplanation");
const revealFinal = document.getElementById("revealFinal");

revealExplanation.addEventListener("click", () => {
  songExplanation.classList.remove("hidden");

  requestAnimationFrame(() => {
    songExplanation.classList.add("show");
  });

  revealExplanation.classList.add("hidden");
  revealFinal.classList.remove("hidden");
});

function typeWriter(element, speed = 35) {
  if (!element) return;

  const paragraphs = [...element.querySelectorAll("p")];

  paragraphs.forEach(p => {
    p.dataset.fullText = p.textContent;
    p.textContent = "";
  });

  element.classList.add("typing-cursor");

  let paragraphIndex = 0;
  let charIndex = 0;

  function type() {
    if (paragraphIndex >= paragraphs.length) {
      element.classList.remove("typing-cursor");
      return;
    }

    const currentParagraph = paragraphs[paragraphIndex];
    const fullText = currentParagraph.dataset.fullText;

    if (charIndex < fullText.length) {
      currentParagraph.textContent += fullText.charAt(charIndex);
      charIndex++;
      setTimeout(type, speed);
    } else {
      paragraphIndex++;
      charIndex = 0;
      setTimeout(type, 300);
    }
  }

  type();
}