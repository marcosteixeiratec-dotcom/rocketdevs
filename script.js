// Animação de introdução
window.addEventListener('DOMContentLoaded', () => {
  const principal = document.querySelector('.principal');
  setTimeout(() => {
    principal.classList.add('show');
  }, 100);
});

// Barra de carregamento e redirecionamento
const btnHome = document.querySelector('.btn-home');
const loadingContainer = document.getElementById('loadingContainer');
const loadingBar = document.getElementById('loadingBar');

btnHome.addEventListener('click', () => {
  loadingContainer.style.display = 'block';
  setTimeout(() => {
    loadingBar.style.width = '100%';
  }, 50);

  setTimeout(() => {
    window.location.href = 'index2.html';
  }, 1700);
});
