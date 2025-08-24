// Log Out
document.getElementById("log-out").addEventListener("click", function () {
  window.location.href = "./index.html";
});

// Balance
const balance = document.getElementById("balance");

// Section Navigator
const addMoneySection = document.getElementById("add-money-section");
const cashoutSection = document.getElementById("cashout-section");
const sections = [addMoneySection, cashoutSection];

document.getElementById("add-money").addEventListener("click", function () {
  sections.forEach((section) => section.classList.add("hidden"));
  addMoneySection.classList.remove("hidden");
});

document.getElementById("cashout").addEventListener("click", function () {
  sections.forEach((section) => section.classList.add("hidden"));
  cashoutSection.classList.remove("hidden");
});

// Forms
const addMoneyForm = document.getElementById("add-money-form");

// Handle Add Money Form Submission
document
  .querySelector("#add-money-form #submit")
  .addEventListener("click", function (e) {
    e.preventDefault();

    const formData = validateAddMoneyForm();

    if (formData.isValid) {
      console.log(formData);
      // Update Balance
      balance.innerText =
        parseInt(balance.innerText) + parseInt(formData.amount);
      // Reset Form
      addMoneyForm.reset();
    } else {
      console.log("Form is not valid", formData);
    }
  });

// Handle Cashout Money Form Submission
document
  .querySelector("#cashout-money-form #submit")
  .addEventListener("click", function (e) {
    e.preventDefault();

    const formData = validateCashoutMoneyForm();

    if (formData.isValid) {
      console.log(formData);
      // Update Balance
      balance.innerText =
        parseInt(balance.innerText) - parseInt(formData.amount);
      // Reset Form
      cashoutForm.reset();
    } else {
      console.log("Form is not valid", formData);
    }
  });

function validateCashoutMoneyForm() {
  let formData = {
    isValid: true,
    agentNumber: "",
    amount: "",
    pin: "",
  };

  // Validate Agent Number
  const agentNumber = document.querySelector(
    "#cashout-money-form #agent-number input"
  ).value;
  if (agentNumber.length < 11) {
    formData.isValid = false;
    showError(
      document.querySelector("#cashout-money-form #agent-number #error"),
      document.querySelector("#cashout-money-form #agent-number #error span"),
      "Please enter a valid 11-digit agent number."
    );
  } else {
    hideError(
      document.querySelector("#cashout-money-form #agent-number #error")
    );
    formData.agentNumber = agentNumber;
  }

  // Validate Amount
  const amount = document.querySelector(
    "#cashout-money-form #amount input"
  ).value;
  if (amount.length === 0) {
    formData.isValid = false;
    showError(
      document.querySelector("#cashout-money-form #amount #error"),
      document.querySelector("#cashout-money-form #amount #error span"),
      "Please enter an amount."
    );
  } else {
    hideError(document.querySelector("#cashout-money-form #amount #error"));
    formData.amount = amount;
  }

  // Validate PIN
  const pin = document.querySelector("#cashout-money-form #pin input").value;
  if (pin.length !== 4) {
    formData.isValid = false;
    showError(
      document.querySelector("#cashout-money-form #pin #error"),
      document.querySelector("#cashout-money-form #pin #error span"),
      "Please enter a valid 4-digit PIN."
    );
  } else {
    hideError(document.querySelector("#cashout-money-form #pin #error"));
    formData.pin = pin;
  }

  return formData;
}

function validateAddMoneyForm() {
  let formData = {
    isValid: true,
    bank: "",
    accountNumber: "",
    amount: "",
    pin: "",
  };

  // Validate Bank
  const bank = document.querySelector("#add-money-form #bank select").value;
  if (bank.length === 0) {
    formData.isValid = false;
    showError(
      document.querySelector("#add-money-form #bank #error"),
      document.querySelector("#add-money-form #bank #error span"),
      "Please select a bank."
    );
  } else {
    hideError(document.querySelector("#add-money-form #bank #error"));
    formData.bank = bank;
  }

  // Validate Account Number
  const accountNumber = document.querySelector(
    "#add-money-form #account-number input"
  ).value;
  if (accountNumber.length < 11) {
    formData.isValid = false;
    showError(
      document.querySelector("#add-money-form #account-number #error"),
      document.querySelector("#add-money-form #account-number #error span"),
      "Please enter a valid 11-digit account number."
    );
  } else {
    hideError(document.querySelector("#add-money-form #account-number #error"));
    formData.accountNumber = accountNumber;
  }

  // Validate Amount
  const amount = document.querySelector("#add-money-form #amount input").value;
  if (amount.length === 0) {
    formData.isValid = false;
    showError(
      document.querySelector("#add-money-form #amount #error"),
      document.querySelector("#add-money-form #amount #error span"),
      "Please enter an amount."
    );
  } else {
    hideError(document.querySelector("#add-money-form #amount #error"));
    formData.amount = amount;
  }

  // Validate PIN
  const pin = document.querySelector("#add-money-form #pin input").value;
  if (pin.length !== 4) {
    formData.isValid = false;
    showError(
      document.querySelector("#add-money-form #pin #error"),
      document.querySelector("#add-money-form #pin #error span"),
      "Please enter a valid 4-digit PIN."
    );
  } else {
    hideError(document.querySelector("#add-money-form #pin #error"));
    formData.pin = pin;
  }

  return formData;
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
