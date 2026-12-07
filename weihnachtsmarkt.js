const marktwort = document.querySelector('span.markt');

if (marktwort) {
  const schalter = document.createElement('button');
  schalter.type = 'button';
  schalter.className = 'markt';

  const wort = marktwort.textContent.replace(/\.$/, '');
  schalter.setAttribute('aria-label', wort + ' beleuchten');
  schalter.setAttribute('aria-pressed', 'false');

  for (const [platz, zeichen] of Array.from(wort).entries()) {
    const buchstabe = document.createElement('span');
    buchstabe.textContent = zeichen;
    buchstabe.style.setProperty('--platz', platz);
    schalter.append(buchstabe);
  }

  schalter.append(marktwort.textContent.slice(wort.length));
  marktwort.replaceWith(schalter);

  schalter.addEventListener('click', () => {
    const an = schalter.getAttribute('aria-pressed') === 'true';
    schalter.setAttribute('aria-pressed', String(!an));
  });
}
