
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const el = (t, o = {}) => Object.assign(document.createElement(t), o);

  const sel = {
    root: '.app-root',
    filters: '.filters',
    grid: '.cards-grid',
    search: '.search-input',
    modalOv: '.modal-overlay',
    modalDlg: '.modal-dialog',
    modalTitle: '.modal-title',
    modalBody: '.modal-body',
    modalClose: '.modal-close'
  };

  const cfg = { debounce: 180, estH: 260, overscan: 2 };

  const root = $(sel.root) || document.body;
  const filtersWrap = $(sel.filters) || (root.appendChild(el('div', { className: sel.filters.slice(1) })), $(sel.filters));
  const grid = $(sel.grid) || (root.appendChild(el('div', { className: sel.grid.slice(1) })), $(sel.grid));
  const search = $(sel.search);
  const modalOv = $(sel.modalOv) || (document.body.appendChild(el('div', { className: sel.modalOv.slice(1) })), $(sel.modalOv));
  const modalDlg = $(sel.modalDlg) || (modalOv.appendChild(el('div', { className: sel.modalDlg.slice(1), role: 'dialog', 'aria-modal': 'true' })), $(sel.modalDlg));
  const modalTitle = $(sel.modalTitle) || (modalDlg.appendChild(el('h3', { className: sel.modalTitle.slice(1) })), $(sel.modalTitle));
  const modalBody = $(sel.modalBody) || (modalDlg.appendChild(el('div', { className: sel.modalBody.slice(1) })), $(sel.modalBody));
  const modalClose = $(sel.modalClose) || (modalDlg.appendChild(el('button', { className: sel.modalClose.slice(1), textContent: 'Закрыть' })), $(sel.modalClose));
  const filtersList = ['Все','Концерты','Театр','Мастер-классы','Спорт','Выставки'];
  let state = { items: [], filters: new Set(['Все']), q: '' };

  const mock = n => {
    const cats = ['Концерты','Театр','Мастер-классы','Спорт','Выставки'];
    const cities = ['Трир','Берлин','Гамбург','Кёльн','Мюнхен','Дюссельдорф'];
    return Array.from({length:n}).map((_,i)=>({
      id:i+1,
      title:`Событие ${i+1}`,
      city:cities[i%cities.length],
      date:`${(i%28)+1} дек`,
      category:cats[i%cats.length],
      image:null
    }));
  };

  const api = {
  async fetchEvents(url, params = {}) {
    const qs = new URLSearchParams(params).toString();
    const res = await fetch(`${url}?${qs}`);
    if (!res.ok) throw new Error('eror');
    return res.json();
  },
  async loadMock(n = 20) {
    return mock(n);
  },
  async loadAll() {
   
    const [mocked, remote] = await Promise.all([
      api.loadMock(10),
      api.fetchEvents('')
    ]);
    return [...mocked, ...remote];
  }
};


api.loadAll().then(items => {
  state.items = items;
  renderGrid(items); 
});