const preview = document.querySelector('#image-preview');

if (typeof preview?.showModal === 'function') {
  const media = preview.querySelector('.image-preview-media');
  let opener;

  for (const thumbnail of document.querySelectorAll('.project-preview > img')) {
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'preview-trigger';
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-label', `放大查看：${thumbnail.alt}`);
    thumbnail.replaceWith(trigger);
    trigger.append(thumbnail);

    trigger.addEventListener('click', () => {
      if (preview.open) return;
      const image = document.createElement('img');
      image.alt = thumbnail.alt;
      image.src = thumbnail.currentSrc || thumbnail.src;
      media.replaceChildren(image);
      opener = trigger;
      preview.showModal();
    });
  }

  preview.addEventListener('click', (event) => {
    if (event.target === preview) preview.close();
  });

  preview.addEventListener('close', () => {
    if (preview.open) return;
    media.replaceChildren();
    opener?.focus({ preventScroll: true });
    opener = undefined;
  });
}
