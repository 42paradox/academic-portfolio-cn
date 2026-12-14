const filterBar = document.querySelector('.filters');
const filterButtons = Array.from(filterBar.querySelectorAll('[data-filter]'));
const projectCards = Array.from(document.querySelectorAll('.project-card'));
const projectCount = document.querySelector('#project-count');

filterBar.hidden = false;
filterBar.addEventListener('click', event => {
  const selectedButton = event.target.closest('[data-filter]');
  if (!selectedButton) return;

  const filter = selectedButton.dataset.filter;
  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button === selectedButton));
  }
  for (const card of projectCards) {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  }
  const count = projectCards.filter(card => !card.hidden).length;
  projectCount.textContent = `显示 ${count} 个项目`;
});

const viewer = document.querySelector('#photo-viewer');
const title = document.querySelector('#photo-title');
const preview = document.querySelector('#photo-preview');
const caption = document.querySelector('#photo-caption');
const fullSize = document.querySelector('#photo-full-size');
const navigation = document.querySelector('#photo-navigation');
const previous = document.querySelector('#photo-previous');
const next = document.querySelector('#photo-next');
const position = document.querySelector('#photo-position');
let photos = [];
let activeIndex = 0;

function showPhoto(index) {
  activeIndex = (index + photos.length) % photos.length;
  const photo = photos[activeIndex];
  preview.src = photo.src;
  caption.textContent = photo.caption;
  fullSize.href = photo.src;
  position.textContent = `${activeIndex + 1} / ${photos.length}`;
}

for (const opener of document.querySelectorAll('[data-gallery]')) {
  opener.addEventListener('click', () => {
    photos = JSON.parse(opener.dataset.gallery);
    title.textContent = opener.dataset.title;
    navigation.hidden = photos.length < 2;
    showPhoto(0);
    viewer.showModal();
  });
}

previous.addEventListener('click', () => showPhoto(activeIndex - 1));
next.addEventListener('click', () => showPhoto(activeIndex + 1));

viewer.addEventListener('keydown', event => {
  if (photos.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  showPhoto(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1));
});

viewer.addEventListener('click', event => {
  if (event.target !== viewer) return;
  const bounds = viewer.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) {
    viewer.close();
  }
});
