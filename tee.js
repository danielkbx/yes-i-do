const tee = document.querySelector('.tee');

if (tee) {
  const tasse = document.createElement('button');
  tasse.type = 'button';
  tasse.className = 'tee';
  tasse.textContent = tee.textContent;
  tasse.setAttribute('aria-label', 'Und Tee. Dampf aufsteigen lassen');
  tasse.insertAdjacentHTML(
    'beforeend',
    `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 32 28">
      <path d="M12 25c6-7-6-10 0-19"/>
      <path d="M20 21c5-5-4-8 1-15"/>
    </svg>`,
  );
  tee.replaceWith(tasse);

  const faeden = tasse.querySelectorAll('path');
  const dauer = 10_000;
  const welle = 2_000;

  tasse.addEventListener('click', () => {
    const ruhig = matchMedia('(prefers-reduced-motion: reduce)').matches;

    faeden.forEach((faden, index) => {
      for (const animation of faden.getAnimations()) {
        animation.cancel();
      }

      if (ruhig) {
        faden.animate([{ opacity: 0.8 }, { opacity: 0.8 }], { duration: dauer });
        return;
      }

      const versatz = (index * welle) / 2;
      faden.animate(
        [
          { opacity: 0, transform: 'translateY(4px)' },
          { opacity: 0.85, offset: 0.35 },
          { opacity: 0, transform: 'translateY(-9px)' },
        ],
        {
          duration: welle,
          delay: versatz,
          iterations: Math.floor((dauer - versatz) / welle),
          easing: 'ease-out',
        },
      );
    });
  });
}
