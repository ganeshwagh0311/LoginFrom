
document.getElementById('signupForm').addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();
    const form = event.target;
    if (form.checkValidity()) {
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirm-password').value;
        // if (password !== confirmPassword) {
        //     alert('Passwords do not match.');
        // } else {
        //     alert('Form submitted successfully!');
        // }
    }
    //  else {
    //     form.classList.add('was-validated');
    // }
});
document.getElementById('togglePassword').addEventListener('click', function () {
    const passwordField = document.getElementById('password');
    const icon = this;

    if (passwordField.type === 'password') {
        passwordField.type = 'text';
        icon.classList.remove('bi-eye-slash');
        icon.classList.add('bi-eye');
    } else {
        passwordField.type = 'password';
        icon.classList.remove('bi-eye');
        icon.classList.add('bi-eye-slash');
    }
});
document.getElementById('toggleConfirmPassword').addEventListener('click', function () {
    const confirmPasswordField = document.getElementById('confirm-password');
    const icon = this;

    if (confirmPasswordField.type === 'password') {
        confirmPasswordField.type = 'text';
        icon.classList.remove('bi-eye-slash');
        icon.classList.add('bi-eye');
    } else {
        confirmPasswordField.type = 'password';
        icon.classList.remove('bi-eye');
        icon.classList.add('bi-eye-slash');
    }
});
//username
document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault(); 
    const username = document.getElementById("username").value;

    //  username 
    const usernameRegex = /^[a-zA-Z ]+$/; // Allows letters and spaces
    if (!usernameRegex.test(username)) {
      document.getElementById("username").classList.add("is-invalid");
      console.error("Invalid username: Only letters and spaces are allowed.");
    } else {
      document.getElementById("username").classList.remove("is-invalid");
      console.log("Username:", username);
    }
  });
  //email
  document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent default form submission
    const email = document.getElementById("email").value;
    //  email 
    if (!email) {
      document.getElementById("email").classList.add("is-invalid");
      console.error("Invalid email: Please enter a valid email address.");
    } else {
      document.getElementById("email").classList.remove("is-invalid");
      console.log("Email:", email);
    }
  });
  // password
  document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault(); 
    const password = document.getElementById("password").value;
    //password
    const passwordRegex = /^(?=.*[!@#$%^&*(),.?":{}|<>])[a-zA-Z\d!@#$%^&*(),.?":{}|<>]{8,}$/;
    if (!passwordRegex.test(password)) {
      document.getElementById("password").classList.add("is-invalid");
      console.error("Invalid password: Must be at least 8 characters and include one special character.");
    } else {
      document.getElementById("password").classList.remove("is-invalid");
      console.log("Password:", password);
    }
  });
  //password 
  document.getElementById("togglePassword").addEventListener("click", function () {
    const passwordField = document.getElementById("password");
    const type = passwordField.type === "password" ? "text" : "password";
    passwordField.type = type;
    this.classList.toggle("bi-eye");
    this.classList.toggle("bi-eye-slash");
  });
  //c=password
  document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent form submission
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    // Password  At least 8 characters and 1 special character
    const passwordRegex = /^(?=.*[!@#$%^&*(),.?":{}|<>])[a-zA-Z\d!@#$%^&*(),.?":{}|<>]{8,}$/;
    //  confirm password
    if (!passwordRegex.test(confirmPassword)) {
      document.getElementById("confirm-password").classList.add("is-invalid");
      console.error("Invalid confirm password: Must be at least 8 characters and include one special character.");
    } else if (password !== confirmPassword) {
      document.getElementById("confirm-password").classList.add("is-invalid");
      console.error("Passwords do not match.");
    } else {
      document.getElementById("confirm-password").classList.remove("is-invalid");
      console.log("Confirm Password:", confirmPassword);
    }
  });
  //  confirm password visibility
  document.getElementById("toggleConfirmPassword").addEventListener("click", function () {
    const confirmPasswordField = document.getElementById("confirm-password");
    const type = confirmPasswordField.type === "password" ? "text" : "password";
    confirmPasswordField.type = type;
    this.classList.toggle("bi-eye");
    this.classList.toggle("bi-eye-slash");
  });

  //
  function validateUsername() {
    const usernameInput = document.getElementById('username');
    const usernameError = document.getElementById('usernameError');
    
    // Regular expression for letters and spaces only
    const regex = /^[a-zA-Z\s]*$/;
    
    if (!regex.test(usernameInput.value)) {
        usernameError.style.display = 'block';
    } else {
        usernameError.style.display = 'none';
    }
}

//
function validatePassword() {
    const passwordInput = document.getElementById('password');
    const passwordError = document.getElementById('passwordError');
    
    // Regular expression for password validation
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    
    if (!regex.test(passwordInput.value)) {
        passwordError.style.display = 'block';
    } else {
        passwordError.style.display = 'none';
    }
}

function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const togglePasswordIcon = document.getElementById('togglePassword');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        togglePasswordIcon.classList.remove('bi-eye-slash');
        togglePasswordIcon.classList.add('bi-eye');
    } else {
        passwordInput.type = 'password';
        togglePasswordIcon.classList.remove('bi-eye');
        togglePasswordIcon.classList.add('bi-eye-slash');
    }
}

//
function validateEmail() {
    const emailInput = document.getElementById('email');
    const emailError = document.getElementById('emailError');
    
    // Regular expression for validating email format
    const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    
    if (!regex.test(emailInput.value)) {
        emailError.style.display = 'block';
    } else {
        emailError.style.display = 'none';
    }
}

function validateConfirmPassword() {
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    const confirmPasswordError = document.getElementById("confirmPasswordError");

    // Check if the passwords match
    if (confirmPassword !== password) {
        confirmPasswordError.style.display = "block";
    } else {
        confirmPasswordError.style.display = "none";
    }
}

function toggleConfirmPasswordVisibility() {
    const confirmPasswordInput = document.getElementById("confirm-password");
    const toggleIcon = document.getElementById("toggleConfirmPassword");

    if (confirmPasswordInput.type === "password") {
        confirmPasswordInput.type = "text";
        toggleIcon.classList.remove("bi-eye-slash");
        toggleIcon.classList.add("bi-eye");
    } else {
        confirmPasswordInput.type = "password";
        toggleIcon.classList.remove("bi-eye");
        toggleIcon.classList.add("bi-eye-slash");
    }
}
document.getElementById("signupForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent form submission
    
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirm-password").value.trim();

    // Check if any field is empty
    if (!username || !email || !password || !confirmPassword) {
        Swal.fire({
            icon: "error",
            title: "Incomplete Form",
            text: "Please fill out all required fields before sign up.",
        });
        return;
    }

    // If form is valid (you can add further validations here)
    Swal.fire({
        icon: "success",
        title: "Success",
        text: "Form submitted successfully!",
    });
});