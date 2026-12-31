const byId = id => document.getElementById(id);
const escapeText = value => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));
const icons = {
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  spark: '<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>'
};
function appIcon(app) {
  if (app.image) return `<span class="app-icon brand-app-icon" aria-hidden="true"><img src="${escapeText(app.image)}" alt=""></span>`;
  return `<span class="app-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[app.icon] || icons.spark}</svg></span>`;
}
function downloadUrl(value) {
  const url = String(value || '').trim();
  if (!url) return '';
  try {
    const resolved = new URL(url, location.href);
    return ['https:', 'http:'].includes(resolved.protocol) ? resolved.href : '';
  } catch { return ''; }
}
function downloadAction(app) {
  const url = downloadUrl(app.u);
  return url
    ? `<a class="button primary" href="${escapeText(url)}" download>Descargar ↓</a>`
    : '<span class="unavailable">Enlace de descarga pendiente</span>';
}
function formatDate(value) {
  const date = new Date(`${value}T12:00:00`);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('es', {dateStyle:'long'}).format(date);
}
function renderSite(data) {
  const catalog = Array.isArray(data.apps) ? data.apps : [];
  byId('app-list').innerHTML = catalog.map((app, i) => `<article class="app-card">
    <span class="catalog-index" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
    <div class="catalog-copy"><span class="badge">${escapeText(app.e || 'Disponible')}</span>
    <h3>${escapeText(app.n)}</h3><p>${escapeText(app.d)}</p></div>
    <div class="catalog-art" aria-hidden="true"><span class="catalog-rings"></span>${appIcon(app)}</div>
    <div class="card-actions"><a class="button secondary" href="app.html?app=${encodeURIComponent(app.id || '')}">Ver aplicación →</a>${downloadAction(app)}</div>
  </article>`).join('') || '<p class="empty-card">Todavía no hay aplicaciones publicadas.</p>';
  byId('news-list').innerHTML = (data.news || []).map(item => `<article class="news-item${item.image ? ' news-feature' : ''}">
    ${item.image ? `<div class="news-cover"><img src="${escapeText(item.image)}" alt="${escapeText(item.alt || '')}" loading="lazy" width="1600" height="992">${item.label ? `<span class="cover-label">${escapeText(item.label)}</span>` : ''}</div>` : ''}
    <div class="news-copy"><time datetime="${escapeText(item.f)}">${escapeText(formatDate(item.f))}</time>
    <h3>${escapeText(item.t)}</h3><p>${escapeText(item.d)}</p></div></article>`).join('')
    || '<p class="empty-card">Todavía no hay novedades.</p>';
  byId('research-list').innerHTML = (data.research || []).map(item => `<article class="research-item">
    <h3>${escapeText(item.t)}</h3><p>${escapeText(item.d)}</p></article>`).join('')
    || '<p class="empty-card">Aquí publicaremos notas y experimentos cuando estén disponibles.</p>';
  const questions = data.faq || [];
  function renderFaq(query = '') {
    const words = query.toLocaleLowerCase('es').trim().split(/\s+/).filter(Boolean);
    const matches = questions.filter(item => words.every(word =>
      `${item.q} ${item.a} ${item.k}`.toLocaleLowerCase('es').includes(word)));
    byId('faq-list').innerHTML = matches.map(item => `<details${words.length ? ' open' : ''}>
      <summary>${escapeText(item.q)}</summary><p>${escapeText(item.a)}</p></details>`).join('')
      || '<p>No encontramos una respuesta. Puedes escribirnos desde Contacto.</p>';
  }
  renderFaq();
  byId('faq-search').addEventListener('input', event => renderFaq(event.target.value));
  prepareReveals();
}
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
let revealObserver;
function prepareReveals() {
  if (motionPreference.matches || !('IntersectionObserver' in window)) return;
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, {threshold: 0.12, rootMargin: '0px 0px -5% 0px'});
  }
  document.querySelectorAll('.section-head, .app-card, .news-item, .research-item, .empty-card, .faq-layout, .contact-section').forEach((element, index) => {
    if (element.classList.contains('will-reveal')) return;
    // Content already in view stays immediately readable.
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.style.setProperty('--reveal-delay', `${(index % 3) * 55}ms`);
    element.classList.add('will-reveal');
    revealObserver.observe(element);
  });
}
function updateMotion() {
  const progress = document.querySelector('.reading-progress');
  let scheduled = false;
  function paint() {
    const scroll = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${total > 0 ? Math.min(scroll / total, 1) : 0})`;
    scheduled = false;
  }
  function schedule() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(paint);
    }
  }
  window.addEventListener('scroll', schedule, {passive:true});
  window.addEventListener('resize', schedule);
  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches) {
      document.querySelectorAll('.will-reveal').forEach(element => element.classList.add('is-visible'));
      revealObserver?.disconnect();
    }
    schedule();
  });
  paint();
}
updateMotion();
const menu = document.querySelector('.menu-toggle');
const navigation = byId('navigation');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
}));
byId('contact-form').addEventListener('submit', event => {
  event.preventDefault();
  location.href = `mailto:cajaapk@gmail.com?subject=${encodeURIComponent(byId('subject').value)}&body=${encodeURIComponent(byId('message').value)}`;
});
byId('year').textContent = new Date().getFullYear();
fetch('data.json', {cache:'no-store'}).then(response => {
  if (!response.ok) throw new Error('No se pudo cargar el catálogo');
  return response.json();
}).then(renderSite).catch(() => {
  byId('app-list').innerHTML = '<p class="empty-card">No se pudo cargar el catálogo. Recarga la página o inténtalo más tarde.</p>';
});
