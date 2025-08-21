document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registration-form");
  const formSteps = document.querySelectorAll(".form-step");
  const steps = document.querySelectorAll(".step");
  const progress = document.getElementById("progress");
  let currentStep = 0;

  // password confirm enable/disable
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirm-password");
  confirmPassword.disabled = true;
  password.addEventListener("input", () => {
    if (password.value.length >= 8) {
      confirmPassword.disabled = false;
    } else {
      confirmPassword.value = "";
      confirmPassword.disabled = true;
    }
  });

  function updateProgress() {
    progress.style.width = `${(currentStep / (steps.length - 1)) * 100}%`;
    steps.forEach((step, idx) => {
      if (idx < currentStep) {
        step.classList.add("completed"); step.classList.remove("active");
      } else if (idx === currentStep) {
        step.classList.add("active"); step.classList.remove("completed");
      } else { step.classList.remove("active", "completed"); }
    });
  }

  function showStep(stepIndex) {
    formSteps.forEach((step, idx) => {
      step.classList.toggle("active", idx === stepIndex);
    });
    currentStep = stepIndex;
    updateProgress();
  }

  document.querySelectorAll(".next").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (validateStep(currentStep)) showStep(currentStep + 1);
    });
  });

  document.querySelectorAll(".prev").forEach((btn) => {
    btn.addEventListener("click", () => showStep(currentStep - 1));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      alert("Admission application submitted successfully!");
      form.reset();
      confirmPassword.disabled = true;
      showStep(0);
    }
  });

  function validateStep(stepIndex) {
    let isValid = true;
    // Step 1: Email + Password
    if (stepIndex === 0) {
      const email = document.getElementById("email");
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email.value.trim())) {
        showError(email.parentElement, "Enter a valid email");
        isValid = false;
      } else showSuccess(email.parentElement);

      if (password.value.length < 8) {
        showError(password.parentElement, "Password min 8 chars");
        isValid = false;
      } else showSuccess(password.parentElement);

      if (confirmPassword.value !== password.value || confirmPassword.disabled) {
        showError(confirmPassword.parentElement, "Passwords do not match");
        isValid = false;
      } else showSuccess(confirmPassword.parentElement);
    }

    // Step 2: Personal
    if (stepIndex === 1) {
      const fullname = document.getElementById("fullname");
      const nameRegex = /^[A-Za-z\s]+$/;
      if (!fullname.value.trim()) {
        showError(fullname.parentElement, "Enter full name");
        isValid = false;
      } else if (!nameRegex.test(fullname.value.trim())) {
        showError(fullname.parentElement, "Only letters allowed");
        isValid = false;
      } else showSuccess(fullname.parentElement);

      const phone = document.getElementById("phone");
      const phoneRegex = /^[0-9]{10,15}$/;
      if (!phoneRegex.test(phone.value.trim())) {
        showError(phone.parentElement, "Enter valid phone");
        isValid = false;
      } else showSuccess(phone.parentElement);

      const dob = document.getElementById("dob");
      if (!dob.value) {
        showError(dob.parentElement, "Select DOB");
        isValid = false;
      } else showSuccess(dob.parentElement);

      const gender = document.querySelector('input[name="gender"]:checked');
      const genderGroup = document.querySelector('input[name="gender"]').closest(".form-group");
      if (!gender) {
        showError(genderGroup, "Select gender");
        isValid = false;
      } else showSuccess(genderGroup);

      const address = document.getElementById("address");
      if (!address.value.trim()) {
        showError(address.parentElement, "Enter address");
        isValid = false;
      } else showSuccess(address.parentElement);
    }

    // Step 3: Education
    if (stepIndex === 2) {
      const college = document.getElementById("college-name");
      if (!college.value.trim()) {
        showError(college.parentElement, "Enter college name");
        isValid = false;
      } else showSuccess(college.parentElement);

      const field = document.getElementById("field-of-interest");
      if (!field.value) {
        showError(field.parentElement, "Select field");
        isValid = false;
      } else showSuccess(field.parentElement);

      const cgpa = document.getElementById("cgpa");
      if (!cgpa.value || cgpa.value < 0 || cgpa.value > 100) {
        showError(cgpa.parentElement, "Enter valid CGPA (0-100)");
        isValid = false;
      } else showSuccess(cgpa.parentElement);
    }

    // Step 4: Faculty
    if (stepIndex === 3) {
      ["faculty","department","program","semester"].forEach(id => {
        const el = document.getElementById(id);
        if (!el.value) {
          showError(el.parentElement, `Select ${id}`);
          isValid = false;
        } else showSuccess(el.parentElement);
      });
    }

    return isValid;
  }

  function showError(formGroup, message) {
    formGroup.classList.add("error");
    formGroup.classList.remove("success");
    formGroup.querySelector(".error").textContent = message;
  }
  function showSuccess(formGroup) {
    formGroup.classList.remove("error");
    formGroup.classList.add("success");
    formGroup.querySelector(".error").textContent = "";
  }

  updateProgress();
});