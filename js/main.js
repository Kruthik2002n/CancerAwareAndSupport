window.addEventListener("load", () => {
  const quoteText = document.getElementById("quote-text");
  const quoteAuthor = document.getElementById("quote-author");
  const newQuoteBtn = document.getElementById("new-quote-btn");

  const fallbackQuotes = [
    { text: "Cancer may have started the fight, but you control how it ends.", author: "Unknown" },
    { text: "Where there is hope, there is healing.", author: "Unknown" },
    { text: "You are stronger than you think.", author: "Unknown" },
  ];

  async function loadQuote() {
    try {
      const res = await fetch("https://api.quotable.io/random");
      const data = await res.json();

      quoteText.textContent = data.content;
      quoteAuthor.textContent = "— " + data.author;
    } catch {
      const random = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
      quoteText.textContent = random.text;
      quoteAuthor.textContent = "— " + random.author;
    }
  }

  newQuoteBtn.addEventListener("click", loadQuote);

  loadQuote();
});
document.addEventListener("DOMContentLoaded", function () {
  // =========================
  // Mobile Navigation Toggle
  // =========================
  const navToggle = document.getElementById("navToggle");
  const nav = document.querySelector(".nav");

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      nav.classList.toggle("show");
    });
  }

  // =========================
  // Quotes Section (NO API, always works)
  // =========================
  const quoteText = document.getElementById("quote-text");
  const quoteAuthor = document.getElementById("quote-author");
  const newQuoteBtn = document.getElementById("new-quote-btn");

  const quotes = [
    {
      text: "Cancer is a word, not a sentence.",
      author: "John Diamond",
    },
    {
      text: "You never know how strong you are until being strong is your only choice.",
      author: "Bob Marley",
    },
    {
      text: "Hope is the only thing stronger than fear.",
      author: "Unknown",
    },
    {
      text: "Every day may not be good, but there is something good in every day.",
      author: "Alice Morse Earle",
    },
    {
      text: "You are stronger than you think, braver than you believe, and loved more than you know.",
      author: "Unknown",
    },
  ];

  let currentIndex = 0;

  function showQuote(index) {
    if (!quoteText || !quoteAuthor) return;
    const q = quotes[index];
    quoteText.textContent = q.text;
    quoteAuthor.textContent = q.author ? "— " + q.author : "";
  }

  if (quoteText && quoteAuthor) {
    // show first quote on load
    showQuote(currentIndex);
  }

  if (newQuoteBtn) {
    newQuoteBtn.addEventListener("click", function () {
      currentIndex = (currentIndex + 1) % quotes.length;
      showQuote(currentIndex);
    });
  }

  // =========================
  // Contact Form Validation
  // =========================
  const contactForm = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formStatus = document.getElementById("formStatus");

  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  if (
    contactForm &&
    nameInput &&
    emailInput &&
    messageInput &&
    nameError &&
    emailError &&
    messageError &&
    formStatus
  ) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      // Clear previous messages
      nameError.textContent = "";
      emailError.textContent = "";
      messageError.textContent = "";
      formStatus.textContent = "";

      let isValid = true;

      // Name validation
      if (!nameInput.value.trim()) {
        nameError.textContent = "Please enter your name.";
        isValid = false;
      }

      // Email validation
      if (!emailInput.value.trim()) {
        emailError.textContent = "Please enter your email address.";
        isValid = false;
      } else if (!validateEmail(emailInput.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
      }

      // Message validation
      if (!messageInput.value.trim()) {
        messageError.textContent = "Please enter your message.";
        isValid = false;
      }

      if (!isValid) {
        formStatus.style.color = "#e91e63";
        formStatus.textContent = "Please correct the highlighted fields.";
        return;
      }

      // Simulate successful submit (no backend required)
      formStatus.style.color = "#2e7d32";
      formStatus.textContent =
        "Thank you for reaching out! We’ll get back to you soon.";

      contactForm.reset();
    });
  }
});