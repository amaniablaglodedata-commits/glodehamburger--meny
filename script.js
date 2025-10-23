const menuBtn = document.querySelector('#menyBtn');
const navLink = document.querySelector('#navLink');

menuBtn.addEventListener('click', () => {
  navLink.classList.toggle('active');
});
