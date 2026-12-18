// Mobile navigation and simple contact form interactions.
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    document.getElementById("formNote").textContent =
      `Thank you, ${name}! Your form was completed successfully. This demo does not send data to a server.`;
    alert("Thank you! Your message form has been submitted in this demo.");
  });

  contactForm.addEventListener("reset", () => {
    const note = document.getElementById("formNote");
    setTimeout(() => {
      note.textContent = "Demo form: submission displays a confirmation in this browser; it does not send email to a server.";
    }, 0);
  });
}

const alertButton = document.getElementById("alertButton");
if (alertButton) {
  alertButton.addEventListener("click", () => {
    alert("Hello! Thank you for visiting Naeem Ahmed's portfolio.");
  });
}
