const mobileMenu = document.querySelector('.mobile-menu');

for (const link of mobileMenu.querySelectorAll('a')) {
  link.addEventListener('click', () => {
    mobileMenu.open = false;
  });
}

const gallery = document.querySelector('.gallery');
const galleryWindow = document.querySelector('.gallery-window');
const controls = document.querySelector('.gallery-controls');
const photos = [...gallery.children];
const dots = [...controls.querySelectorAll('[data-position]')];
const galleryStatus = document.querySelector('#gallery-status');
let current = 0;

function showPhoto(position) {
  current = (position + photos.length) % photos.length;
  gallery.append(...photos.slice(current), ...photos.slice(0, current));
  galleryWindow.scrollLeft = 0;
  for (const [index, dot] of dots.entries()) {
    dot.setAttribute('aria-pressed', String(index === current));
  }
  galleryStatus.textContent = `Первое фото ${current + 1} из ${photos.length}`;
}

for (const arrow of controls.querySelectorAll('[data-step]')) {
  arrow.addEventListener('click', () => showPhoto(current + Number(arrow.dataset.step)));
}
for (const dot of dots) {
  dot.addEventListener('click', () => showPhoto(Number(dot.dataset.position)));
}
controls.hidden = false;

const draft = document.querySelector('#draft-dialog');
const draftText = document.querySelector('#draft-text');

for (const form of document.querySelectorAll('.contact-form')) {
  const submit = form.querySelector('.draft-button');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    draftText.textContent = [
      `Имя: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Телефон: ${data.get('phone') || '—'}`,
      '',
      data.get('message'),
    ].join('\n');
    draft.showModal();
  });
  submit.disabled = false;
}
