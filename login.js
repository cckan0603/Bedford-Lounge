const loginForm = document.querySelector(".login-form");
const loginError = document.getElementById("loginError");

if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailInput = document.getElementById("loginEmail");
    const passwordInput = document.getElementById("loginPassword");
    const email = (emailInput ? emailInput.value : "").trim().toLowerCase();
    const password = passwordInput ? passwordInput.value : "";

    let account = null;
    try {
      account = JSON.parse(localStorage.getItem("bflAccount") || "null");
    } catch (_error) {
      account = null;
    }

    if (
      account &&
      account.email === email &&
      account.password === password
    ) {
      const fullName = `${account.firstName || ""} ${account.lastName || ""}`
        .trim()
        .replace(/\s+/g, " ");
      try {
        if (fullName) {
          localStorage.setItem("bflUserFullName", fullName);
        }
      } catch (_error) {
        // Ignore storage failures and continue.
      }
      window.location.href = "Bedford Lounge Final.html";
      return;
    }

    if (loginError) {
      loginError.classList.remove("hidden");
    }
  });
}
