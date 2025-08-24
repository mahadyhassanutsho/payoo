// Login
document.getElementById("login-btn").addEventListener("click", function (e) {
  e.preventDefault(); // Prevent form submission

  const loginNumber = document.querySelector("#login-number input").value;
  const pin = document.querySelector("#login-pin input").value;

  const formData = validateForm(loginNumber, pin);
  if (formData.isValid) {
    //  Make a redirect
    window.location.href = "./app.html";
  }
});

function validateForm(loginNumber, pin) {
  let formData = {
    isValid: true,
    loginNumber: loginNumber,
    pin: pin,
  };

  // Validate mobile number
  const loginNumberLabel = document.querySelector("#login-number .label");
  const loginNumberLabelSpan = loginNumberLabel.querySelector("span");
  if (!loginNumber || loginNumber.length < 11) {
    showError(
      loginNumberLabel,
      loginNumberLabelSpan,
      "Mobile number must be 11 digits!"
    );
  } else {
    hideError(loginNumberLabel);
  }

  // Validate pin
  const pinLabel = document.querySelector("#login-pin .label");
  const pinLabelSpan = pinLabel.querySelector("span");
  if (!pin || pin.length !== 4) {
    showError(pinLabel, pinLabelSpan, "Pin must be 4 digits!");
    formData.isValid = false;
  } else {
    hideError(pinLabel);
  }

  return formData.isValid
    ? { isValid: true, loginNumber: parseInt(loginNumber), pin: parseInt(pin) }
    : formData;
}

function showError(label, span, message) {
  label.classList.remove("opacity-0", "max-h-0");
  label.classList.add("opacity-100", "max-h-20");
  span.innerText = message;
}

function hideError(label) {
  label.classList.remove("opacity-100", "max-h-20");
  label.classList.add("opacity-0", "max-h-0");
  label.innerText = "";
}
