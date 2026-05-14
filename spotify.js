// Toggle signup form
function showSignup() {
    let signup = document.getElementById("signupForm");
    signup.classList.toggle("d-none");
}

// Login validation
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (email === "admin" && password === "1234") {
        alert("Login Successful!");
    } else {
        alert("Invalid Credentials!");
    }
});

// Signup form
document.getElementById("signupForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Account Created Successfully!");
});