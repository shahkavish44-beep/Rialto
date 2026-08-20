// ============================================
// FAQ ACCORDION — "The Trial"
// Click a question, it opens. Click again, it closes.
// ============================================
const trialQuestions = document.querySelectorAll(".trial-question");

trialQuestions.forEach((button) => {
  button.addEventListener("click", () => {
    const qa = button.parentElement;
    const isOpen = qa.classList.contains("open");

    // close all others first (accordion behavior)
    document.querySelectorAll(".trial-qa").forEach((item) => {
      item.classList.remove("open");
      item.querySelector(".trial-question").setAttribute("aria-expanded", "false");
    });

    // open this one if it wasn't already open
    if (!isOpen) {
      qa.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

// ============================================
// BOND FORM — register.html
// Basic validation: nothing empty, email looks
// like an email, phone is 10 digits, checkbox ticked.
// ============================================
const bondForm = document.getElementById("bond-form");

if (bondForm) {
  bondForm.addEventListener("submit", (event) => {
    event.preventDefault();                                                  // stop actual page reload/submit

    let isValid = true;

    // clear old errors first
    document.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
    document.querySelectorAll(".invalid").forEach((el) => el.classList.remove("invalid"));

    const showError = (fieldId, message) => {
      const input = document.getElementById(fieldId);
      const errorEl = document.querySelector(`[data-error-for="${fieldId}"]`);
      if (input) input.classList.add("invalid");
      if (errorEl) errorEl.textContent = message;
      isValid = false;
    };

    const fullname = document.getElementById("fullname").value.trim();
    if (fullname === "") showError("fullname", "This clause cannot be left blank.");

    const email = document.getElementById("email").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) showError("email", "Enter a valid correspondence address.");

    const phone = document.getElementById("phone").value.trim();
    const phonePattern = /^[0-9]{10}$/;
    if (!phonePattern.test(phone)) showError("phone", "Enter a valid 10-digit number.");

    const college = document.getElementById("college").value.trim();
    if (college === "") showError("college", "This clause cannot be left blank.");

    const year = document.getElementById("year").value;
    if (year === "") showError("year", "Choose your year.");

    const teamsize = document.getElementById("teamsize").value;
    if (teamsize === "") showError("teamsize", "Choose your team size.");

    const terms = document.getElementById("terms").checked;
    if (!terms) showError("terms", "The bond must be agreed to.");

    if (!isValid) return; // stop here if anything failed

    // "Seal the bond" — hide form, show success message
    bondForm.hidden = true;
    document.getElementById("bond-success").hidden = false;
    document.getElementById("bond-success").scrollIntoView({ behavior: "smooth" });
  });
}

// ============================================
// NAVBAR — add background once user scrolls down
// ============================================
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.style.borderBottomColor = "rgba(201, 162, 75, 0.5)";
  } else {
    navbar.style.borderBottomColor = "rgba(201, 162, 75, 0.25)";
  }
});
