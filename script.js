// Year update
document.getElementById("year").textContent = new Date().getFullYear();

// Theme Toggle
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

// Modal
function openModal(projectName) {
  document.getElementById("modal").style.display = "flex";
  document.getElementById("modalText").textContent = projectName;
}
function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (!name || !email || !message) {
    alert("Please fill in all fields!");
    return;
  }
  if (!/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
    alert("Invalid email format!");
    return;
  }

  alert("Message sent successfully!");
  this.reset();
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Scroll reveal animation + Skill bar animation
window.addEventListener("scroll", () => {
  document.querySelectorAll(".reveal").forEach(el => {
    const windowHeight = window.innerHeight;
    const revealTop = el.getBoundingClientRect().top;
    if (revealTop < windowHeight - 50) {
      el.classList.add("active");
      // Animate skill bars
      el.querySelectorAll(".fill").forEach(bar => {
        const target = bar.getAttribute("data-skill");
        bar.style.width = target + "%";
      });
    }
  });
});