const signUpForm = document.querySelector(".signup-form");
const signupAlert = document.getElementById("signupAlert");

if (signUpForm) {
  signUpForm.addEventListener("submit", (e) => {
    let existingAccount = null;
    try {
      existingAccount = JSON.parse(localStorage.getItem("bflAccount") || "null");
    } catch (_error) {
      existingAccount = null;
    }

    if (existingAccount) {
      e.preventDefault();
      window.alert("You already have an account");
      if (signupAlert) signupAlert.classList.remove("hidden");
      return;
    }

    const firstNameInput = document.getElementById("signupFirstName");
    const lastNameInput = document.getElementById("signupLastName");
    const phoneInput = document.getElementById("signupPhone");
    const emailInput = document.getElementById("signupEmail");
    const passwordInput = document.getElementById("signupPassword");
    const firstName = firstNameInput ? firstNameInput.value : "";
    const lastName = lastNameInput ? lastNameInput.value : "";
    const phone = phoneInput ? phoneInput.value : "";
    const email = emailInput ? emailInput.value : "";
    const password = passwordInput ? passwordInput.value : "";
    const fullName = `${firstName} ${lastName}`.trim().replace(/\s+/g, " ");

    if (signupAlert) signupAlert.classList.add("hidden");

    if (!fullName) return;

    try {
      localStorage.setItem(
        "bflAccount",
        JSON.stringify({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          phone: phone.trim(),
          email: email.trim().toLowerCase(),
          password,
        })
      );
      localStorage.setItem("bflUserFullName", fullName);
    } catch (_error) {
      // Ignore storage failures and continue without persistence.
    }
  });
}
