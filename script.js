AOS.init({ duration: 1000 });

// Typing effect
const text = ["Nishanthini", "a Java Developer", "a Web Developer"];
let i = 0, j = 0, current = "", isDeleting = false;
const typing = document.getElementById("typing");

function type() {
  const word = text[i];
  current = isDeleting ? word.substring(0, j--) : word.substring(0, j++);
  typing.textContent = current;

  if (!isDeleting && j === word.length + 1) {
    isDeleting = true;
    setTimeout(type, 1000);
  } else if (isDeleting && j === 0) {
    isDeleting = false;
    i = (i + 1) % text.length;
  }
  setTimeout(type, isDeleting ? 120 : 200);
}
type();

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
