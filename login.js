// Login form handling
document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const message = document.getElementById("message");

    if (username === "gentle lion" && password === "1234") {
        message.style.color = "green";
        message.textContent = "Login successful!";
        window.location.href = "main.html"
        // Redirect or logic here
    } else {
        message.style.color = "red";
        message.textContent = "Invalid username or password.";
    }
});

// Dark mode toggle
const themeToggle = document.getElementById("themeToggle");

function setTheme(isDark) {
    document.body.classList.toggle("dark", isDark);
    themeToggle.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
    localStorage.setItem("theme", isDark ? "dark" : "light");
}

themeToggle.addEventListener("click", () => {
    const isDark = !document.body.classList.contains("dark");
    setTheme(isDark);
});

// Load theme from localStorage
window.addEventListener("DOMContentLoaded", () => {
    const savedTheme = localStorage.getItem("theme");
    setTheme(savedTheme === "dark");
});
