function toggleMenu() {
  const background = document.querySelector(".menu-background");
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");

  background.classList.toggle("open");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}