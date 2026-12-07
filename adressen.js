if (typeof HTMLDialogElement !== 'undefined' && HTMLDialogElement.prototype.showModal) {
  for (const link of document.querySelectorAll('.einladung a[href^="#"]')) {
    const dialog = document.querySelector(link.hash);

    dialog.close();
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', dialog.id);

    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
        return;
      }

      event.preventDefault();
      dialog.showModal();
    });

    if (location.hash === link.hash) {
      dialog.showModal();
    }
  }
}
