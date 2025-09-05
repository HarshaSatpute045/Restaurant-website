// ===== Navbar Toggle =====
const barIcon = document.querySelector(".bar_icon");
const navLinks = document.createElement("div"); // simple menu placeholder
navLinks.classList.add("mobile_menu");
navLinks.innerHTML = `
  <ul>
    <li><a href="#hero">Home</a></li>
    <li><a href="#menu">Menu</a></li>
    <li><a href="#features">Features</a></li>
    <li><a href="#footer">Contact</a></li>
  </ul>
`;
document.body.appendChild(navLinks);

barIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// ===== Smooth Scroll =====
document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  });
});

// ===== Newsletter Validation =====
const emailInput = document.querySelector(".news_letter input");
emailInput?.addEventListener("blur", () => {
  const email = emailInput.value;
  const regex = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!regex.test(email)) {
    alert("Please enter a valid email address!");
    emailInput.focus();
  }
});
