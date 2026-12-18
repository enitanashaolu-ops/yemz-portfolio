const menu = document.querySelector(".menu");
const links = document.querySelector(".links");
menu.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    links.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
  }),
);
document.getElementById("year").textContent = new Date().getFullYear();

const words = [
  "Full-Stack Developer",
  "Problem Solver",
  "AI Automation Specialist",
  "Customer Service Professional",
  "Administrative Officer",
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
  const typing = document.getElementById("typing");
  const currentWord = words[wordIndex];

  typing.textContent = currentWord.substring(0, charIndex);

  if (!deleting && charIndex < currentWord.length) {
    charIndex++;
    setTimeout(typeEffect, 100);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeEffect, 1200);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 50);
  } else {
    deleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(typeEffect, 300);
  }
}

typeEffect();
