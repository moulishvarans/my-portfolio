const loader = document.querySelector(".loader");
const loaderCount = document.querySelector(".loader__count");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");
const cursor = document.querySelector(".cursor");

let count = 0;
const countInterval = window.setInterval(() => {
  count += Math.ceil(Math.random() * 9);
  if (count >= 100) {
    count = 100;
    window.clearInterval(countInterval);
  }
  loaderCount.textContent = String(count).padStart(2, "0");
}, 45);

window.addEventListener("load", () => {
  window.setTimeout(() => {
    loader.classList.add("is-hidden");
  }, 700);
});

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.classList.toggle("is-active");
  nav.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.classList.remove("is-active");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((element) => {
  revealObserver.observe(element);
});

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("mousemove", (event) => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll("a, button").forEach((element) => {
    element.addEventListener("mouseenter", () => cursor.classList.add("is-hovering"));
    element.addEventListener("mouseleave", () => cursor.classList.remove("is-hovering"));
  });
}
