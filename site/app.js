'use strict';

const {vehicles, checked} = window.carResearch;
const {checks, visits: initialVisits} = window.carJournalSeed;
const byId = new Map(vehicles.map(car => [car.id, car]));
const colors = ['#135139', '#8a5a23', '#4c6981', '#7a4b67'];
const money = new Intl.NumberFormat('en-CA', {style: 'currency', currency: 'CAD', maximumFractionDigits: 0});
const cents = new Intl.NumberFormat('en-CA', {style: 'currency', currency: 'CAD'});
const main = document.querySelector('main');
const key = 'mznewcar-pages-v1';
let storageAvailable = true;

function readState() {
  try {
    return JSON.parse(localStorage.getItem(key) || '{}') || {};
  } catch {
    storageAvailable = false;
    return {};
  }
}

const saved = readState();
const state = {
  shortlist: Array.isArray(saved.shortlist) ? saved.shortlist.filter(id => byId.has(id)) : vehicles.filter(car => car.gate !== 'excluded').map(car => car.id),
  compared: Array.isArray(saved.compared) ? [...new Set(saved.compared)].filter(id => byId.has(id)).slice(0, 4) : ['corolla', 'mazda'],
  visits: Array.isArray(saved.visits) ? saved.visits : structuredClone(initialVisits),
  visitVehicle: 'corolla',
  differences: false,
  dimension: 0,
  cost: {
    vehicle: 'corolla', price: byId.get('corolla').price, trade: 0,
    privateSale: 0, tax: 13, loan: 0, licensing: 0, showFuel: false,
    km: 15000, fuelPrice: 1.50, ...saved.cost
  }
};

const statusLabels = {eligible: 'Required equipment confirmed', check: 'Confirm power seat before visiting', excluded: 'Manual seat · excluded'};
const fitOptions = ['To try', 'Comfortable', 'Concern', 'Doesn’t work', 'Unsure'];
let editVisit = null;

let activity = Array.isArray(saved.activity) ? saved.activity : [];

function updateLocal(operation) {
  if (operation.action === 'shortlist') {
    const shortlist = new Set(state.shortlist);
    if (shortlist.has(operation.vehicle) !== operation.selected) {
      if (operation.selected) shortlist.add(operation.vehicle);
      else shortlist.delete(operation.vehicle);
      state.shortlist = [...shortlist];
      activity.unshift({at: new Date().toISOString(), vehicle: operation.vehicle, selected: operation.selected});
    }
  } else if (operation.action === 'visit') {
    const remaining = state.visits.filter(visit => visit.id !== operation.visit.id);
    state.visits = [...remaining, operation.visit];
  } else if (operation.action === 'import') {
    const visits = new Map(state.visits.map(visit => [visit.id, visit]));
    for (const visit of operation.visits) {
      if (!visits.has(visit.id)) visits.set(visit.id, visit);
    }
    state.visits = [...visits.values()];
  } else {
    return false;
  }
  persist();
  return true;
}

function notify(message) {
  document.querySelector('#announce').textContent = message;
}

function persist() {
  if (!storageAvailable) return;
  const {shortlist, visits, compared, cost} = state;
  try {
    localStorage.setItem(key, JSON.stringify({shortlist, visits, compared, cost, activity}));
  } catch {
    storageAvailable = false;
    notify('Browser storage is unavailable. Changes will last until this page closes.');
  }
}

function esc(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function carName(id) {
  return id === 'gr' ? 'GR Corolla hatchback' : byId.get(id)?.name ?? 'Vehicle';
}

function dateText(date) {
  const parsed = new Date(`${date}T12:00:00`);
  return Number.isNaN(parsed.getTime()) ? date : parsed.toLocaleDateString('en-CA', {year: 'numeric', month: 'long', day: 'numeric'});
}

function visitStatus(car) {
  return state.visits.some(visit => visit.vehicle === car.id) ? 'Visit logged' : 'Research only';
}

function options(items, chosen) {
  return items.map(([value, label]) => `<option value="${esc(value)}"${value === chosen ? ' selected' : ''}>${esc(label)}</option>`).join('');
}

function heading(kicker, title, intro) {
  return `<div class="page-head"><p class="eyebrow">${kicker}</p><h1>${title}</h1><p class="lede">${intro}</p></div>`;
}

function photo(car, priority = false) {
  if (!car.photo) return '';
  const [file, credit] = car.photo;
  return `<figure class="photo photo-${car.id}"><img src="assets/${file}" alt="${esc(car.name)}" loading="${priority ? 'eager' : 'lazy'}"><figcaption>${esc(credit)}</figcaption></figure>`;
}


function cabinGallery(car) {
  const images = window.carCabinPhotos[car.id];
  if (!images?.length) return '';
  return `<section class="collection cabin-gallery" id="cabin" tabindex="-1" aria-labelledby="cabin-title">
    <div class="section-heading"><h2 id="cabin-title">Cabin &amp; visibility photos</h2></div>
    <p class="gallery-intro">Use the photos to locate the pillars, mirrors and dash. Camera position varies, so repeat the sightline check from your own driving position at the dealership.</p>
    <div class="gallery-grid">
      ${images.map((item, index) => `<figure class="cabin-card">
        <button class="cabin-image" type="button" data-cabin-photo="${index}" data-cabin-car="${car.id}" aria-label="Enlarge ${esc(item.title)}">
          <img src="assets/cabin/${esc(item.file)}" alt="${esc(item.alt)}" loading="lazy" decoding="async">
        </button>
        <figcaption><span class="eyebrow">${esc(item.angle)}</span><h3>${esc(item.title)}</h3>
          <p>${esc(item.detail)}</p><a class="fine" href="${esc(item.source)}">${esc(item.credit)}</a>
        </figcaption>
      </figure>`).join('')}
    </div>
    <button class="button outline" type="button" data-journal="${car.id}">Record your own sightline check</button>
  </section>`;
}

const cabinDialog = document.querySelector('#cabin-viewer');
let cabinSelection = null;

function showCabinPhoto(carId, index, opener) {
  const images = window.carCabinPhotos[carId];
  const item = images?.[index];
  if (!item) return;
  cabinSelection = {carId, index, opener};
  document.querySelector('#cabin-photo-title').textContent = item.title;
  const photo = document.querySelector('#cabin-photo-image');
  photo.src = `assets/cabin/${item.file}`;
  photo.alt = item.alt;
  document.querySelector('#cabin-photo-description').textContent = item.detail;
  const link = document.querySelector('#cabin-photo-source');
  link.href = item.source;
  link.textContent = item.credit;
  document.querySelector('#cabin-photo-counter').textContent = `${index + 1} of ${images.length}`;
  if (!cabinDialog.open) cabinDialog.showModal();
}

function stepCabin(direction) {
  if (!cabinSelection) return;
  const {carId, index, opener} = cabinSelection;
  const count = window.carCabinPhotos[carId].length;
  showCabinPhoto(carId, (index + direction + count) % count, opener);
}

cabinDialog.querySelector('[data-previous-photo]').addEventListener('click', () => stepCabin(-1));
cabinDialog.querySelector('[data-next-photo]').addEventListener('click', () => stepCabin(1));
cabinDialog.querySelector('[data-close-photo]').addEventListener('click', () => cabinDialog.close());
cabinDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') stepCabin(-1);
  else if (event.key === 'ArrowRight') stepCabin(1);
  else return;
  event.preventDefault();
});
cabinDialog.addEventListener('close', () => {
  cabinSelection?.opener?.focus();
  cabinSelection = null;
});

function card(car) {
  const onList = state.shortlist.includes(car.id);
  return `<article class="vehicle-card">
    <a class="card-visual" href="#vehicle/${car.id}" aria-label="Open ${car.name} profile">${photo(car)}</a>
    <div class="card-body">
      <div class="tags"><span class="tag research">${visitStatus(car)}</span><span class="tag ${car.gate}">${statusLabels[car.gate]}</span></div>
      <h3><a href="#vehicle/${car.id}">${car.name}</a></h3>
      <p class="trim">${car.year} ${car.trim}</p>
      <p>${car.summary}</p>
      <a class="card-cabin" href="#vehicle/${car.id}/cabin" aria-label="Cabin photos for ${esc(car.name)}">Cabin photos</a>
      <div class="card-data"><span><strong>${money.format(car.msrp)}</strong> ${car.msrpLabel || 'MSRP'}</span><span><strong>${(car.dims[0] / 1000).toFixed(2)} m</strong> long</span></div>
      <div class="actions">
        <button type="button" class="button outline" data-pair="${car.id}">${car.id === 'corolla' ? 'Compare' : 'Compare with Corolla'}</button>
        <button type="button" class="icon-button" data-list="${car.id}" aria-pressed="${onList}" aria-label="${onList ? 'Remove from' : 'Add to'} shortlist">${onList ? '★' : '☆'}</button>
      </div>
    </div>
  </article>`;
}

function home() {
  const corolla = byId.get('corolla');
  const active = vehicles.filter(car => state.shortlist.includes(car.id));
  const outside = vehicles.filter(car => !state.shortlist.includes(car.id));
  return `<section class="hero" aria-labelledby="hero-title">
    <div class="hero-copy">
      <p class="eyebrow">The AWD shortlist</p>
      <h1 id="hero-title">A car that<br> fits just right.</h1>
      <p class="lede">Start with how it feels behind the wheel. Compare size, parking aids and what it’ll cost to make the change.</p>
      <a href="#compare" class="button">Compare the shortlist <span aria-hidden="true">→</span></a>
    </div>
    ${photo(corolla, true)}
  </section>
  <section class="collection"><div class="section-heading"><h2>On the shortlist</h2><span>${active.length} vehicles</span></div>
    ${active.length ? `<div class="vehicle-grid">${active.map(card).join('')}</div>` : '<p class="empty">Your shortlist is empty. Use the star on any researched vehicle to add it.</p>'}
  </section>
  ${outside.length ? `<section class="collection"><div class="section-heading"><h2>Other vehicles researched</h2></div><div class="vehicle-grid">${outside.map(card).join('')}</div></section>` : ''}`;
}

const rows = [
  ['AWD', car => ['yes', 'AWD']], ['Power driver’s seat', car => car.seat], ['Seat memory', car => car.memory],
  ['360° camera', car => car.camera], ['Front parking sensors', car => car.front], ['Rear parking sensors', car => car.rear],
  ['Combined fuel consumption', car => ['data', `${car.fuel.toFixed(1)} L/100 km${car.provisional ? ' · provisional' : ''}`]],
  ['Canadian MSRP', car => ['data', money.format(car.msrp)]],
  ['Pre-tax cash reference', car => ['data', `${referencePrice(car)} · ${car.priceLabel}`]],
  ['Hands-on status', car => ['data', visitStatus(car) === 'Visit logged' ? 'Visit logged' : 'Check at sit-in']]
];

function referencePrice(car) {
  return (Number.isInteger(car.price) ? money : cents).format(car.price);
}

function feature([status, value]) {
  const icons = {yes: '✓', no: '—'};
  return `<span class="feature ${status}">${icons[status] ? `<span class="feature-icon" aria-hidden="true">${icons[status]}</span>` : ''}${esc(value)}</span>`;
}

function compare() {
  const selected = state.compared.map(id => byId.get(id)).filter(Boolean);
  const dims = ['Length', 'Width', 'Height'];
  const axis = state.dimension;
  const max = [5000, 2000, 2000][axis];
  const marks = axis === 0 ? ['0', '2.5 m', '5 m'] : ['0', '1 m', '2 m'];
  const retained = rows.filter(([, read]) => !state.differences || new Set(selected.map(car => read(car).join('|'))).size > 1);
  const active = selected.length >= 2;
  return `${heading('Compare', 'Side by side', 'Choose up to four cars. Start with the equipment you need, then see how much space each one takes up.')}
  <fieldset class="picker"><legend>Vehicles to compare</legend><div class="choices">
    ${vehicles.map(car => `<label class="chip"><input type="checkbox" data-compared="${car.id}" ${state.compared.includes(car.id) ? 'checked' : state.compared.length >= 4 ? 'disabled' : ''}>${car.name}</label>`).join('')}
  </div><p class="fine">${selected.length} selected · two to four vehicles</p></fieldset>
  ${!active ? '<p class="empty">Select at least two vehicles to see the size chart and equipment comparison.</p>' : `
  <section class="size-panel" aria-labelledby="size-heading">
    <div class="section-heading"><h2 id="size-heading">How much space?</h2><div class="segmented" aria-label="Dimension">
      ${dims.map((label, index) => `<button type="button" data-dimension="${index}" aria-pressed="${index === axis}">${label}</button>`).join('')}
    </div></div>
    <div class="chart" aria-label="${dims[axis]} comparison on a common scale">
      ${selected.map((car, index) => {
        const size = car.dims[axis];
        return `<div class="chart-row"><span>${car.name}${car.provisional && size !== null ? ' <small>· provisional</small>' : ''}</span>${size === null ? '<span class="fine chart-missing">Body width to confirm</span>' : `<div class="track"><div class="bar" style="--bar:${size / max * 100}%;--colour:${colors[index]}"></div></div><strong>${size.toLocaleString('en-CA')} mm</strong>`}</div>`;
      }).join('')}
      <div class="chart-axis" aria-hidden="true"><span></span><div>${marks.map(value => `<span>${value}</span>`).join('')}</div><span></span></div>
    </div>
    <p class="fine">Width excludes mirrors. Mazda’s body width comes from a secondary Canadian source. Provisional dimensions are marked.</p>
  </section>
  <section aria-labelledby="compare-equipment"><div class="section-heading"><h2 id="compare-equipment">Equipment and cost</h2><label class="control-inline"><input type="checkbox" id="differences" ${state.differences ? 'checked' : ''}> Differences only</label></div>
    <p class="fine">A check mark indicates standard equipment. A dash indicates equipment absent from the published factory trim. For the Impreza, confirm the marked features on the specific VIN.</p>
    <div class="table-wrap" tabindex="0" aria-label="Scrollable vehicle comparison">
      <table class="comparison"><thead><tr><th scope="col">Feature</th>${selected.map((car, index) => `<th scope="col" style="--colour:${colors[index]}"><a href="#vehicle/${car.id}">${car.name}</a><small>${car.trim}</small></th>`).join('')}</tr></thead>
      <tbody>${retained.map(([label, read]) => `<tr><th scope="row">${label}</th>${selected.map(car => `<td>${feature(read(car))}</td>`).join('')}</tr>`).join('')}</tbody></table>
    </div>
  </section>`}`;
}

function profile(car) {
  return `${heading(`${car.year} ${car.make} · ${car.body}`, car.name, car.trim)}
  <div class="profile-layout"><div>${photo(car, true)}
    <div class="tags"><span class="tag research">${visitStatus(car)}</span><span class="tag ${car.gate}">${statusLabels[car.gate]}</span></div>
    <p class="lede">${car.summary}</p>
    <a class="button outline cabin-jump" href="#vehicle/${car.id}/cabin">Cabin &amp; visibility photos</a>
    <h2>What to try</h2><p>${car.try}</p>
    ${car.dealerCheck ? `<h3 class="dealer-heading">At the dealership</h3><p>${esc(car.dealerCheck)}</p>` : ''}
    <div class="actions"><button class="button" data-journal="${car.id}">Open journal</button><button class="button outline" data-pair="${car.id}">${car.id === 'corolla' ? 'Compare' : 'Compare with Corolla'}</button></div>
  </div><section class="detail-panel"><h2>Canadian trim equipment</h2><dl>
    ${rows.slice(0, 7).map(([label, read]) => `<div><dt>${label}</dt><dd>${feature(read(car))}</dd></div>`).join('')}
    <div><dt>Size · L × body W × H</dt><dd>${car.dims.map(n => n === null ? 'width to confirm' : `${n.toLocaleString('en-CA')} mm`).join(' × ')}</dd></div>
    ${(car.tech || []).map(([label, value]) => `<div><dt>${esc(label)}</dt><dd>${esc(value)}</dd></div>`).join('')}
  </dl><p class="fine">${esc(car.specBasis)}${car.specBasis === 'Manufacturer' ? ' specifications.' : ''}</p>
  ${car.researchNote ? `<p class="fine">${esc(car.researchNote)}</p>` : ''}
  <h2>Price in Canada</h2><dl><div><dt>${car.msrpLabel || 'Manufacturer MSRP'}</dt><dd>${money.format(car.msrp)}</dd></div><div><dt>${car.priceLabel}</dt><dd>${referencePrice(car)}</dd></div><div><dt>Your dealer cash quote</dt><dd>Enter your quote in the calculator</dd></div></dl>
  <p class="fine">${car.priceBasis} HST and licensing are extra.</p>
  <button class="button outline" data-cost-vehicle="${car.id}">Estimate cost to change</button>
  </section></div>
  ${cabinGallery(car)}
  <section class="collection"><div class="section-heading"><h2>Sources</h2><span>Checked ${dateText(checked)}</span></div>
  <ul class="source-links"><li><a href="${car.official}">${car.make} Canada</a></li>${car.sources.map(([label, url]) => `<li><a href="${url}">${label}</a></li>`).join('')}</ul></section>`;
}

function journal() {
  const id = state.visitVehicle;
  const entries = state.visits.filter(visit => visit.vehicle === id).sort((a, b) => b.date.localeCompare(a.date));
  const form = editVisit;
  return `${heading('Dealership journal', 'In the driver’s seat', 'Keep the details that are easy to forget once you leave the dealership.')}
  <p class="storage-note"><strong>Stored in this browser.</strong> Export notes to keep a copy or import a previous export. Clear browser site data to remove local entries.</p>
  <div class="journal-toolbar">
    <label>Vehicle<select id="journal-vehicle">${options([['gr', 'GR Corolla hatchback'], ...vehicles.map(car => [car.id, `${car.name} ${car.trim}`])], id)}</select></label>
    <div class="actions"><button type="button" class="button" data-add-visit>Add visit notes</button>
    <button type="button" class="button outline" data-export>Export notes</button>
    <button type="button" class="button outline" data-import>Import notes</button>
    <input type="file" id="import-file" accept=".json,application/json" hidden></div>
  </div>
  <div class="journal-layout">
    <section><div class="section-heading"><h2>${carName(id)}</h2><span class="tag research">${entries.length ? (id === 'gr' ? 'Sat in at dealership' : 'Visit logged') : 'Research only'}</span></div>
    ${form ? visitForm(form) : ''}
    ${entries.length ? entries.map(visitCard).join('') : '<p class="empty">No visits recorded for this vehicle yet.</p>'}</section>
    <aside class="detail-panel"><p class="eyebrow">At your next visit</p><h2>Repeat the fit check</h2>
      <ol><li>Adjust the seat and wheel, then confirm comfortable pedal reach.</li><li>Check sightlines over the wheel, around the pillars and through the mirrors.</li><li>Try parking and check camera and sensor behaviour.</li></ol>
      <p class="fine">NHTSA recommends at least 25 cm (10 in) from the breastbone to the steering-wheel airbag cover while keeping the pedals within comfortable reach. <a href="https://www.nhtsa.gov/vehicle-safety/air-bags">Airbag guidance</a></p>
    </aside></div>`;
}

function visitCard(visit) {
  return `<article class="visit-card"><div class="section-heading"><h3>${dateText(visit.date)}</h3><button class="button outline" data-edit="${esc(visit.id)}">Edit visit <span class="sr-only">for ${dateText(visit.date)}</span></button></div>
  <dl>${checks.map(([id, label]) => `<div><dt>${label}</dt><dd>${esc(visit.checks[id] || 'To try')}</dd></div>`).join('')}</dl>
  ${visit.notes ? `<p class="visit-copy">${esc(visit.notes)}</p>` : ''}
  ${visit.next ? `<h4>Next visit</h4><p class="visit-copy">${esc(visit.next)}</p>` : ''}</article>`;
}

function visitForm(visit) {
  return `<form id="visit-form" class="visit-form"><h3>${visit.id ? 'Edit visit' : 'Add a visit'}</h3>
  <label>Date<input type="date" name="date" required value="${esc(visit.date)}"></label>
  <div class="check-fields">${checks.map(([id, label]) => `<label>${label}<select name="${id}">${options(fitOptions.map(item => [item, item]), visit.checks[id] || 'To try')}</select></label>`).join('')}</div>
  <label>Observations<textarea name="notes" rows="4" maxlength="5000">${esc(visit.notes)}</textarea></label>
  <label>What to try next<textarea name="next" rows="2" maxlength="2000">${esc(visit.next)}</textarea></label>
  <div class="actions"><button class="button" type="submit">Save visit</button><button type="button" class="button outline" data-cancel-visit>Cancel</button></div></form>`;
}

function numeric(name, label, max = 1000000, step = '0.01') {
  return `<label>${label}<input data-calc="${name}" inputmode="decimal" type="number" min="0" max="${max}" step="${step}" value="${esc(state.cost[name])}"></label>`;
}

function cost() {
  const car = byId.get(state.cost.vehicle) ?? vehicles[0];
  return `${heading('Cost to change', 'What would the switch cost?', 'Compare an eligible Ontario dealer trade with a private sale. Replace the reference price with an all-in cash quote before HST and licensing.')}
  <div class="cost-layout"><section class="detail-panel cost-inputs"><h2>Purchase inputs</h2>
    <label>Vehicle<select id="cost-vehicle">${options(vehicles.map(item => [item.id, `${item.name} ${item.trim}`]), car.id)}</select></label>
    <div class="field-grid">${numeric('price', 'Vehicle cash price, fees included ($)')}${numeric('tax', 'Ontario HST (%)', 100)}${numeric('trade', 'Eligible dealer trade allowance ($)')}${numeric('privateSale', 'Net private-sale proceeds ($)')}${numeric('loan', 'Outstanding loan payoff ($)')}${numeric('licensing', 'Non-taxed licensing or extra costs ($)')}</div>
    <button class="text-button" type="button" data-reset-price>Use ${referencePrice(car)} reference price</button>
    <p class="fine">${car.priceBasis}</p>
    <p class="fine">Enter your own trade allowance, private-sale proceeds and any loan payout. These figures stay in this browser.</p>
    </section>
    <section class="detail-panel results"><h2>Your two scenarios</h2><div id="cost-result" aria-live="polite"></div></section>
  </div>
  <section class="collection detail-panel"><label class="control-inline"><input id="fuel-toggle" type="checkbox" ${state.cost.showFuel ? 'checked' : ''}> Compare annual fuel cost</label>
    ${state.cost.showFuel ? `<div class="field-grid fuel-inputs">${numeric('km', 'Annual distance (km)', 500000, '1')}${numeric('fuelPrice', 'Fuel price ($/L)', 20)}</div><div id="fuel-result"></div>` : ''}</section>
  <p class="fine">Sources <a href="https://www.omvic.ca/buying/your-rights/all-in-price-advertising/">Ontario all-in pricing</a> · <a href="https://canadabuys.canada.ca/en/buyer-s-portal/buyer-s-guide/plan/financial-considerations/taxes-and-duties">Eligible trade-in tax treatment</a> · <a href="https://www.canada.ca/en/revenue-agency/services/tax/businesses/topics/gst-hst-businesses/charge-collect-which-rate.html">CRA tax rates</a></p>`;
}

function refreshCost() {
  const output = document.querySelector('#cost-result');
  if (!output) return;
  const {price, trade, privateSale, tax, loan, licensing, km, fuelPrice} = state.cost;
  const fields = [...document.querySelectorAll('[data-calc]')];
  if (fields.filter(input => !['km', 'fuelPrice'].includes(input.dataset.calc)).some(input => input.value === '' || !input.validity.valid)) {
    output.innerHTML = '<p class="empty">Enter valid non-negative amounts for all purchase inputs.</p>';
  } else {
    const rate = tax / 100;
    const baseWithTrade = Math.max(0, price - trade);
    const tradeHst = Math.round(baseWithTrade * rate * 100) / 100;
    const privateHst = Math.round(price * rate * 100) / 100;
    const savings = privateHst - tradeHst;
    const tradeNet = price - trade + tradeHst + loan + licensing;
    const privateNet = price + privateHst - privateSale + loan + licensing;
    output.innerHTML = `<div class="result-grid">
      <div><span>Dealer trade</span><strong data-total="trade">${cents.format(tradeNet)}</strong><small>HST ${cents.format(tradeHst)}</small></div>
      <div><span>Private sale</span><strong data-total="private">${cents.format(privateNet)}</strong><small>HST ${cents.format(privateHst)}</small></div></div>
    <dl><div><dt>HST saved by eligible trade</dt><dd data-total="savings">${cents.format(savings)}</dd></div>
    <div><dt>Private proceeds to match trade</dt><dd data-total="break-even">${cents.format(trade + savings)}</dd></div></dl>
    <p class="fine">Net cash estimates include the loan payoff entered above. Private-sale proceeds are applied after calculating vehicle HST.</p>`;
  }
  const fuel = document.querySelector('#fuel-result');
  if (!fuel) return;
  if (fields.filter(input => ['km', 'fuelPrice'].includes(input.dataset.calc)).some(input => input.value === '' || !input.validity.valid)) {
    fuel.innerHTML = '<p class="empty">Enter valid annual distance and fuel price.</p>';
    return;
  }
  const active = vehicles.filter(car => state.shortlist.includes(car.id));
  fuel.innerHTML = active.length ? `<dl class="fuel-values">${active.map(car => `<div><dt>${car.name} <small>${car.fuel.toFixed(1)} L/100 km${car.provisional ? ' · provisional' : ''}</small></dt><dd>${money.format(km / 100 * car.fuel * fuelPrice)}/yr</dd></div>`).join('')}</dl>` : '<p class="empty">Add vehicles to the shortlist to estimate their annual fuel cost.</p>';
}


function logActivity() {
  const localized = new Intl.DateTimeFormat('en-CA', {dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/Toronto'});
  if (!activity.length) return '<p class="empty">Shortlist changes made here will appear as you shop.</p>';
  return `<ol class="log-timeline">
    ${activity.map(({at, vehicle, selected}) => {
      const car = byId.get(vehicle);
      if (!car) return '';
      const when = localized.format(new Date(at));
      return `<li><div class="log-meta"><span class="tag ${selected ? 'eligible' : 'excluded'}">${selected ? 'Added' : 'Removed'}</span><time datetime="${esc(at)}">${esc(when)}</time></div>
        <h3><a href="#vehicle/${car.id}">${esc([car.make, car.name, car.trim].filter((value, index) => index !== 0 || value !== car.name).join(' '))}</a></h3></li>`;
    }).join('')}</ol>`;
}

function researchLog() {
  const {questions, history} = window.carResearchLog;
  return `${heading('Research log', 'How the shortlist evolved', 'Canadian trim questions and the equipment behind the shortlist.')}
    <div class="journal-layout">
      <section>
        <div class="section-heading"><h2>Questions we answered</h2></div>
        <div class="log-questions">${questions.map(item => `<details class="log-entry">
          <summary>${esc(item.question)}</summary>
          <p class="fine">${esc(item.label)}</p>
          <p>${esc(item.answer)}</p>
          ${item.link ? `<p><a href="${esc(item.link[1])}">${esc(item.link[0])}</a></p>` : ''}
        </details>`).join('')}</div>
      </section>
      <section class="detail-panel">
        <h2>Shortlist history</h2>
        <h3 class="collection">Changes on this device</h3>
        <div id="recent-shortlist" aria-live="polite">${logActivity()}</div>
        <h3 class="collection">Model and equipment notes</h3>
        <ol class="log-timeline">${history.map(item => `<li><div class="log-meta">
          <span class="tag ${item.kind === 'Added' ? 'eligible' : ['Removed', 'Screened out'].includes(item.kind) ? 'excluded' : 'research'}">${esc(item.kind)}</span>
          ${item.date ? `<time datetime="${item.date}">${dateText(item.date)}</time>` : ''}
          </div><h3>${esc(item.vehicle)}</h3><p>${esc(item.detail)}</p>
          ${item.source ? `<p class="fine"><a href="${esc(item.source[1])}">${esc(item.source[0])}</a></p>` : ''}</li>`).join('')}</ol>
      </section>
    </div>`;
}

function sources() {
  return `${heading('Research', 'Sources and dates', 'Canadian manufacturer information is used where available. Dealer cash examples, secondary specifications and items still to verify are identified on each profile.')}
  <p>Research checked ${dateText(checked)}. The journal records actual sit-ins and later visits separately from equipment research.</p>
  <div class="source-grid">${vehicles.map(car => `<section class="detail-panel"><h2><a href="#vehicle/${car.id}">${car.name}</a></h2><ul class="source-links">${car.sources.map(([label, url]) => `<li><a href="${url}">${label}</a></li>`).join('')}</ul></section>`).join('')}</div>`;
}

function route() {
  const [page, id, section] = (location.hash.slice(1) || 'shortlist').split('/');
  return {page, id, section};
}

function render(focus = false) {
  const {page, id} = route();
  let active = page;
  if (page === 'vehicle' && byId.has(id)) {
    main.innerHTML = profile(byId.get(id));
    active = 'shortlist';
  } else if (page === 'compare') main.innerHTML = compare();
  else if (page === 'journal') main.innerHTML = journal();
  else if (page === 'cost') main.innerHTML = cost();
  else if (page === 'sources') main.innerHTML = sources();
  else if (page === 'log') main.innerHTML = researchLog();
  else {
    main.innerHTML = home();
    active = 'shortlist';
  }
  for (const link of document.querySelectorAll('[data-nav]')) {
    if (link.dataset.nav === active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  refreshCost();
  if (focus) {
    const section = route().section === 'cabin' && document.querySelector('#cabin');
    if (section) {
      section.focus({preventScroll: true});
      section.scrollIntoView();
    } else {
      main.focus({preventScroll: true});
      window.scrollTo(0, 0);
    }
  }
}

function navigate(page) {
  const hash = `#${page}`;
  if (location.hash === hash) render(true);
  else location.hash = hash;
}

function openForm(visit) {
  editVisit = visit;
  render();
  document.querySelector('#visit-form input')?.focus();
}

function exportNotes() {
  const file = new Blob([JSON.stringify({version: 1, visits: state.visits}, null, 2)], {type: 'application/json'});
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'next-car-journal.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify('Journal exported.');
}

async function importNotes(file) {
  if (!file) return;
  try {
    if (file.size > 1000000) throw new Error('Journal file is too large.');
    const payload = JSON.parse(await file.text());
    if (payload.version !== 1 || !Array.isArray(payload.visits)) throw new Error('Choose a journal export from The Next Car.');
    const imported = payload.visits.map(visit => {
      if (typeof visit.id !== 'string' || visit.id.length > 150 ||
          (visit.vehicle !== 'gr' && !byId.has(visit.vehicle)) ||
          !/^\d{4}-\d{2}-\d{2}$/.test(visit.date) || Number.isNaN(Date.parse(visit.date)) ||
          typeof visit.notes !== 'string' || visit.notes.length > 5000 ||
          typeof visit.next !== 'string' || visit.next.length > 2000 ||
          !visit.checks || typeof visit.checks !== 'object') throw new Error('The journal contains an invalid visit.');
      const validChecks = Object.fromEntries(checks.map(([id]) => [id, fitOptions.includes(visit.checks[id]) ? visit.checks[id] : 'To try']));
      return {id: visit.id, vehicle: visit.vehicle, date: visit.date, notes: visit.notes, next: visit.next, checks: validChecks};
    });
    if (!updateLocal({action: 'import', visits: imported})) return;
    render();
    notify('Journal imported to this browser. Existing entries were preserved.');
    window.alert('Journal imported to this browser. Existing entries were preserved.');
  } catch (error) {
    window.alert(`Could not import journal. ${error.message}`);
  }
}

main.addEventListener('click', async event => {
  const button = event.target.closest('button');
  if (!button) return;
  const data = button.dataset;

  if (data.cabinCar) {
    showCabinPhoto(data.cabinCar, Number(data.cabinPhoto), button);
  } else if (data.list) {
    const wasSelected = state.shortlist.includes(data.list);
    button.disabled = true;
    const updated = updateLocal({action: 'shortlist', vehicle: data.list, selected: !wasSelected});
    button.disabled = false;
    if (!updated) return;
    render();
    main.querySelector(`[data-list="${data.list}"]`)?.focus();
    notify(wasSelected ? 'Vehicle removed from shortlist.' : 'Vehicle added to shortlist.');
  } else if (data.pair) {
    state.compared = data.pair === 'corolla' ? ['corolla', ...state.compared.filter(id => id !== 'corolla')].slice(0, 4) : ['corolla', data.pair];
    persist();
    navigate('compare');
  } else if (data.dimension !== undefined) {
    state.dimension = Number(data.dimension);
    render();
    document.querySelector(`[data-dimension="${data.dimension}"]`)?.focus();
  } else if (data.journal) {
    state.visitVehicle = data.journal;
    editVisit = null;
    navigate('journal');
  } else if (data.costVehicle) {
    state.cost.vehicle = data.costVehicle;
    state.cost.price = byId.get(data.costVehicle).price;
    persist();
    navigate('cost');
  } else if ('addVisit' in data) {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    openForm({date: localDate, checks: {}, notes: '', next: ''});
  } else if (data.edit) {
    openForm(state.visits.find(visit => visit.id === data.edit));
  } else if ('cancelVisit' in data) {
    editVisit = null;
    render();
    document.querySelector('[data-add-visit]')?.focus();
  } else if ('export' in data) exportNotes();
  else if ('import' in data) document.querySelector('#import-file').click();
  else if ('resetPrice' in data) {
    state.cost.price = byId.get(state.cost.vehicle).price;
    persist();
    render();
    document.querySelector('[data-reset-price]')?.focus();
  }
});

main.addEventListener('change', event => {
  const input = event.target;
  if (input.dataset.compared) {
    const id = input.dataset.compared;
    state.compared = input.checked ? [...state.compared, id] : state.compared.filter(item => item !== id);
    persist();
    render();
    document.querySelector(`[data-compared="${id}"]`)?.focus();
  } else if (input.id === 'differences') {
    state.differences = input.checked;
    render();
    document.querySelector('#differences')?.focus();
  } else if (input.id === 'journal-vehicle') {
    if (editVisit && !window.confirm('Discard changes to this visit?')) {
      input.value = state.visitVehicle;
      return;
    }
    state.visitVehicle = input.value;
    editVisit = null;
    render();
    document.querySelector('#journal-vehicle')?.focus();
  } else if (input.id === 'import-file') {
    importNotes(input.files[0]);
    input.value = '';
  } else if (input.id === 'cost-vehicle') {
    state.cost.vehicle = input.value;
    state.cost.price = byId.get(input.value).price;
    persist();
    render();
    document.querySelector('#cost-vehicle')?.focus();
  } else if (input.id === 'fuel-toggle') {
    state.cost.showFuel = input.checked;
    persist();
    render();
    document.querySelector('#fuel-toggle')?.focus();
  }
});

main.addEventListener('input', event => {
  const {dataset, value, validity} = event.target;
  if (!dataset.calc) return;
  if (validity.valid && value !== '') {
    state.cost[dataset.calc] = Number(value);
    persist();
  }
  refreshCost();
});

main.addEventListener('submit', async event => {
  if (event.target.id !== 'visit-form') return;
  event.preventDefault();
  const fields = new FormData(event.target);
  const id = editVisit.id || (crypto.randomUUID?.() ?? `visit-${Date.now()}-${Math.random()}`);
  const visit = {
    id, vehicle: state.visitVehicle, date: fields.get('date'),
    checks: Object.fromEntries(checks.map(([field]) => [field, fields.get(field)])),
    notes: fields.get('notes').trim(), next: fields.get('next').trim()
  };
  const submit = event.target.querySelector('button[type="submit"]');
  submit.disabled = true;
  const draft = editVisit;
  const updated = updateLocal({action: 'visit', visit, expected: draft.revision ?? 0});
  submit.disabled = false;
  if (!updated) return;
  if (editVisit === draft) editVisit = null;
  render();
  document.querySelector(`[data-edit="${id}"]`)?.focus();
  notify('Visit saved in this browser.');
});

document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});

window.addEventListener('hashchange', () => {
  if (cabinDialog.open) cabinDialog.close();
  render(true);
});
render(route().section === 'cabin');
