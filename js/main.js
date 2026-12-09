document.addEventListener("DOMContentLoaded", () => {
  // 1. Бургер-меню для мобільних екранів
  const header = document.querySelector(".site-header");
  const headerInner = document.querySelector(".header-inner");

  if (header && headerInner) {
    const burgerBtn = document.createElement("button");
    burgerBtn.type = "button";
    burgerBtn.className = "burger-btn";
    burgerBtn.setAttribute("aria-label", "Відкрити або закрити меню");
    burgerBtn.setAttribute("aria-expanded", "false");
    burgerBtn.innerHTML = "<span></span><span></span><span></span>";

    headerInner.appendChild(burgerBtn);

    burgerBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = header.classList.toggle("nav-open");
      burgerBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
      if (!header.contains(event.target)) {
        header.classList.remove("nav-open");
        burgerBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // 2. Спадне меню «Інформація»
  const dropdown = document.querySelector(".dropdown");
  const toggleBtn = document.querySelector(".dropdown-toggle");

  if (dropdown && toggleBtn) {
    toggleBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = dropdown.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (event) => {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        dropdown.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
        if (header) {
          header.classList.remove("nav-open");
        }
      }
    });
  }

  // 3. Динамічні поля форми реєстрації (application.html)
  const roleSelect = document.getElementById("user-role");
  const roleBlocks = document.querySelectorAll("[data-role-block]");

  function updateRoleFields() {
    if (!roleSelect || !roleBlocks.length) return;
    const selectedRole = roleSelect.value;

    roleBlocks.forEach((block) => {
      const isMatch = block.getAttribute("data-role-block") === selectedRole;
      block.hidden = !isMatch;

      const inputs = block.querySelectorAll("input, select, textarea");
      inputs.forEach((field) => {
        if (field.hasAttribute("data-required-when-visible")) {
          field.required = isMatch;
        }
      });
    });
  }

  if (roleSelect) {
    updateRoleFields();
    roleSelect.addEventListener("change", updateRoleFields);
  }

  // 4. Клієнтська валідація та обробка відправки форм
  const forms = document.querySelectorAll("form.form-box");
  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      form.classList.add("was-validated");

      if (!form.checkValidity()) {
        event.preventDefault();
        return;
      }

      if (form.id === "registration-form") {
        event.preventDefault();
        const statusEl = document.getElementById("form-status");
        const fullName = document.getElementById("user-name")?.value.trim() || "Користувач";
        if (statusEl) {
          statusEl.textContent = `Дякуємо, ${fullName}! Заявку оформлено у системі CampBase.`;
        }
      }
    });
  });
});