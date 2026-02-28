const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");
const searchBtn = document.getElementById("searchBtn");
const searchPanel = document.getElementById("searchPanel");
const homeMenuLink = document.querySelector("#sideMenu li:first-child a");

let menuOpen = false;

function renderHomeMenuLabel() {
  if (!homeMenuLink) return;
  homeMenuLink.innerHTML = '<i class="fa-solid fa-house"></i> Home';
}

renderHomeMenuLabel();

if (menuBtn && sideMenu) {
  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    sideMenu.style.left = menuOpen ? "-260px" : "0";
    menuOpen = !menuOpen;
  });
}

if (searchBtn && searchPanel) {
  searchBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    searchPanel.classList.toggle("hidden");
    searchBtn.setAttribute(
      "aria-expanded",
      String(!searchPanel.classList.contains("hidden"))
    );
  });
}

if (searchPanel) {
  searchPanel.addEventListener("click", (e) => {
    e.stopPropagation();
  });
}

document.addEventListener("click", (e) => {
  if (
    menuOpen &&
    sideMenu &&
    menuBtn &&
    !sideMenu.contains(e.target) &&
    !menuBtn.contains(e.target)
  ) {
    sideMenu.style.left = "-260px";
    menuOpen = false;
  }

  if (
    searchPanel &&
    searchBtn &&
    !searchPanel.contains(e.target) &&
    !searchBtn.contains(e.target)
  ) {
    searchPanel.classList.add("hidden");
    searchBtn.setAttribute("aria-expanded", "false");
  }
});
