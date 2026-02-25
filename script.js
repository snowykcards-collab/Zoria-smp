function showSection(id) {
  const sections = document.querySelectorAll('.content');
  sections.forEach(section => {
    section.classList.remove('active');
  });

  document.getElementById(id).classList.add('active');
}

function toggleMenu() {
  const menu = document.getElementById('menu');
  menu.classList.toggle('show');
}

function closeMenu() {
  const menu = document.getElementById('menu');
  menu.classList.remove('show');
}