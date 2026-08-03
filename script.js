// Interactive Registration Form
// JavaScript validation


// =====================================
// 1. Select the HTML elements
// =====================================
const form = document.getElementById('registrationForm');
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const passwordHint = document.getElementById("passwordHint");

const usernameError = document.getElementById("usernameError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmPasswordError = document.getElementById("confirmPasswordError");

const successMessage = document.getElementById("successMessage");

// =====================================
// 2. Load saved username
// =====================================

const savedUsername = localStorage.getItem("savedUsername");
if (savedUsername) {
  username.value = savedUsername;
}

// =====================================
// 3. Real- time validation
// ======================================

username.addEventListener("input", validateUsername);

email.addEventListener("input", validateEmail);

password.addEventListener("input", validatePassword);

confirmPassword.addEventListener("input", validateConfirmPassword);

// =====================================
// 4. Username validation
// =====================================

function validateUsername() {
  const usernameValue = username.value.trim();
 if (usernameValue === "") {

    showError(
      username,
      usernameError,
      "Username is required."
    );

  } else if (username.validity.tooShort) {

    showError(
      username,
      usernameError,
      "Username must be at least 3 characters."
    );

  } else {

    showSuccess(
      username,
      usernameError
    );

  }
}

// =====================================
// 5. Email validation
// =====================================

function validateEmail() {

  const emailValue = email.value.trim();
  if (emailValue === "") {

    showError(
      email,
      emailError,
      "Email is required."
    );

    } else if (email.validity.typeMismatch) {

    showError(
      email,
      emailError,
      "Please enter a valid email address."
    );

    } else {
         showSuccess(
      email,
      emailError
    );

  }
}

// =====================================
// 6. Password validation
// =====================================

function validatePassword() {

  const value = password.value;

  if (value === "") {

    showError(
      password,
      passwordError,
      "Password is required."
    );

  } else if (password.validity.tooShort) {

    showError(
      password,
      passwordError,
      "Password must be at least 8 characters."
    );

  } else if (password.validity.patternMismatch) {

    showError(
      password,
      passwordError,
      "Password needs an uppercase letter, lowercase letter, and number."
    );

  } else {

    showSuccess(
      password,
      passwordError
    );

  }

  // Check the confirm password again
  // in case the password was changed.
  if (confirmPassword.value !== "") {
    validateConfirmPassword();
  }
}

// =====================================
// 7. Confirm password validation
// =====================================

function validateConfirmPassword() {

  const passwordValue = password.value;
  const confirmValue = confirmPassword.value;


  if (confirmValue === "") {

    confirmPassword.setCustomValidity(
      "Please confirm your password."
    );

    showError(
      confirmPassword,
      confirmPasswordError,
      "Please confirm your password."
    );

    } else if (confirmValue !== passwordValue) {

    confirmPassword.setCustomValidity(
      "Passwords do not match."
    );
    
    showError(
      confirmPassword,
      confirmPasswordError,
      "Passwords do not match."
    );
     } else {

    // Empty string means the field is valid.
    confirmPassword.setCustomValidity("");

    showSuccess(
      confirmPassword,
      confirmPasswordError
    );

  }
}

// =====================================
// 8. Show an error message
// =====================================

function showError(input, errorElement, message) {

  input.classList.add("invalid");

  input.classList.remove("valid");

  errorElement.textContent = message;
}


// =====================================
// 9. Show that the field is valid
// =====================================

function showSuccess(input, errorElement) {

  input.classList.remove("invalid");

  input.classList.add("valid");

  errorElement.textContent = "";
}

// =====================================
// 10. Handle form submission
// =====================================

form.addEventListener("submit", function(event) {

  // Stop the browser from refreshing the page.
  event.preventDefault();

   // Run validation one final time.
  validateUsername();

  validateEmail();

  validatePassword();

  validateConfirmPassword();


  // Check if everything is valid.
  if (form.checkValidity()) {

    // Save the username.
    localStorage.setItem(
      "savedUsername",
      username.value.trim()
    );


    // Display success message.
    successMessage.textContent =
      "Registration successful!";


    // Reset the form.
    form.reset();


    // Put the saved username back after reset.
    username.value =
      localStorage.getItem("savedUsername");


  } else {

    // Find the first invalid field.
    const firstInvalid =
      form.querySelector(":invalid");


    // Put the cursor in that field.
    if (firstInvalid) {
      firstInvalid.focus();
    }

  }

});

password.addEventListener("focus", function () {
    passwordHint.style.display = "block";
});

password.addEventListener("blur", function () {
    passwordHint.style.display = "none";
});
