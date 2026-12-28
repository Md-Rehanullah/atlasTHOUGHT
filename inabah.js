(() => {
  const dialog = document.querySelector('.inabah-lightbox');
  const image = dialog?.querySelector('img');
  const caption = dialog?.querySelector('p');
  const closeButton = dialog?.querySelector('.inabah-lightbox-close');
  if (!dialog || !image || !caption || !closeButton) return;

  let returnFocusTo = null;
  document.querySelectorAll('.inabah-shot-button').forEach((button) => {
    button.addEventListener('click', () => {
      returnFocusTo = button;
      image.src = button.dataset.full;
      image.alt = button.querySelector('img')?.alt ?? '';
      caption.textContent = button.dataset.caption ?? '';
      dialog.showModal();
      closeButton.focus();
    });
  });

  const close = () => {
    if (dialog.open) dialog.close();
  };
  closeButton.addEventListener('click', close);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    returnFocusTo?.focus();
  });
})();
