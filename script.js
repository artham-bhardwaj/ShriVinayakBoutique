const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".site-nav");

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  navigation.classList.toggle("is-open", !isExpanded);
});

navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("is-open");
  }
});

const looks = [
  {
    image: "./assets/look-suit-ivory.webp",
    category: "01 · FESTIVE",
    title: "Light embroidered suit",
    description: "A light-toned embroidered suit for a graceful festive look.",
  },
  {
    image: "./assets/look-lehenga-bridal.webp",
    category: "02 · WEDDING",
    title: "Bridal lehenga",
    description: "A traditional bridal silhouette with rich detailing for a special celebration.",
  },
  {
    image: "./assets/look-suit-rust.webp",
    category: "03 · CELEBRATION",
    title: "Rust occasion suit",
    description: "A warm rust-toned suit with detailed accents for an occasion or gathering.",
  },
  {
    image: "./assets/look-lehenga-pink.webp",
    category: "04 · WEDDING",
    title: "Pink embroidered lehenga",
    description: "A bright pink lehenga with all-over embroidery for a wedding or festive event.",
  },
];

const lookbookDialog = document.querySelector(".lookbook-dialog");
const dialogImage = document.querySelector(".lookbook-dialog__image");
const dialogCategory = document.querySelector(".lookbook-dialog__caption .eyebrow");
const dialogTitle = document.querySelector(".lookbook-dialog__caption h2");
const dialogDescription = document.querySelector(".lookbook-dialog__description");
let activeLook = 0;

function showLook(index) {
  activeLook = (index + looks.length) % looks.length;
  const look = looks[activeLook];
  dialogImage.src = look.image;
  dialogImage.alt = `${look.title} inspiration photograph`;
  dialogCategory.textContent = look.category;
  dialogTitle.textContent = look.title;
  dialogDescription.textContent = look.description;
}

document.querySelectorAll(".lookbook-card").forEach((card) => {
  card.addEventListener("click", () => {
    showLook(Number(card.dataset.look));
    lookbookDialog.showModal();
  });
});

document.querySelector(".lookbook-dialog__close").addEventListener("click", () => {
  lookbookDialog.close();
});

document.querySelector(".lookbook-dialog__arrow--prev").addEventListener("click", () => {
  showLook(activeLook - 1);
});

document.querySelector(".lookbook-dialog__arrow--next").addEventListener("click", () => {
  showLook(activeLook + 1);
});

lookbookDialog.addEventListener("click", (event) => {
  if (event.target === lookbookDialog) {
    lookbookDialog.close();
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

const revealElements = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach((element) => revealObserver.observe(element));
}
