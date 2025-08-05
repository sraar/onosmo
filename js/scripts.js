// Dark mode toggle
const darkModeBtn = document.getElementById('darkModeToggle');
darkModeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if(document.body.classList.contains('dark-mode')){
    darkModeBtn.textContent = 'Light Mode';
    localStorage.setItem('darkMode', 'enabled');
  } else {
    darkModeBtn.textContent = 'Dark Mode';
    localStorage.setItem('darkMode', 'disabled');
  }
});

// Load dark mode preference on page load
if(localStorage.getItem('darkMode') === 'enabled'){
  document.body.classList.add('dark-mode');
  darkModeBtn.textContent = 'Light Mode';
}

// Language toggle (simplified demo only)
const langBtn = document.getElementById('langToggle');
langBtn.addEventListener('click', () => {
  if(langBtn.textContent === 'EN'){
    langBtn.textContent = 'OM'; // Afaan Oromo
    alert('Afaan Oromo version coming soon!');
  } else if(langBtn.textContent === 'OM'){
    langBtn.textContent = 'AM'; // Amharic
    alert('Amharic version coming soon!');
  } else {
    langBtn.textContent = 'EN';
    alert('English version');
  }
});
