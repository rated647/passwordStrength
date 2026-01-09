let pass = document.getElementById("passwordInput");
let strengthDisplay = document.getElementById("passwordStrength");
let strengthValue = document.getElementById("strengthValue");

pass.addEventListener("input", function () {
  if (pass.value.length > 0) {
    passwordStrength.style.display = "block";
  } else {
    passwordStrength.style.display = "none";
  }

  if (pass.value.length < 4) {
    strengthValue.textContent = "Weak";
    strengthValue.style.color = "red";
    pass.style.borderColor = "red";
  } else if (pass.value.length >= 4 && pass.value.length < 8) {
    strengthValue.textContent = "Medium";
    strengthValue.style.color = "orange";
    pass.style.borderColor = "orange";
  } else if (pass.value.length >= 8) {
    strengthValue.textContent = "Strong";
    strengthValue.style.color = "green";
    pass.style.borderColor = "green";
  }
});
