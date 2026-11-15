/* ==========================================================================
   RV / SILICON INTERFACE — LIGHTBOX ZOOM VIEWER
   ========================================================================== */

let globalOpenLightbox = null;

export function openLightboxDirect(src, caption) {
  if (globalOpenLightbox) {
    globalOpenLightbox(src, caption);
  }
}

export function initLightbox() {
  const modal = document.getElementById('lightbox-modal');
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');
  const closeBtn = document.getElementById('lightbox-close-btn');

  if (!modal || !imgEl || !captionEl) return;

  let previousActiveElement = null;

  function openLightbox(src, caption) {
    previousActiveElement = document.activeElement;
    imgEl.src = src;
    captionEl.textContent = caption || '';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    imgEl.src = '';
    if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
      previousActiveElement.focus();
    }
  }

  globalOpenLightbox = openLightbox;

  document.querySelectorAll('.zoomable-image').forEach(item => {
    // Ensure keyboard accessibility
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    const label = item.getAttribute('data-caption') || item.getAttribute('alt') || 'Enlarge image';
    item.setAttribute('aria-label', `Enlarge: ${label}`);

    item.addEventListener('click', () => {
      const src = item.getAttribute('data-full') || item.getAttribute('src');
      const caption = item.getAttribute('data-caption') || item.getAttribute('alt');
      openLightbox(src, caption);
    });

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const src = item.getAttribute('data-full') || item.getAttribute('src');
        const caption = item.getAttribute('data-caption') || item.getAttribute('alt');
        openLightbox(src, caption);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target === closeBtn) closeLightbox();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeLightbox();
    }
  });
}

