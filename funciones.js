// main.js
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const id = link.getAttribute("href").replace("#", "");
    const section = document.getElementById(id);
    section.scrollIntoView({ behavior: "smooth" });
  });
});
