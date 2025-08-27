const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const darkToggle = document.getElementById('darkModeToggle');

// Hamburger menu
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

//simple CSS text animation

// Load dark mode from localStorage
window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark');
    darkToggle.checked = true;
  }
});

// Toggle dark mode
darkToggle.addEventListener('change', () => {
  if (darkToggle.checked) {
    document.body.classList.add('dark');
    localStorage.setItem('darkMode', 'enabled');
  } else {
    document.body.classList.remove('dark');
    localStorage.setItem('darkMode', 'disabled');
  }
});

