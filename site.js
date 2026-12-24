const contents = document.querySelector('.contents');
if (contents) {
  const close = () => { contents.open = false; };
  window.addEventListener('pageshow', close);
  document.addEventListener('click', event => {
    if (!contents.contains(event.target)) close();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && contents.open) {
      close();
      contents.querySelector('summary').focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!contents.contains(event.target)) close();
  });
  const tip = document.querySelector('.tip');
  document.querySelectorAll('.tile').forEach(tile => {
    tile.addEventListener('pointermove', event => {
      if (event.pointerType !== 'mouse') return;
      tip.textContent = tile.getAttribute('aria-label');
      tip.hidden = false;
      tip.style.left = Math.max(6, Math.min(event.clientX + 16, innerWidth - tip.offsetWidth - 8)) + 'px';
      tip.style.top = (event.clientY + 28 + tip.offsetHeight > innerHeight ? event.clientY - tip.offsetHeight - 16 : event.clientY + 16) + 'px';
    });
    tile.addEventListener('pointerleave', () => { tip.hidden = true; });
  });
  window.addEventListener('pageshow', () => { tip.hidden = true; });
}
const gallery = document.querySelector('dialog');
if (gallery) {
  const pictures = [...document.querySelectorAll('.visual')];
  const stage = gallery.querySelector('.stage');
  const picture = stage.querySelector('img');
  const counter = gallery.querySelector('[aria-live]');
  let current = 0;
  function display(index) {
    current = (index + pictures.length) % pictures.length;
    stage.classList.remove('zoom');
    stage.setAttribute('aria-pressed', 'false');
    const original = pictures[current].querySelector('img');
    picture.src = original.src;
    picture.alt = original.alt;
    counter.textContent = (current + 1) + ' / ' + pictures.length;
  }
  pictures.forEach((button, index) => {
    button.addEventListener('click', () => {
      display(index);
      gallery.showModal();
    });
  });
  gallery.querySelector('[data-close]').onclick = () => gallery.close();
  gallery.querySelector('[data-prev]').onclick = () => display(current - 1);
  gallery.querySelector('[data-next]').onclick = () => display(current + 1);
  gallery.addEventListener('keydown', event => {
    if (stage.classList.contains('zoom')) return;
    if (event.key === 'ArrowLeft') display(current - 1);
    if (event.key === 'ArrowRight') display(current + 1);
  });
  stage.onkeydown = event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      stage.click();
    }
  };
  stage.onclick = event => {
    const box = picture.getBoundingClientRect();
    const x = event.detail ? (event.clientX - box.left) / box.width : .5;
    const y = event.detail ? (event.clientY - box.top) / box.height : .5;
    const zoom = stage.classList.toggle('zoom');
    stage.setAttribute('aria-pressed', String(zoom));
    if (zoom) {
      stage.scrollLeft = x * picture.clientWidth - stage.clientWidth / 2;
      stage.scrollTop = y * picture.clientHeight - stage.clientHeight / 2;
    }
  };
}
