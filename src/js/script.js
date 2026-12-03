import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import JustValidate from "just-validate";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "purecss/build/grids-min.css";
import "purecss/build/grids-responsive-min.css";

import "../sass/style.scss";

// ================================
// BURGER MENU
// ================================

const burger = document.querySelector(".burger");
const close = document.querySelector(".header__menu-close");
const menu = document.querySelector(".header__menu");

if (burger && menu) {
  burger.addEventListener("click", () => {
    menu.classList.add("header__menu-active");
    document.body.style.overflow = "hidden";
  });
}

if (close && menu) {
  close.addEventListener("click", () => {
    menu.classList.remove("header__menu-active");
    document.body.style.overflow = "";
  });
}

// ================================
// PROMO BUTTON
// ================================

const promoBtn = document.querySelector(".promo__btn");

if (promoBtn) {
  promoBtn.addEventListener("click", () => {
    window.location.href = "catalog.html";
  });
}

// ================================
// WORKS SLIDER
// ================================

const worksSlider = document.querySelector(".works__slider");

if (worksSlider) {
  new Swiper(".works__slider", {
    slidesPerView: 1,
    loop: true,

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },

    navigation: {
      nextEl: ".icon-right-open",
      prevEl: ".icon-left-open",
    },

    breakpoints: {
      1200: {
        slidesPerView: 3,
        spaceBetween: 5,
        loop: true,
      },

      1920: {
        spaceBetween: 35,
        slidesPerView: 3,
      },
    },

    modules: [Navigation, Pagination],
  });
}

// ================================
// CATALOG TABS
// ================================

const tabs = document.querySelectorAll(".catalog__tab");
const contents = document.querySelectorAll(".catalog__content-item");

if (tabs.length && contents.length) {
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      tabs.forEach((item) => {
        item.classList.remove("catalog__tab-active");
      });

      contents.forEach((content) => {
        content.style.display = "none";
      });

      tab.classList.add("catalog__tab-active");

      if (contents[index]) {
        contents[index].style.display = "flex";
      }
    });
  });

  contents.forEach((content, index) => {
    content.style.display = index === 0 ? "flex" : "none";
  });
}

// ================================
// FORMS & TOAST
// ================================

// Створення Toast

let toast = document.querySelector("#toast");

if (!toast) {
  toast = document.createElement("div");

  toast.id = "toast";
  toast.className = "toast";

  toast.innerHTML = `
    <span class="toast__icon"></span>
    <span class="toast__text"></span>
  `;

  document.body.append(toast);
}

// Показ Toast

function showToast(message, type = "success") {
  const icon = toast.querySelector(".toast__icon");
  const text = toast.querySelector(".toast__text");

  if (!icon || !text) return;

  text.textContent = message;

  toast.classList.remove("success", "error");

  if (type === "success") {
    toast.classList.add("success");
    icon.textContent = "✅";
  } else {
    toast.classList.add("error");
    icon.textContent = "❌";
  }

  toast.classList.add("show");

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// ================================
// FORM HELPERS
// ================================

// Створення контейнера для помилок

function getErrorContainer(form, className, element) {
  let container = form.querySelector(`.${className}`);

  if (!container) {
    container = document.createElement("div");
    container.className = className;

    element.after(container);
  }

  return container;
}

// Перевірка та створення ID для форми

function ensureFormId(form, prefix, index) {
  if (!form.id) {
    form.id = `${prefix}-${index}`;
  }

  return `#${form.id}`;
}

// Перевірка та створення ID для поля

function ensureFieldId(field, form, fieldName) {
  if (!field.id) {
    field.id = `${form.id}-${fieldName}`;
  }

  return `#${field.id}`;
}

// ================================
// FORM SENDING
// ================================

function sendForm(form, successMessage) {
  const submitButton = form.querySelector(
    'button[type="submit"], input[type="submit"]',
  );

  if (submitButton) {
    submitButton.disabled = true;
  }

  const formData = new FormData(form);

  fetch("https://httpbin.org/post", {
    method: "POST",
    body: formData,
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Server error");
      }

      return response.json();
    })
    .then(() => {
      form.reset();

      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }

      showToast(successMessage, "success");
    })
    .catch((error) => {
      console.error("Form sending error:", error);

      showToast(
        "Щось пішло не так. Будь ласка, спробуйте ще раз пізніше.",
        "error",
      );
    })
    .finally(() => {
      if (submitButton) {
        submitButton.disabled = false;
      }
    });
}

// ================================
// CONTACT FORMS
// ================================

const touchForms = document.querySelectorAll(".touch__form");

touchForms.forEach((form, index) => {
  // ID форми

  const formSelector = ensureFormId(form, "touch-form", index);

  // Поля форми

  const name = form.querySelector('[name="name"]');
  const email = form.querySelector('[name="email"]');
  const question = form.querySelector('[name="question"]');
  const checkbox = form.querySelector(".touch__checkbox");

  if (!name || !email || !question || !checkbox) {
    console.warn("Contact form has missing fields:", form);
    return;
  }

  // ID полів

  const nameSelector = ensureFieldId(name, form, "name");
  const emailSelector = ensureFieldId(email, form, "email");
  const questionSelector = ensureFieldId(question, form, "question");
  const checkboxSelector = ensureFieldId(checkbox, form, "checkbox");

  // Name для відправки

  if (!name.name) name.name = "name";
  if (!email.name) email.name = "email";
  if (!question.name) question.name = "question";
  if (!checkbox.name) checkbox.name = "agreement";

  // Контейнери помилок

  const questionError = getErrorContainer(form, "error-message", question);

  const checkboxError = getErrorContainer(
    form,
    "checkbox-error-message",
    checkbox.closest("label") || checkbox,
  );

  // Валідація

  const validator = new JustValidate(formSelector);

  validator
    .addField(nameSelector, [
      {
        rule: "required",
        errorMessage: "Поле повинно бути заповнене",
      },
      {
        rule: "minLength",
        value: 3,
        errorMessage: "Мінімум 3 символи",
      },
    ])

    .addField(emailSelector, [
      {
        rule: "required",
        errorMessage: "Поле повинно бути заповнене",
      },
      {
        rule: "email",
        errorMessage: "Невірний формат пошти",
      },
    ])

    .addField(
      questionSelector,
      [
        {
          rule: "required",
          errorMessage: "Поле повинно бути заповнене",
        },
        {
          rule: "minLength",
          value: 5,
          errorMessage: "Мінімум 5 символів",
        },
      ],
      {
        errorsContainer: questionError,
      },
    )

    .addField(
      checkboxSelector,
      [
        {
          rule: "required",
          errorMessage: "Потрібно прийняти умови",
        },
      ],
      {
        errorsContainer: checkboxError,
      },
    )

    .onSuccess((event) => {
      sendForm(event.currentTarget, "Ваше повідомлення успішно надіслано!");
    });
});

// ================================
// FOOTER SUBSCRIPTION FORMS
// ================================

const footerForms = document.querySelectorAll(".footer__form");

footerForms.forEach((form, index) => {
  // ID форми

  const formSelector = ensureFormId(form, "footer-form", index);

  // Поля форми

  const email = form.querySelector(".footer__input");
  const checkbox = form.querySelector(".footer__checkbox");

  if (!email || !checkbox) {
    console.warn("Footer form has missing fields:", form);
    return;
  }

  // ID полів

  const emailSelector = ensureFieldId(email, form, "email");
  const checkboxSelector = ensureFieldId(checkbox, form, "checkbox");

  // Name для відправки

  if (!email.name) email.name = "email";
  if (!checkbox.name) checkbox.name = "agreement";

  // Контейнери помилок

  const emailError = getErrorContainer(form, "email-error-message", email);

  const checkboxError = getErrorContainer(
    form,
    "checkbox-error-message",
    checkbox.closest("label") || checkbox,
  );

  // Валідація

  const validator = new JustValidate(formSelector);

  validator
    .addField(
      emailSelector,
      [
        {
          rule: "required",
          errorMessage: "Поле повинно бути заповнене",
        },
        {
          rule: "email",
          errorMessage: "Невірний формат пошти",
        },
      ],
      {
        errorsContainer: emailError,
      },
    )

    .addField(
      checkboxSelector,
      [
        {
          rule: "required",
          errorMessage: "Потрібно прийняти умови",
        },
      ],
      {
        errorsContainer: checkboxError,
      },
    )

    .onSuccess((event) => {
      sendForm(event.currentTarget, "Ви успішно підписалися на розсилку!");
    });
});
