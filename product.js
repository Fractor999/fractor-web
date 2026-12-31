(() => {
  const el = id => document.getElementById(id);
  const id = new URLSearchParams(location.search).get('app');
  el('detail-year').textContent = new Date().getFullYear();
  function fail() { el('detail-error').hidden = false; }
  fetch('data.json').then(r => {
    if (!r.ok) throw Error('Catálogo no disponible');
    return r.json();
  }).then(data => {
    const app = data.apps.find(item => item.id === id);
    if (!app) return fail();
    document.title = app.n + ' · FRACTOR';
    document.documentElement.dataset.productTheme = app.theme || '';
    el('product-name').textContent = app.n;
    el('product-description').textContent = app.long || app.d;
    el('product-image').src = app.image;
    el('product-image').alt = 'Icono de ' + app.n;
    if (app.u) {
      const url = new URL(app.u, location.href);
      if (['https:', 'http:'].includes(url.protocol)) {
        el('product-download').href = url.href;
        el('product-download').hidden = false;
        el('download-pending').hidden = true;
      }
    }
    for (const feature of app.features || []) {
      const card = document.createElement('article');
      const title = document.createElement('h3'), description = document.createElement('p');
      title.textContent = feature.t; description.textContent = feature.d;
      card.append(title, description); el('feature-list').append(card);
    }
    for (const [label, value] of [['Estado',app.e],['Versión',app.version],['Sistema',app.platform],['Requisitos',app.requirements]]) {
      if (!value) continue;
      const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = label; dd.textContent = value; row.append(dt,dd); el('product-facts').append(row);
    }
    for (const other of data.apps.filter(item => item.id !== id)) {
      const link = document.createElement('a'), img = document.createElement('img'), name = document.createElement('span');
      link.href = 'app.html?app=' + encodeURIComponent(other.id);
      img.src = other.image; img.alt = ''; name.textContent = other.n + ' →';
      link.append(img,name); el('related-apps').append(link);
    }
    el('detail-content').hidden = false;
  }).catch(fail);
})();
