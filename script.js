const revealButton = document.querySelector('#reveal-button');
const againButton = document.querySelector('#again-button');
const surprise = document.querySelector('#surprise');
const snowContainer = document.querySelector('.snow');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function revealSurprise() {
  surprise.hidden = false;
  revealButton.setAttribute('aria-expanded', 'true');
  revealButton.querySelector('.button-label').textContent = 'Com Amor para minha Menina';
  revealButton.querySelector('.button-arrow').textContent = '♡';
  surprise.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'center' });
  createConfetti();
}

function resetSurprise() {
  surprise.hidden = true;
  revealButton.setAttribute('aria-expanded', 'false');
  revealButton.querySelector('.button-label').textContent = 'Abra aqui.';
  revealButton.querySelector('.button-arrow').textContent = '💕';
  revealButton.focus();
}

function createConfetti() {
  if (reducedMotion) return;

  const colors = ['#e8c985', '#c96559', '#fff5e6', '#7d9a79'];
  for (let index = 0; index < 28; index += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.setAttribute('aria-hidden', 'true');
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[index % colors.length];
    piece.style.setProperty('--fall-distance', `${100 + Math.random() * 180}px`);
    piece.style.setProperty('--fall-duration', `${1.2 + Math.random() * 1.2}s`);
    document.body.append(piece);
    window.setTimeout(() => piece.remove(), 2600);
  }
}

revealButton.addEventListener('click', revealSurprise);
againButton.addEventListener('click', resetSurprise);

if (!reducedMotion) {
  for (let index = 0; index < 22; index += 1) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = index % 3 === 0 ? '✦' : '•';
    flake.style.left = `${Math.random() * 100}%`;
    flake.style.opacity = `${0.2 + Math.random() * 0.6}`;
    flake.style.fontSize = `${5 + Math.random() * 9}px`;
    flake.style.animationDuration = `${9 + Math.random() * 14}s`;
    flake.style.animationDelay = `${Math.random() * -20}s`;
    flake.style.setProperty('--drift', `${Math.random() * 90 - 45}px`);
    snowContainer.append(flake);
  }
}

const photoSlots = document.querySelectorAll('[data-photo-slot]');

photoSlots.forEach((photo) => {
  photo.addEventListener('load', () => {
    photo.dataset.loaded = 'true';
  });

  photo.addEventListener('error', () => {
    photo.hidden = true;
  });

  if (photo.complete) {
    if (photo.naturalWidth > 0) {
      photo.dataset.loaded = 'true';
    } else {
      photo.hidden = true;
    }
  }

  const photoButton = photo.closest('.memory-photo');
  if (photoButton) {
    photoButton.setAttribute('aria-pressed', 'false');
  }
});

const photoModal = document.querySelector('#photo-modal');
const photoModalImage = photoModal?.querySelector('.photo-modal__image');
const photoModalCaption = photoModal?.querySelector('.photo-modal__caption');
const photoModalClose = photoModal?.querySelector('.photo-modal__close');
const photoModalBackdrop = photoModal?.querySelector('.photo-modal__backdrop');
let lastPhotoButton = null;

function openPhotoModal(photoButton) {
  const photo = photoButton.querySelector('[data-photo-slot]');
  const caption = photoButton.querySelector('.photo-caption')?.textContent.trim() || '';

  if (!photoModal || !photoModalImage || !photoModalCaption) return;

  photoModalImage.src = photo.currentSrc || photo.src;
  photoModalImage.alt = photo.alt;
  photoModalCaption.textContent = caption;
  photoModal.hidden = false;
  document.body.classList.add('photo-modal-open');
  lastPhotoButton = photoButton;
  photoButton.setAttribute('aria-pressed', 'true');
  photoModalClose?.focus();
}

function closePhotoModal() {
  if (!photoModal) return;

  photoModal.hidden = true;
  document.body.classList.remove('photo-modal-open');
  if (lastPhotoButton) {
    lastPhotoButton.setAttribute('aria-pressed', 'false');
    lastPhotoButton.focus();
  }
}

document.querySelectorAll('.memory-photo').forEach((photoButton) => {
  photoButton.addEventListener('click', () => openPhotoModal(photoButton));
});

photoModalClose?.addEventListener('click', closePhotoModal);
photoModalBackdrop?.addEventListener('click', closePhotoModal);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && photoModal && !photoModal.hidden) {
    closePhotoModal();
  }
});
