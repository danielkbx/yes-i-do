const schloss = document.querySelector('.liebesschloss');

schloss.hidden = false;

schloss.addEventListener('click', () => {
  const geschlossen = schloss.getAttribute('aria-pressed') === 'true';
  schloss.setAttribute('aria-pressed', String(!geschlossen));
});
