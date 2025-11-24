// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Simple contact form handler (just alert for now)
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const nameInput = document.getElementById("name");
    const name = nameInput.value.trim();

    if (!name) {
      alert("Please enter your name.");
      return;
    }

    alert("Thank you, " + name + "! Your message has been captured (demo only).");
    contactForm.reset();
  });
}
