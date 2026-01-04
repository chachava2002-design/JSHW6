const burgerBtn = document.getElementById("burger-toggle");
const navMenu = document.getElementById("nav-menu");
const scrollBtn = document.getElementById("scrollToTopBtn");
const navLinks = document.querySelectorAll(".nav-links a");

burgerBtn.addEventListener("click", function () {
  this.classList.toggle("is-active");

  navMenu.classList.toggle("is-open");

  document.body.style.overflow = navMenu.classList.contains("is-open")
    ? "hidden"
    : "auto";
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    burgerBtn.classList.remove("is-active");
    navMenu.classList.remove("is-open");
    document.body.style.overflow = "auto";
  });
});

window.onscroll = function () {
  scrollFunction();
};

function scrollFunction() {
  if (
    document.body.scrollTop > 300 ||
    document.documentElement.scrollTop > 300
  ) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
}

scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
