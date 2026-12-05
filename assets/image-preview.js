const preview = document.querySelector('#image-preview');
const thumbnails = document.querySelectorAll('.project-preview > img');

function addImageFallback(image, fallbackSource) {
  if (!fallbackSource) return;
  const fallbackUrl = new URL(fallbackSource, document.baseURI).href;

  function useFallback() {
    image.removeEventListener('error', useFallback);
    if (image.src !== fallbackUrl) image.src = fallbackUrl;
  }

  image.addEventListener('error', useFallback, { once: true });
  if (image.getAttribute('src') && image.complete && image.naturalWidth === 0) {
    useFallback();
  }
}

for (const thumbnail of thumbnails) {
  addImageFallback(thumbnail, thumbnail.dataset.fallbackSrc);
}

if (typeof preview?.showModal === 'function') {
  const media = preview.querySelector('.image-preview-media');
  let opener;

  for (const thumbnail of thumbnails) {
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
      addImageFallback(image, thumbnail.dataset.fallbackSrc);
      image.src = thumbnail.src;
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
