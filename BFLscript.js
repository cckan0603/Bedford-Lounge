// JavaScript Document

// ===== ELEMENT SELECTORS =====
const menuBtn = document.getElementById("menuBtn");
const sideMenu = document.getElementById("sideMenu");

const eventsBtn = document.getElementById("eventsBtn");
const eventsPage = document.getElementById("eventsPage");
const backBtn = document.getElementById("backBtn");

const shopBtn = document.getElementById("shopBtn");
const shopContent = document.getElementById("shopContent");
const shopBackBtn = document.getElementById("shopBackBtn");
const promosBtn = document.getElementById("promosBtn");
const promosPage = document.getElementById("promosPage");
const promosBackBtn = document.getElementById("promosBackBtn");
const homeBtn = document.getElementById("homeBtn");
const barLocationBtn = document.getElementById("barLocationBtn");
const menuContactBtn = document.getElementById("menuContactBtn");
const signUpBtn = document.getElementById("signUpBtn");
const logInBtn = document.getElementById("logInBtn");

const searchBtn = document.getElementById("searchBtn");
const searchPanel = document.getElementById("searchPanel");
const searchInput = document.getElementById("searchInput");
const searchGo = document.getElementById("searchGo");
const searchClear = document.getElementById("searchClear");
const locationPage = document.getElementById("locationPage");
const locationBackBtn = document.getElementById("locationBackBtn");
const menuContactPage = document.getElementById("menuContactPage");
const menuSignUpPage = document.getElementById("menuSignUpPage");
const menuContactBackBtn = document.getElementById("menuContactBackBtn");
const menuSignUpBackBtn = document.getElementById("menuSignUpBackBtn");
const authButtons = document.getElementById("authButtons");
const userNameDisplay = document.getElementById("userNameDisplay");
const inlineSignUpForm = document.querySelector(".inline-signup-form");
const logOutBtn = document.getElementById("logOutBtn");
const menuSignUpAlert = document.getElementById("menuSignUpAlert");

function getStoredFullName() {
  try {
    return (localStorage.getItem("bflUserFullName") || "").trim();
  } catch (_error) {
    return "";
  }
}

function getStoredAccount() {
  try {
    return JSON.parse(localStorage.getItem("bflAccount") || "null");
  } catch (_error) {
    return null;
  }
}

function setStoredFullName(firstName, lastName) {
  const fullName = `${firstName} ${lastName}`.trim().replace(/\s+/g, " ");
  if (!fullName) return;
  try {
    localStorage.setItem("bflUserFullName", fullName);
  } catch (_error) {
    // Ignore storage failures and continue without persistence.
  }
}

function setStoredAccount(firstName, lastName, phone, email, password) {
  const account = {
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    phone: phone.trim(),
    email: email.trim().toLowerCase(),
    password,
  };
  try {
    localStorage.setItem("bflAccount", JSON.stringify(account));
  } catch (_error) {
    // Ignore storage failures and continue without persistence.
  }
}

function clearStoredFullName() {
  try {
    localStorage.removeItem("bflUserFullName");
  } catch (_error) {
    // Ignore storage failures and continue without persistence.
  }
}

function renderAuthState() {
  const fullName = getStoredFullName();
  if (fullName && authButtons && userNameDisplay) {
    authButtons.classList.add("hidden");
    userNameDisplay.textContent = fullName;
    userNameDisplay.classList.remove("hidden");
    if (logOutBtn) logOutBtn.classList.remove("hidden");
    return;
  }

  if (authButtons) authButtons.classList.remove("hidden");
  if (userNameDisplay) userNameDisplay.classList.add("hidden");
  if (logOutBtn) logOutBtn.classList.add("hidden");
}

if (inlineSignUpForm) {
  inlineSignUpForm.addEventListener("submit", (e) => {
    if (getStoredAccount()) {
      e.preventDefault();
      window.alert("You already have an account");
      if (menuSignUpAlert) {
        menuSignUpAlert.classList.remove("hidden");
      }
      return;
    }

    const firstNameInput = document.getElementById("inlineSignUpFirstName");
    const lastNameInput = document.getElementById("inlineSignUpLastName");
    const phoneInput = document.getElementById("inlineSignUpPhone");
    const emailInput = document.getElementById("inlineSignUpEmail");
    const passwordInput = document.getElementById("inlineSignUpPassword");
    const firstName = firstNameInput ? firstNameInput.value : "";
    const lastName = lastNameInput ? lastNameInput.value : "";
    const phone = phoneInput ? phoneInput.value : "";
    const email = emailInput ? emailInput.value : "";
    const password = passwordInput ? passwordInput.value : "";

    if (menuSignUpAlert) {
      menuSignUpAlert.classList.add("hidden");
    }
    setStoredAccount(firstName, lastName, phone, email, password);
    setStoredFullName(firstName, lastName);
  });
}

if (logOutBtn) {
  logOutBtn.addEventListener("click", () => {
    clearStoredFullName();
    renderAuthState();
  });
}

renderAuthState();

const mainSections = document.querySelectorAll(".hero, footer");
const products = shopContent
  ? Array.from(shopContent.querySelectorAll(".product"))
  : [];

let menuOpen = false;
let noResultsMessage = null;

if (shopContent) {
  noResultsMessage = document.createElement("p");
  noResultsMessage.className = "search-empty hidden";
  shopContent.appendChild(noResultsMessage);
}

// ===== GLOBAL FUNCTIONS =====
function closeSideMenu() {
  if (!sideMenu) return;
  sideMenu.style.left = "-260px";
  menuOpen = false;
}

function closeSearchPanel() {
  if (!searchPanel || !searchBtn) return;
  searchPanel.classList.add("hidden");
  searchBtn.setAttribute("aria-label", "Open search");
  searchBtn.setAttribute("aria-expanded", "false");
}

function showAllProducts() {
  products.forEach((product) => {
    product.style.display = "block";
  });
  if (noResultsMessage) {
    noResultsMessage.classList.add("hidden");
  }
}

function filterProducts(query) {
  const cleanedQuery = query.trim().toLowerCase();
  let matches = 0;

  if (!cleanedQuery) {
    showAllProducts();
    return;
  }

  products.forEach((product) => {
    const name = product.querySelector("h2")?.textContent.toLowerCase() || "";
    const description =
      product.querySelector("p")?.textContent.toLowerCase() || "";
    const match =
      name.includes(cleanedQuery) || description.includes(cleanedQuery);

    product.style.display = match ? "block" : "none";
    if (match) matches += 1;
  });

  if (noResultsMessage) {
    if (matches === 0) {
      noResultsMessage.textContent = `No mocktails found for "${query.trim()}".`;
      noResultsMessage.classList.remove("hidden");
    } else {
      noResultsMessage.classList.add("hidden");
    }
  }
}

function hideAllPages() {
  mainSections.forEach((section) => {
    section.style.display = "none";
  });

  if (eventsPage) eventsPage.style.display = "none";
  if (shopContent) shopContent.classList.add("hidden");
  if (promosPage) promosPage.style.display = "none";
  if (locationPage) locationPage.style.display = "none";
  if (menuContactPage) menuContactPage.style.display = "none";
  if (menuSignUpPage) menuSignUpPage.style.display = "none";
}

function showHomePage() {
  mainSections.forEach((section) => {
    section.style.display = "block";
  });

  if (eventsPage) eventsPage.style.display = "none";
  if (shopContent) shopContent.classList.add("hidden");
  if (promosPage) promosPage.style.display = "none";
  if (locationPage) locationPage.style.display = "none";
  if (menuContactPage) menuContactPage.style.display = "none";
  if (menuSignUpPage) menuSignUpPage.style.display = "none";

  showAllProducts();
  if (searchInput) searchInput.value = "";
}

function showShopPage() {
  hideAllPages();
  if (shopContent) shopContent.classList.remove("hidden");
}

function runSearch() {
  if (!searchInput) return;
  showShopPage();
  filterProducts(searchInput.value);
  closeSearchPanel();
}

// ===== MENU TOGGLE =====
if (menuBtn && sideMenu) {
  menuBtn.onclick = (e) => {
    e.stopPropagation();
    closeSearchPanel();

    sideMenu.style.left = menuOpen ? "-260px" : "0";
    menuOpen = !menuOpen;
  };
}

// ===== SEARCH =====
if (searchBtn && searchPanel) {
  searchBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    closeSideMenu();
    searchPanel.classList.toggle("hidden");
    searchBtn.setAttribute(
      "aria-expanded",
      String(!searchPanel.classList.contains("hidden"))
    );
    if (!searchPanel.classList.contains("hidden") && searchInput) {
      searchInput.focus();
    }
  });
}

if (searchPanel) {
  searchPanel.addEventListener("click", (e) => {
    e.stopPropagation();
  });
}

if (searchGo) {
  searchGo.addEventListener("click", runSearch);
}

if (searchInput) {
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runSearch();
    }
  });
}

if (searchClear) {
  searchClear.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";
    showAllProducts();
  });
}

// ===== SHOP =====
if (shopBtn && shopContent && sideMenu) {
  shopBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    showShopPage();
    showAllProducts();
    if (searchInput) searchInput.value = "";
    closeSideMenu();
  });
}

// ===== PROMOS =====
if (promosBtn && promosPage && sideMenu) {
  promosBtn.onclick = () => {
    hideAllPages();
    promosPage.style.display = "block";
    closeSearchPanel();
    closeSideMenu();
  };
}

// ===== HOME =====
if (homeBtn && sideMenu) {
  homeBtn.onclick = () => {
    showHomePage();
    closeSideMenu();
  };
}

// ===== EVENTS =====
if (eventsBtn && eventsPage && sideMenu) {
  eventsBtn.onclick = () => {
    hideAllPages();
    eventsPage.style.display = "block";
    closeSearchPanel();
    closeSideMenu();
  };
}

// ===== BAR LOCATION =====
if (barLocationBtn && locationPage && sideMenu) {
  barLocationBtn.onclick = () => {
    hideAllPages();
    locationPage.style.display = "block";
    closeSearchPanel();
    closeSideMenu();
  };
}

// ===== CONTACT =====
if (menuContactBtn) {
  menuContactBtn.onclick = () => {
    hideAllPages();
    if (menuContactPage) menuContactPage.style.display = "block";
    closeSearchPanel();
    closeSideMenu();
  };
}

// ===== SIGN UP =====
if (signUpBtn) {
  signUpBtn.onclick = () => {
    hideAllPages();
    if (menuSignUpPage) menuSignUpPage.style.display = "block";
    closeSearchPanel();
    closeSideMenu();
  };
}

if (logInBtn) {
  logInBtn.onclick = () => {
    window.location.href = "login.html";
  };
}

// ===== BACK TO HOME =====
if (backBtn) {
  backBtn.onclick = () => {
    showHomePage();
  };
}

if (locationBackBtn) {
  locationBackBtn.onclick = () => {
    showHomePage();
  };
}

if (shopBackBtn) {
  shopBackBtn.onclick = () => {
    showHomePage();
  };
}

if (promosBackBtn) {
  promosBackBtn.onclick = () => {
    showHomePage();
  };
}

if (menuContactBackBtn) {
  menuContactBackBtn.onclick = () => {
    showHomePage();
  };
}

if (menuSignUpBackBtn) {
  menuSignUpBackBtn.onclick = () => {
    showHomePage();
  };
}

// ===== CLICK OUTSIDE =====
document.addEventListener("click", (e) => {
  if (
    menuOpen &&
    sideMenu &&
    menuBtn &&
    !sideMenu.contains(e.target) &&
    !menuBtn.contains(e.target)
  ) {
    closeSideMenu();
  }

  if (
    searchPanel &&
    searchBtn &&
    !searchPanel.contains(e.target) &&
    !searchBtn.contains(e.target)
  ) {
    closeSearchPanel();
  }
});
