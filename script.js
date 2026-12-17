// Mobile menu
const menuBtn = document.querySelector("#menu-btn");
const nav = document.querySelector("#main-nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuBtn.textContent = isOpen ? "Close" : "Menu";
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Theme toggle
const themeBtn = document.querySelector("#theme-btn");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "Light mode";
}

themeBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// Project filter
const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => {
      const active = btn === button;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active);
    });

    projects.forEach((project) => {
      const matches = filter === "all" || project.dataset.category === filter;
      project.classList.toggle("hidden", !matches);
    });
  });
});

// Contact form
const form = document.querySelector("#contact-form");

if (form) {
  const status = document.querySelector("#form-status");
  const name = document.querySelector("#name");
  const email = document.querySelector("#email");
  const message = document.querySelector("#message");
  const fields = [name, email, message];

  fields.forEach((field) => {
    field.addEventListener("input", () => field.classList.remove("invalid"));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const checks = [
      [name, name.value.trim() !== ""],
      [email, email.value.trim().includes("@") && email.value.trim().includes(".")],
      [message, message.value.trim().length >= 10],
    ];

    let allOk = true;
    checks.forEach(([field, ok]) => {
      field.classList.toggle("invalid", !ok);
      if (!ok) allOk = false;
    });

    if (!allOk) {
      status.textContent = "Please check the highlighted fields and try again.";
      status.className = "form-status error";
      return;
    }

    status.textContent = "Thanks, " + name.value.trim() + "! Your message looks good.";
    status.className = "form-status success";
    form.reset();
  });
}
