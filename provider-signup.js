const providerForm = document.querySelector(".provider-signup-form");
const providerAlert = document.getElementById("providerSignupAlert");

if (providerForm) {
  providerForm.addEventListener("submit", (e) => {
    let existingAccount = null;
    try {
      existingAccount = JSON.parse(localStorage.getItem("bflAccount") || "null");
    } catch (_error) {
      existingAccount = null;
    }

    if (existingAccount) {
      e.preventDefault();
      window.alert("You already have an account");
      if (providerAlert) providerAlert.classList.remove("hidden");
      return;
    }

    const provider = providerForm.getAttribute("data-provider") || "social";
    const fullNameInput = providerForm.querySelector('input[name="full_name"]');
    const emailInput = providerForm.querySelector('input[name="email"]');
    const passwordInput = providerForm.querySelector('input[name="password"]');

    const fullName = (fullNameInput ? fullNameInput.value : "")
      .trim()
      .replace(/\s+/g, " ");
    const email = (emailInput ? emailInput.value : "").trim().toLowerCase();
    const password = passwordInput ? passwordInput.value : "";

    const parts = fullName.split(" ");
    const firstName = parts[0] || "";
    const lastName = parts.slice(1).join(" ");

    try {
      localStorage.setItem(
        "bflAccount",
        JSON.stringify({
          firstName,
          lastName,
          phone: "",
          email,
          password,
          provider,
        })
      );
      if (fullName) {
        localStorage.setItem("bflUserFullName", fullName);
      }
    } catch (_error) {
      // Ignore storage failures and continue.
    }
  });
}
