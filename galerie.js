const fotos = [...document.querySelectorAll('.bilder img')];
const ansicht = document.querySelector('dialog');
const grossbild = ansicht.querySelector('img');
const [zurueck, weiter, schliessen] = ansicht.querySelectorAll('button');
let aktuell = 0;

function zeigeFoto(index) {
  aktuell = (index + fotos.length) % fotos.length;
  grossbild.src = fotos[aktuell].src;
  grossbild.alt = fotos[aktuell].alt;
  ansicht.querySelector('span').textContent = `${aktuell + 1} / ${fotos.length}`;
}

fotos.forEach((foto, index) => {
  foto.parentElement.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    zeigeFoto(index);
    ansicht.showModal();
  });
});

zurueck.onclick = () => zeigeFoto(aktuell - 1);
weiter.onclick = () => zeigeFoto(aktuell + 1);
schliessen.onclick = () => ansicht.close();
ansicht.addEventListener('click', event => {
  if (event.target === ansicht) ansicht.close();
});
ansicht.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') zurueck.click();
  if (event.key === 'ArrowRight') weiter.click();
});

let startX;
grossbild.addEventListener('pointerdown', event => {
  startX = event.clientX;
  grossbild.setPointerCapture(event.pointerId);
});
grossbild.addEventListener('pointerup', event => {
  const weg = event.clientX - startX;
  if (Math.abs(weg) > 50) zeigeFoto(aktuell - Math.sign(weg));
});
