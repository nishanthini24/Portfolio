AOS.init({ duration: 1000 });

// Typing effect
const text = ["Nishanthini", "a Java Developer", "a Web Developer"];
let typing = document.getElementById("typing");

// Function to type all words once
function runTypingEffect() {
  let i = 0, j = 0;

  function type() {
    if (i >= text.length) return; // Stop after all words typed

    const word = text[i];
    typing.textContent = word.substring(0, j++);

    if (j <= word.length) {
      setTimeout(type, 200); // Typing speed
    } else {
      i++;
      j = 0;
      setTimeout(type, 500); // Pause before next word
    }
  }

  type();
}

// ✅ Run on page load
window.addEventListener("load", runTypingEffect);

// ✅ Run again when Home nav link is clicked
document.querySelector('.nav-link[href="#main-bg"]').addEventListener('click', runTypingEffect);


// Active section highlight
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let currentSection = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (scrollY >= sectionTop) currentSection = section.getAttribute("id");
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(currentSection)) link.classList.add("active");
  });
});

