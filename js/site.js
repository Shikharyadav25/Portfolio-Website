const $ = selector => document.querySelector(selector);
const pad = value => String(value).padStart(2, '0');
const icon = (id, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;
const header = $('.header');
const menu = $('.menu');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function toggleMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
menu.addEventListener('click', event => {
  const open = !header.classList.contains('open');
  toggleMenu(open);
  if (open && event.detail === 0) $('#nav a').focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

const nav = Array.from(document.querySelectorAll('#nav a'));
const sections = nav.map(a => $(a.hash));
const story = $('.story');
// Retain the original words and emphasis for screen readers and non-scripted views.
const storyText = document.createTreeWalker(story, NodeFilter.SHOW_TEXT);
const words = [];
const textNodes = [];
while (storyText.nextNode()) textNodes.push(storyText.currentNode);
for (const node of textNodes) {
  node.replaceWith(...node.data.split(/(\s+)/).map(word => {
    if (!word.trim()) return word;
    const span = document.createElement('span');
    span.textContent = word;
    words.push(span);
    return span;
  }));
}
let lit = -1;
function revealStory() {
  const box = story.getBoundingClientRect();
  const progress = (innerHeight - box.top) / Math.min(innerHeight * .62, box.height + innerHeight * .15);
  const count = reducedMotion.matches ? words.length : Math.round(Math.max(0, Math.min(1, progress)) * words.length);
  if (lit === count) return;
  words.forEach((word, i) => word.classList.toggle('dim', i >= count));
  lit = count;
}
reducedMotion.addEventListener('change', revealStory);
function syncNav() {
  revealStory();
  const height = header.offsetHeight;
  header.classList.toggle('scrolled', scrollY > 20);
  const area = $('#hackathons').getBoundingClientRect();
  header.classList.toggle('invert', area.top <= height + 1 && area.bottom > height + 1);
  const current = (scrollY + innerHeight >= document.documentElement.scrollHeight - 3)
    ? sections.length - 1
    : sections.findLastIndex(section => section.getBoundingClientRect().top < height + innerHeight * .25);
  nav.forEach((a, index) => {
    if (index === current) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', syncNav, {passive: true});
window.addEventListener('resize', syncNav);
$('.tape').append($('.ticker').cloneNode(true));

// Only locally authored project data is rendered here.
function actions(project) {
  const links = [...(project.links || [])];
  if (project.repo) links.push(['View code', 'https://github.com/Shikharyadav25/' + project.repo]);
  return links.map(([title, url], i) =>
    `<a class="pill ${i ? 'outline' : ''}" href="${url}" rel="noopener" target="_blank">${title}${icon('out')}</a>`
  ).join('');
}
function info(project) {
  return `<p>${project.description}</p>
    <ul class="stack">${project.stack.map(skill => `<li>${skill}</li>`).join('')}</ul>`;
}
function cover(project) {
  return `<img loading="lazy" draggable="false" alt="" width="1600" height="1000" src="assets/work/${project.cover}">`;
}

$('.events').innerHTML = hackathons.map((build, i) => `
  <details name="hackathons" ${i === 0 ? 'open' : ''}>
    <summary>
      <span class="meta">${pad(i+1)}</span><span class="build-title">${build.name}</span>
      <span class="event">${build.event}</span>${icon('plus')}
    </summary>
    <div class="build-body">
      <a href="${build.links[0][1]}" target="_blank" rel="noopener" aria-label="${build.name} ${build.links[0][0]}">${cover(build)}</a>
      <div><h3>${build.summary}</h3>${info(build)}<div class="actions">${actions(build)}</div></div>
    </div>
  </details>`).join('');
// Load collapsed panels as the section approaches, before a visitor opens them.
const panelImages = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  panelImages.disconnect();
  for (const img of entry.target.querySelectorAll('img')) img.loading = 'eager';
}, { rootMargin: '600px' });
panelImages.observe($('.events'));

// When the previous panel collapses above the viewport, keep the new title in view.
document.querySelectorAll('.events details').forEach(item => {
  item.addEventListener('toggle', () => {
    if (item.open && item.matches(':focus-within') && item.getBoundingClientRect().top < header.offsetHeight) {
      item.scrollIntoView({ block: 'start' });
    }
  });
});

const rail = $('.rail');
const featured = projects.slice(0, 4);
rail.innerHTML = featured.map((project, i) => `
  <button class="feature" data-project="${i}" aria-haspopup="dialog">
    <span class="visual">${cover(project)}</span>
    <span class="caption"><span><strong>${project.name}</strong>${project.summary}</span>${icon('out')}</span>
  </button>`).join('');
$('.project-list').innerHTML = projects.slice(featured.length).map((project, i) => `
  <button data-project="${i + featured.length}" aria-haspopup="dialog">
    <span>${project.name}</span><span>${project.field}</span>${icon('out')}${cover(project)}
  </button>`).join('');

function stride() {
  return rail.children[1].offsetLeft - rail.children[0].offsetLeft;
}
function slide(delta) {
  const max = rail.scrollWidth - rail.clientWidth;
  const left = rail.scrollLeft;
  let target = Math.round(left / stride()) + delta;
  if (delta < 0 && left < 2) target = featured.length - 1;
  if (delta > 0 && left >= max - 2) target = 0;
  rail.scrollTo({left: target * stride(), behavior: reducedMotion.matches ? 'instant' : 'smooth'});
}
function syncCount() {
  const start = Math.round(rail.scrollLeft / stride());
  const end = Math.min(start + Math.round(rail.clientWidth / stride()), featured.length);
  const count = pad(start + 1) + (end > start + 1 ? '–' + pad(end) : '') + ' / ' + pad(featured.length);
  if ($('.count').textContent !== count) $('.count').textContent = count;
}
$('.prev').addEventListener('click', () => slide(-1));
$('.next').addEventListener('click', () => slide(1));
rail.addEventListener('scroll', syncCount, {passive: true});
new ResizeObserver(syncCount).observe(rail);

// Touch devices use native scroll snapping. Add the same drag gesture for mice.
let drag;
rail.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  drag = { x: event.clientX, start: rail.scrollLeft };
});
rail.addEventListener('pointermove', event => {
  if (!drag) return;
  const delta = drag.x - event.clientX;
  if (Math.abs(delta) > 6 && !rail.hasPointerCapture(event.pointerId)) {
    rail.setPointerCapture(event.pointerId);
    rail.classList.add('dragging');
  }
  if (rail.classList.contains('dragging')) rail.scrollLeft = drag.start + delta;
});
function endDrag() {
  if (drag && rail.classList.contains('dragging')) {
    const distance = rail.scrollLeft - drag.start;
    const steps = Math.abs(distance) > 45 ? Math.sign(distance) : 0;
    const index = Math.round(drag.start / stride()) + steps;
    rail.classList.remove('dragging');
    rail.scrollTo({left: index * stride(), behavior: reducedMotion.matches ? 'instant' : 'smooth'});
  }
  drag = null;
}
rail.addEventListener('pointerleave', event => {
  if (!rail.hasPointerCapture(event.pointerId)) endDrag();
});
rail.addEventListener('pointerup', endDrag);
rail.addEventListener('pointercancel', endDrag);

const dialog = $('dialog');
let active;
function showProject(index) {
  active = (index + projects.length) % projects.length;
  const project = projects[active];
  $('.position').textContent = `Project ${pad(active + 1)} / ${pad(projects.length)}`;
  $('.dialog-footer .actions').innerHTML = actions(project);
  $('.detail').innerHTML = `
    ${cover(project)}
    <div class="detail-body">
      <h2 id="detail-name">${project.name}</h2>
      <h3>${project.summary}</h3>${info(project)}
    </div>`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('.detail').scrollTop = 0;
}
document.querySelectorAll('[data-project]').forEach(button => {
  button.addEventListener('click', () => showProject(Number(button.dataset.project)));
});
$('.close').addEventListener('click', () => dialog.close());
$('.back').addEventListener('click', () => showProject(active - 1));
$('.forward').addEventListener('click', () => showProject(active + 1));
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showProject(active - 1);
  if (event.key === 'ArrowRight') showProject(active + 1);
});

let copyTimer;
$('.copy').addEventListener('click', async () => {
  const message = $('.copy-status');
  try {
    await navigator.clipboard.writeText($('.email').href.slice(7));
    message.textContent = 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents($('#contact .pill'));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    message.textContent = 'Address selected for copying';
  }
  clearTimeout(copyTimer);
  copyTimer = setTimeout(() => { message.textContent = '' }, 2400);
});
$('#year').textContent = new Date().getFullYear();
syncNav();
