function signup() {
    const username = document.getElementById("signup-username").value;
    const password = document.getElementById("signup-password").value;

    if (username === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    if (localStorage.getItem(username)) {
        alert("User already exists!");
        return;
    }

    localStorage.setItem(username, password);
    alert("Sign-Up successful! You can now log in.");
}

function login() {
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;

    const storedPassword = localStorage.getItem(username);

    if (!storedPassword) {
        alert("User not found!");
        return;
    }

    if (storedPassword === password) {
        alert("Login Successful!");
        window.location.href = "index.html"; // your main page
    } else {
        alert("Wrong password!");
    }
}
