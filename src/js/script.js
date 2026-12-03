import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import JustValidate from "just-validate";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "purecss/build/grids-min.css";
import "purecss/build/grids-responsive-min.css";

import "../sass/style.scss";

const burger = document.querySelector(".burger"),
  close = document.querySelector(".header__menu-close"),
  menu = document.querySelector(".header__menu");

burger.addEventListener("click", () => {
  menu.classList.add("header__menu-active");
  document.body.style.overflow = "hidden";
});

close.addEventListener("click", () => {
  menu.classList.remove("header__menu-active");
  document.body.style.overflow = "";
});

try {
  const promoBtn = document.querySelector(".promo__btn");

  promoBtn.addEventListener("click", () => {
    window.location.href = "catalog.html";
  });
} catch (e) {}

try {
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
} catch (e) {}

try {
  const tabs = document.querySelectorAll(".catalog__tab");
  const contents = document.querySelectorAll(".catalog__content-item");

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("catalog__tab-active"));
      contents.forEach((c) => (c.style.display = "none"));

      tab.classList.add("catalog__tab-active");
      contents[index].style.display = "flex";
    });
  });

  contents.forEach((c, i) => (c.style.display = i === 0 ? "flex" : "none"));
} catch (e) {}

try {
  const toast = document.querySelector("#toast");

  function showToast(message, type = "success") {
    const icon = toast.querySelector(".toast__icon");
    const text = toast.querySelector(".toast__text");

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

  const validateTouchForm = new JustValidate(".touch__form");

  validateTouchForm
    .addField("#name", [
      {
        rule: "required",
        errorMessage: "Поле повинно бути заповнене",
      },
      {
        rule: "minLength",
        value: 3,
        errorMessage: "Мінімум 2 символи",
      },
    ])
    .addField("#email", [
      {
        rule: "required",
        errorMessage: "Поле повинно бути заповнене",
      },
      {
        rule: "email",
        errorMessage: "Не вірний формат пошти",
      },
    ])
    .addField(
      "#question",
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
        errorsContainer: document
          .querySelector("#question")
          .parentElement.querySelector(".error-message"),
      },
    )
    .addField(
      "#checkbox",
      [
        {
          rule: "required",
          errorMessage: "Поле повинно бути заповнене",
        },
      ],
      {
        errorsContainer: document
          .querySelector("#checkbox")
          .parentElement.parentElement.querySelector(".checkbox-error-message"),
      },
    )
    .onSuccess((event) => {
      const form = event.currentTarget;
      const formData = new FormData(form);

      fetch("https://httpbin.org/post", {
        method: "POST",
        body: formData,
      })
        .then((res) => {
          if (!res.ok) {
            throw new Error("Server error");
          }

          return res.json();
        })
        .then((data) => {
          console.log("Success:", data);

          form.reset();
          showToast("Ваше повідомлення успішно надіслано!", "success");
        })
        .catch((error) => {
          console.error(error);

          showToast(
            "Щось пішло не так. Будь ласка, спробуйте ще раз пізніше.",
            "error",
          );
        });
    });
} catch (e) {}

try {
  const validateFooterForm = new JustValidate(".footer__form");

  validateFooterForm
    .addField(
      "#footer__input",
      [
        {
          rule: "required",
          errorMessage: "Поле повинно бути заповнене",
        },
        {
          rule: "email",
          errorMessage: "Не вірний формат пошти",
        },
      ],
      {
        errorsContainer: document
          .querySelector("#footer__input")
          .parentElement.querySelector(".email-error-message"),
      },
    )
    .addField(
      "#footer__checkbox",
      [
        {
          rule: "required",
          errorMessage: "Поле повинно бути заповнене",
        },
      ],
      {
        errorsContainer: document
          .querySelector("#footer__checkbox")
          .parentElement.parentElement.querySelector(".checkbox-error-message"),
      },
    );
} catch (e) {}
