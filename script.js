const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const darkModeBtn = document.getElementById("darkModeBtn");
const contactForm = document.getElementById("contactForm");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

darkModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    darkModeBtn.textContent = "Light";
  } else {
    darkModeBtn.textContent = "Dark";
  }
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  alert("Thank you! Your message has been submitted.");
  contactForm.reset();
});