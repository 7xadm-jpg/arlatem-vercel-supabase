const refs = {
  preloader: document.getElementById('preloader'),
  header: document.getElementById('siteHeader'),
  menuToggle: document.getElementById('menuToggle'),
  nav: document.getElementById('mainNav'),
  productGrid: document.getElementById('productGridFull'),
  resultsInfo: document.getElementById('catalogResultsInfo'),
  activeFilters: document.getElementById('activeFiltersPage'),
  paginationWrap: document.getElementById('paginationWrap'),
  search: document.getElementById('catalogSearchPage'),
  clearFilters: document.getElementById('clearFiltersPage'),
  filterCategory: document.getElementById('filterCategoryPage'),
  filterBrand: document.getElementById('filterBrandPage'),
  filterMontadora: document.getElementById('filterMontadoraPage'),
  filterAvailability: document.getElementById('filterAvailabilityPage'),
  productModal: document.getElementById('productModal'),
  modalBody: document.getElementById('modalBody'),
  modalTitle: document.getElementById('modalTitle'),
  closeModal: document.getElementById('closeModal')
};

const state = {
  content: null,
  products: [],
  search: '',
  category: '',
  brand: '',
  montadora: '',
  availability: '',
  page: 1,
  perPage: 12
};

const SEO_LOCKED = Boolean(window.__CATEGORY_SEO_LOCK__);

const ICONS = {
  pump: '<svg viewBox="0 0 24 24"><path d="M6 8h8a4 4 0 0 1 4 4v4h-2v-4a2 2 0 0 0-2-2H6v6H4V7a3 3 0 0 1 3-3h3v2H7a1 1 0 0 0-1 1v1Zm4 4h3l2 2v5H8v-5l2-2Z"/></svg>',
  sensor: '<svg viewBox="0 0 24 24"><path d="M11 2h2v7h-2V2Zm0 13h2v7h-2v-7ZM2 11h7v2H2v-2Zm13 0h7v2h-7v-2ZM5.64 4.22l1.41-1.41 4.95 4.95-1.41 1.41-4.95-4.95Zm7.36 7.36 1.41-1.41 4.95 4.95-1.41 1.41L13 11.58ZM4.22 18.36l4.95-4.95 1.41 1.41-4.95 4.95-1.41-1.41Zm9.78-9.78 4.95-4.95 1.41 1.41-4.95 4.95L14 8.58Z"/></svg>',
  grid: '<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6V6Zm2 2v8h8V8H8Zm1 1h2v2H9V9Zm4 0h2v2h-2V9ZM9 13h2v2H9v-2Zm4 0h2v2h-2v-2Z"/></svg>',
  doser: '<svg viewBox="0 0 24 24"><path d="M10 3h4v5h-4V3Zm-4 7h12l-1 10H7L6 10Zm3 2v6h2v-6H9Zm4 0v6h2v-6h-2Z"/></svg>',
  filter: '<svg viewBox="0 0 24 24"><path d="M5 4h14l-5 7v7l-4 2v-9L5 4Z"/></svg>',
  chip: '<svg viewBox="0 0 24 24"><path d="M7 7h10v10H7V7Zm-4 4h2v2H3v-2Zm16 0h2v2h-2v-2ZM11 3h2v2h-2V3Zm0 16h2v2h-2v-2ZM9 9h6v6H9V9Z"/></svg>',
  cable: '<svg viewBox="0 0 24 24"><path d="M7 6a3 3 0 1 1 2.83 4H10a3 3 0 0 1-3-4Zm10 8a3 3 0 1 1-2.83 4H14a3 3 0 0 1 3-4ZM8 9h8a3 3 0 0 1 0 6H8V9Zm2 2v2h6a1 1 0 0 0 0-2h-6Z"/></svg>',
  tank: '<svg viewBox="0 0 24 24"><path d="M7 4h10l1 4v9a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V8l1-4Zm2 2-.5 2h7L15 6H9Zm1 5h4v6h-4v-6Z"/></svg>',
  pipe: '<svg viewBox="0 0 24 24"><path d="M6 5h3v3H6V5Zm9 0h3v3h-3V5ZM7.5 6.5h4A3.5 3.5 0 0 1 15 10v4a2.5 2.5 0 1 0 5 0V11h2v3a4.5 4.5 0 1 1-9 0v-4a1.5 1.5 0 0 0-1.5-1.5h-4v-2Z"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M5 10h6V5h2v5h6v2h-6v7h-2v-7H5v-2Z"/></svg>',
  repair: '<svg viewBox="0 0 24 24"><path d="M20.71 7.04 16.96 3.3a1 1 0 0 0-1.41 0l-2.27 2.27 5.15 5.15 2.28-2.27a1 1 0 0 0 0-1.41ZM12.57 6.29 4 14.86V20h5.14l8.57-8.57-5.14-5.14Z"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 3 4 7v5c0 5 3.4 9.74 8 11 4.6-1.26 8-6 8-11V7l-8-4Zm0 2.18L18 8v4c0 3.82-2.33 7.46-6 8.82C8.33 19.46 6 15.82 6 12V8l6-2.82Z"/></svg>'
};

function iconMarkup(key) {
  return ICONS[key] || ICONS.shield;
}

function productImage(product) {
  if (product.image) return product.image;
  const colorMap = {
    'Bombas ARLA': ['#0b5ed7', '#2ecc71'],
    'Sensores NOx': ['#123a74', '#0b5ed7'],
    'Catalisadores': ['#0b5ed7', '#0d8e61'],
    'Dosadores': ['#1f6fe5', '#34d67d'],
    'Filtros': ['#3b82f6', '#2ecc71'],
    'Módulos': ['#0f3d91', '#20c997'],
    'Chicotes': ['#214e9a', '#2ecc71'],
    'Reservatórios': ['#0a69cc', '#4ade80'],
    'Tubulações': ['#0e57c7', '#2dbf74'],
    'Peças Pneumáticas': ['#1d4ed8', '#10b981'],
    'Kits de Reparo': ['#2563eb', '#22c55e'],
    'Acessórios': ['#0b5ed7', '#44c767']
  };
  const [start, end] = colorMap[product.category] || ['#0b5ed7', '#2ecc71'];
  const category = String(product.category || '').replace(/&/g, '&amp;');
  const name = String(product.name || '').slice(0, 28).replace(/&/g, '&amp;');
  const brand = String(product.brand || '').replace(/&/g, '&amp;');
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 440">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${start}"/>
          <stop offset="100%" stop-color="${end}"/>
        </linearGradient>
      </defs>
      <rect width="640" height="440" rx="30" fill="url(#g)"/>
      <circle cx="540" cy="90" r="82" fill="rgba(255,255,255,0.12)"/>
      <circle cx="100" cy="360" r="96" fill="rgba(255,255,255,0.08)"/>
      <rect x="44" y="54" width="552" height="332" rx="26" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.18)"/>
      <rect x="92" y="124" width="240" height="140" rx="24" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.18)"/>
      <circle cx="175" cy="194" r="42" fill="rgba(255,255,255,0.9)"/>
      <circle cx="175" cy="194" r="24" fill="${start}"/>
      <rect x="240" y="164" width="210" height="18" rx="9" fill="rgba(255,255,255,0.84)"/>
      <rect x="240" y="194" width="160" height="14" rx="7" fill="rgba(255,255,255,0.48)"/>
      <text x="92" y="94" fill="white" font-size="28" font-family="Inter, Arial, sans-serif" font-weight="700">${category}</text>
      <text x="92" y="350" fill="white" font-size="20" font-family="Inter, Arial, sans-serif" opacity="0.92">${brand}</text>
      <text x="92" y="378" fill="white" font-size="18" font-family="Inter, Arial, sans-serif" opacity="0.74">${name}</text>
    </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const siteQuoteNumber = '5531994677779';
const siteQuoteMessage = 'Olá, vi o site e gostaria de um orçamento de peças.';

const { categoryTag, link: whatsAppLink } = window.ArlaWhatsApp;

function buildWhatsAppLink(message, tag, phone = state.content?.settings?.whatsappNumber) {
  return whatsAppLink(message, phone, tag);
}

function catalogQuoteTag() {
  const pathCategory = window.location.pathname.split('/').filter(Boolean)[0];
  return categoryTag(state.category || pathCategory) || (state.category ? '#AT3' : '#AT2');
}

function updateQuoteLinks() {
  const tag = catalogQuoteTag();
  const href = buildWhatsAppLink(siteQuoteMessage, tag, siteQuoteNumber);
  ['navWhatsapp', 'contactWhatsapp', 'footerWhatsapp', 'floatingWhatsapp'].forEach((id) => {
    const element = document.getElementById(id);
    if (!element) return;
    element.href = href;
    element.target = '_blank';
    element.rel = 'noopener noreferrer';
  });
}

function normalizeSocialUrl(value, platform) {
  const raw = String(value || '').trim();
  if (!raw || raw === '#') return '#';
  if (raw.startsWith('http://') || raw.startsWith('https://')) return raw;
  const username = raw.replace(/^@/, '');
  if (platform === 'instagram') return `https://www.instagram.com/${username}/`;
  if (platform === 'facebook') return `https://www.facebook.com/${username}`;
  return raw;
}

const { slugify } = window.ArlaSlug;

function getCategoryNames() {
  const fromContent = (state.content?.categories || []).map((item) => item.name).filter(Boolean);
  const fromProducts = state.products.map((product) => product.category).filter(Boolean);
  return [...new Set([...fromContent, ...fromProducts])];
}

function getCategoryFromSlug(slug) {
  const cleanSlug = slugify(slug);
  return getCategoryNames().find((name) => slugify(name) === cleanSlug) || '';
}

function getPathSlug() {
  if (window.__CATEGORY_SLUG__) return window.__CATEGORY_SLUG__;

  const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (!path || path === 'catalogo' || path === 'catalogo.html') return '';

  const segments = path.split('/').filter(Boolean);
  if (segments.length === 1 && !segments[0].includes('.')) {
    return segments[0];
  }

  return '';
}

function getCatalogUrlForCategory(categoryName) {
  return categoryName ? `/${slugify(categoryName)}/` : '/catalogo/';
}

function updateCatalogUrl() {
  const searchQuery = String(state.search || '').trim();
  const target = state.category
    ? getCatalogUrlForCategory(state.category)
    : searchQuery
      ? `/catalogo/?q=${encodeURIComponent(searchQuery)}`
      : '/catalogo/';
  const current = `${window.location.pathname}${window.location.search}`;
  if (current !== target) {
    window.history.replaceState({}, '', target);
  }
}

function updateCatalogSeo(force = false) {
  if (SEO_LOCKED && !force) return;

  const baseTitle = 'Catálogo de Peças para ARLA 32 e SCR | ARLATEM';
  const baseDescription = 'Veja o catálogo completo de peças para ARLA 32, sensores NOx, bombas dosadoras, módulos, filtros e catalisadores para linha pesada. Solicite orçamento rápido com a ARLATEM.';

  const title = state.category
    ? `${state.category} | Catálogo de Peças ARLATEM`
    : baseTitle;

  const description = state.category
    ? `Veja produtos da categoria ${state.category} no catálogo da ARLATEM. Peças para ARLA 32, sistema SCR e pós-tratamento diesel com atendimento rápido.`
    : baseDescription;

  document.title = title;

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) metaDescription.setAttribute('content', description);

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', `https://www.arlatem.com.br${getCatalogUrlForCategory(state.category)}`);

  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute('content', `https://www.arlatem.com.br${getCatalogUrlForCategory(state.category)}`);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', title);

  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.setAttribute('content', description);

  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) twitterTitle.setAttribute('content', title);

  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (twitterDescription) twitterDescription.setAttribute('content', description);
}

async function loadData() {
  if (!window.ARLATEM_DATA) {
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = '/fallback-data.js?v=20260813-final2';
      script.onload = resolve;
      script.onerror = () => reject(new Error('Dados de seguranca nao carregados'));
      document.head.appendChild(script);
    });
  }
  const safePayload = await window.ARLATEM_DATA.load();
  state.content = safePayload.data;
  state.products = safePayload.data.products || [];

  const safeParams = new URLSearchParams(window.location.search);
  state.search = String(safeParams.get('q') || '').trim();
  const safeCategorySlug = getPathSlug();
  if (safeCategorySlug) state.category = getCategoryFromSlug(safeCategorySlug);
  renderAll();
  return;

  let payload;
  try {
    const response = await fetch('/api/content', { cache: 'no-store' });
    if (!response.ok) throw new Error(`API indisponivel (${response.status})`);
    payload = await response.json();
    if (!payload.ok || !payload.data) throw new Error('Resposta invalida da API');
  } catch (error) {
    console.warn('Usando conteudo de seguranca:', error.message);
    const fallbackResponse = await fetch('/data/default-content.json', { cache: 'no-store' });
    if (!fallbackResponse.ok) throw new Error('Conteudo de seguranca indisponivel');
    payload = { ok: true, data: await fallbackResponse.json() };
  }
  if (!payload.ok) throw new Error('Falha ao carregar conteúdo');

  state.content = payload.data;
  state.products = payload.data.products || [];

  const params = new URLSearchParams(window.location.search);
  state.search = String(params.get('q') || '').trim();

  const categorySlugFromPath = getPathSlug();

  if (categorySlugFromPath) {
    state.category = getCategoryFromSlug(categorySlugFromPath);
  }

  renderAll();
  updateCatalogUrl();
  updateCatalogSeo();
}

function renderAll() {
  renderBrand();
  renderHeroStats();
  renderFilters();
  renderProducts();
  setupMisc();
}

function renderBrand() {
  const { settings } = state.content;
  const footerBrandName = document.getElementById('footerBrandName');
  if (footerBrandName) footerBrandName.textContent = settings.siteName;
}

function renderHeroStats() {
  const categoryData = (state.content?.categories || []).find((item) => item.name === state.category);
  const categoryProducts = state.category
    ? state.products.filter((product) => product.category === state.category)
    : state.products;
  const isCategoryPage = Boolean(state.category);

  document.body.classList.toggle('category-page', isCategoryPage);
  document.getElementById('catalogPageHero')?.classList.toggle('category-view', isCategoryPage);
  const totalProductsHero = document.getElementById('totalProductsHero');
  const productsHeroLabel = document.getElementById('productsHeroLabel');
  if (totalProductsHero) totalProductsHero.textContent = categoryProducts.length;
  if (productsHeroLabel) {
    productsHeroLabel.textContent = isCategoryPage
      ? `Produto${categoryProducts.length === 1 ? '' : 's'} nesta categoria`
      : 'Produtos cadastrados';
  }

  const categoriesTotal = [...new Set(state.products.map((product) => product.category).filter(Boolean))].length;
  const totalCategoriesHero = document.getElementById('totalCategoriesHero');
  if (totalCategoriesHero) totalCategoriesHero.textContent = isCategoryPage ? 'Técnico' : categoriesTotal;
  const categoriesHeroLabel = document.getElementById('categoriesHeroLabel');
  if (categoriesHeroLabel) categoriesHeroLabel.textContent = isCategoryPage ? 'Suporte especializado' : 'Categorias';
  const supportHeroValue = document.getElementById('supportHeroValue');
  if (supportHeroValue) supportHeroValue.textContent = isCategoryPage ? 'Brasil' : 'WhatsApp';
  const supportHeroLabel = document.getElementById('supportHeroLabel');
  if (supportHeroLabel) supportHeroLabel.textContent = isCategoryPage ? 'Atendimento nacional' : 'Atendimento rápido';

  const title = document.getElementById('catalogPageTitle');
  const description = document.getElementById('catalogPageDescription');
  const kicker = document.getElementById('catalogPageKicker');
  const context = document.getElementById('categoryContext');
  const breadcrumbWrap = document.getElementById('categoryBreadcrumbWrap');
  const breadcrumb = document.getElementById('categoryBreadcrumb');

  if (isCategoryPage) {
    if (kicker) kicker.textContent = 'Categoria de peças';
    if (title) title.textContent = state.category;
    const categoryDescription = String(categoryData?.description || '').replace(/[.\s]+$/, '');
    if (description) description.textContent = categoryDescription
      ? `${categoryDescription}. Encontre aplicações para ARLA 32, sistema SCR e linha pesada com suporte especializado.`
      : `Peças da categoria ${state.category} para ARLA 32, sistema SCR e linha pesada com suporte especializado.`;
    if (context) context.hidden = false;
    if (breadcrumbWrap) breadcrumbWrap.hidden = false;
    if (breadcrumb) breadcrumb.textContent = state.category;
  } else {
    if (kicker) kicker.textContent = 'Catálogo completo';
    if (title) title.textContent = 'Veja todas as peças em um só lugar';
    if (description) description.textContent = 'Pesquise, filtre e navegue pelo catálogo completo da ARLATEM para encontrar a peça certa em segundos.';
    if (context) context.hidden = true;
    if (breadcrumbWrap) breadcrumbWrap.hidden = true;
  }
}

function uniqueValues(field) {
  return [...new Set(state.products.map((product) => product[field]).filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b), 'pt-BR'));
}

function fillSelect(select, values, firstLabel = 'Todas') {
  if (!select) return;
  select.innerHTML = `<option value="">${firstLabel}</option>`;
  values.forEach((value) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

function renderFilters() {
  fillSelect(refs.filterCategory, uniqueValues('category'));
  fillSelect(refs.filterBrand, uniqueValues('brand'));
  fillSelect(refs.filterMontadora, uniqueValues('montadora'));
  fillSelect(refs.filterAvailability, uniqueValues('availability'));

  if (refs.search) refs.search.value = state.search;
  if (refs.filterCategory) refs.filterCategory.value = state.category;
  if (refs.filterBrand) refs.filterBrand.value = state.brand;
  if (refs.filterMontadora) refs.filterMontadora.value = state.montadora;
  if (refs.filterAvailability) refs.filterAvailability.value = state.availability;
}

function getFilteredProducts() {
  return state.products.filter((product) => {
    const haystack = [
      product.name,
      product.code,
      product.brand,
      product.compatibility,
      product.category,
      product.model,
      product.montadora,
      product.year,
      product.motor,
      product.manufacturer,
      product.availability,
      ...(product.tags || [])
    ].join(' ').toLowerCase();

    const searchMatch = !state.search || haystack.includes(state.search.toLowerCase());
    const categoryMatch = !state.category || product.category === state.category;
    const brandMatch = !state.brand || product.brand === state.brand;
    const montadoraMatch = !state.montadora || product.montadora === state.montadora;
    const availabilityMatch = !state.availability || product.availability === state.availability;

    return searchMatch && categoryMatch && brandMatch && montadoraMatch && availabilityMatch;
  });
}

function renderProducts() {
  updateQuoteLinks();
  const filtered = getFilteredProducts();
  const totalPages = Math.max(1, Math.ceil(filtered.length / state.perPage));
  if (state.page > totalPages) state.page = totalPages;

  const start = (state.page - 1) * state.perPage;
  const pageItems = filtered.slice(start, start + state.perPage);

  refs.productGrid.classList.toggle('single-result', pageItems.length === 1);

  refs.resultsInfo.textContent = `${filtered.length} produto${filtered.length === 1 ? '' : 's'} encontrados`;
  renderActiveFilters();

  if (!pageItems.length) {
    const emptyTitle = state.category ? `${state.category}: catálogo em atualização` : 'Nenhum produto encontrado';
    const emptyText = state.category
      ? `Ainda não há um item publicado nesta categoria. Nossa equipe pode localizar a peça por código, veículo ou aplicação.`
      : 'Tente ajustar os filtros ou falar com nossa equipe no WhatsApp.';
    refs.productGrid.innerHTML = `
      <div class="no-results catalog-empty-state">
        <span class="empty-kicker">Atendimento sob consulta</span>
        <h3>${emptyTitle}</h3>
        <p>${emptyText}</p>
        <a class="btn btn-primary" href="${buildWhatsAppLink(`Olá! Preciso de ajuda para localizar uma peça da categoria ${state.category || 'do catálogo'}.`, catalogQuoteTag())}" target="_blank" rel="noopener noreferrer">Localizar uma peça</a>
      </div>
    `;
    refs.paginationWrap.innerHTML = '';
    return;
  }

  refs.productGrid.innerHTML = pageItems.map((product) => `
    <article class="product-card reveal visible">
      <div class="product-media">
        <img src="${productImage(product)}" alt="${product.name}" loading="lazy" />
        <span class="product-badge">${product.availability || 'Consulte'}</span>
      </div>
      <div class="product-body">
        <div class="product-heading-line">
          <span class="product-kicker">${product.category || 'Peça para sistema SCR'}</span>
          <span class="product-code-badge">${product.code || 'Consulte'}</span>
        </div>
        <h3>${product.name}</h3>
        <div class="product-specs">
          <div class="product-spec"><span>Marca</span><strong>${product.brand || '-'}</strong></div>
          <div class="product-spec product-spec-wide"><span>Aplicação</span><strong>${product.compatibility || '-'}</strong></div>
        </div>
        <div class="product-tags">
          ${(product.tags || []).map((tag) => `<span class="tag-pill">${tag}</span>`).join('')}
        </div>
        <div class="product-actions">
          <button class="btn-card details-trigger" data-id="${product.id}">Detalhes da peça</button>
          <a class="btn-card primary" href="${buildWhatsAppLink(`Olá! Quero solicitar orçamento para ${product.name} (${product.code || ''}).`, categoryTag(product.category) || catalogQuoteTag())}" target="_blank" rel="noopener noreferrer">Pedir orçamento</a>
        </div>
      </div>
    </article>
  `).join('');

  bindDetailButtons();
  renderPagination(totalPages);
}

function renderActiveFilters() {
  const filters = [];
  if (state.search) filters.push(`Busca: ${state.search}`);
  if (state.category) filters.push(`Categoria: ${state.category}`);
  if (state.brand) filters.push(`Marca: ${state.brand}`);
  if (state.montadora) filters.push(`Montadora: ${state.montadora}`);
  if (state.availability) filters.push(`Disponibilidade: ${state.availability}`);

  refs.activeFilters.innerHTML = filters.map((item) => `<span class="tag-pill">${item}</span>`).join('');
}

function renderPagination(totalPages) {
  if (totalPages <= 1) {
    refs.paginationWrap.innerHTML = '';
    return;
  }

  let buttons = '';
  for (let page = 1; page <= totalPages; page += 1) {
    buttons += `<button class="page-btn ${page === state.page ? 'active' : ''}" data-page="${page}">${page}</button>`;
  }

  refs.paginationWrap.innerHTML = `
    <div class="pagination-inner">
      <button class="page-nav-btn" id="prevPageBtn" ${state.page === 1 ? 'disabled' : ''}>Anterior</button>
      <div class="page-number-wrap">${buttons}</div>
      <button class="page-nav-btn" id="nextPageBtn" ${state.page === totalPages ? 'disabled' : ''}>Próxima</button>
    </div>
  `;

  document.querySelectorAll('.page-btn').forEach((button) => {
    button.addEventListener('click', () => {
      state.page = Number(button.dataset.page);
      renderProducts();
      window.scrollTo({ top: 280, behavior: 'smooth' });
    });
  });

  const prevBtn = document.getElementById('prevPageBtn');
  const nextBtn = document.getElementById('nextPageBtn');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (state.page > 1) {
        state.page -= 1;
        renderProducts();
        window.scrollTo({ top: 280, behavior: 'smooth' });
      }
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      state.page += 1;
      renderProducts();
      window.scrollTo({ top: 280, behavior: 'smooth' });
    });
  }
}

function openProductModal(productId) {
  const product = state.products.find((item) => String(item.id) === String(productId));
  if (!product) return;

  refs.modalTitle.textContent = product.name;
  refs.modalBody.innerHTML = `
    <div class="modal-grid">
      <div class="modal-image"><img src="${productImage(product)}" alt="${product.name}" /></div>
      <div class="modal-content">
        <p>${product.description || ''}</p>
        <div class="modal-specs">
          <div class="modal-spec"><span>Código</span><strong>${product.code || '-'}</strong></div>
          <div class="modal-spec"><span>Marca</span><strong>${product.brand || '-'}</strong></div>
          <div class="modal-spec"><span>Categoria</span><strong>${product.category || '-'}</strong></div>
          <div class="modal-spec"><span>Compatibilidade</span><strong>${product.compatibility || '-'}</strong></div>
          <div class="modal-spec"><span>Modelo</span><strong>${product.model || '-'}</strong></div>
          <div class="modal-spec"><span>Montadora</span><strong>${product.montadora || '-'}</strong></div>
          <div class="modal-spec"><span>Motor</span><strong>${product.motor || '-'}</strong></div>
          <div class="modal-spec"><span>Disponibilidade</span><strong>${product.availability || '-'}</strong></div>
          <div class="modal-spec"><span>Aplicações</span><strong>${product.applications || '-'}</strong></div>
          <div class="modal-spec"><span>Garantia</span><strong>${product.warranty || '-'}</strong></div>
        </div>
        <div class="product-tags">${(product.tags || []).map((tag) => `<span class="tag-pill">${tag}</span>`).join('')}</div>
        <div class="modal-actions">
          <a class="btn btn-primary" href="${buildWhatsAppLink(`Olá! Quero orçamento para ${product.name} (${product.code || ''}).`, categoryTag(product.category) || catalogQuoteTag())}" target="_blank" rel="noopener noreferrer">Solicitar orçamento</a>
          <a class="btn btn-secondary" href="/catalogo/">Continuar navegando</a>
        </div>
      </div>
    </div>
  `;

  if (refs.productModal && typeof refs.productModal.showModal === 'function') {
    refs.productModal.showModal();
  }
}

function bindDetailButtons() {
  document.querySelectorAll('.details-trigger').forEach((button) => {
    button.addEventListener('click', () => openProductModal(button.dataset.id));
  });
}

function setupMisc() {
  const { settings } = state.content;
  document.getElementById('currentYear').textContent = new Date().getFullYear();
  document.getElementById('contactWhatsapp').textContent = `WhatsApp: ${formatPhone(siteQuoteNumber)}`;

  const email = document.getElementById('contactEmail');
  email.textContent = settings.email;
  email.href = `mailto:${settings.email}`;

  document.getElementById('instagramLink').href = normalizeSocialUrl(settings.instagram, 'instagram');
  document.getElementById('facebookLink').href = normalizeSocialUrl(settings.facebook, 'facebook');
  document.getElementById('contactLocation').textContent = `${settings.location} • Atendimento em todo o Brasil`;
  document.getElementById('contactHours').textContent = settings.hours;
  document.getElementById('mapLocation').textContent = settings.location;
  document.getElementById('copyrightText').textContent = settings.copyrightText;
}

function formatPhone(number) {
  const digits = String(number || '').replace(/\D/g, '');
  if (digits.length >= 12) {
    return `(${digits.slice(2, 4)}) ${digits.slice(4, 9)}-${digits.slice(9, 13)}`;
  }
  return number || '(00) 00000-0000';
}

function resetFilters() {
  state.search = '';
  state.category = '';
  state.brand = '';
  state.montadora = '';
  state.availability = '';
  state.page = 1;

  refs.search.value = '';
  refs.filterCategory.value = '';
  refs.filterBrand.value = '';
  refs.filterMontadora.value = '';
  refs.filterAvailability.value = '';

  updateCatalogUrl();
  updateCatalogSeo(true);
  renderProducts();
}

function bindEvents() {
  if (refs.search) {
    refs.search.addEventListener('input', () => {
      state.search = refs.search.value.trim();
      state.page = 1;
      renderProducts();
    });
  }

  if (refs.filterCategory) {
    refs.filterCategory.addEventListener('change', () => {
      state.category = refs.filterCategory.value;
      state.page = 1;
      updateCatalogUrl();
      updateCatalogSeo(true);
      renderProducts();
    });
  }

  if (refs.filterBrand) {
    refs.filterBrand.addEventListener('change', () => {
      state.brand = refs.filterBrand.value;
      state.page = 1;
      renderProducts();
    });
  }

  if (refs.filterMontadora) {
    refs.filterMontadora.addEventListener('change', () => {
      state.montadora = refs.filterMontadora.value;
      state.page = 1;
      renderProducts();
    });
  }

  if (refs.filterAvailability) {
    refs.filterAvailability.addEventListener('change', () => {
      state.availability = refs.filterAvailability.value;
      state.page = 1;
      renderProducts();
    });
  }

  if (refs.clearFilters) {
    refs.clearFilters.addEventListener('click', resetFilters);
  }

  if (refs.menuToggle) {
    refs.menuToggle.addEventListener('click', () => document.body.classList.toggle('menu-open'));
  }

  if (refs.nav) {
    refs.nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => document.body.classList.remove('menu-open'));
    });
  }

  if (refs.closeModal) {
    refs.closeModal.addEventListener('click', () => refs.productModal.close());
  }

  if (refs.productModal) {
    refs.productModal.addEventListener('click', (event) => {
      const rect = refs.productModal.getBoundingClientRect();
      const inside = rect.top <= event.clientY && event.clientY <= rect.bottom && rect.left <= event.clientX && event.clientX <= rect.right;
      if (!inside) refs.productModal.close();
    });
  }

  window.addEventListener('scroll', () => {
    if (refs.header) refs.header.classList.toggle('scrolled', window.scrollY > 10);
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  try {
    bindEvents();
    await loadData();
  } catch (error) {
    console.error('Erro ao iniciar o catálogo:', error);
    if (refs.resultsInfo) refs.resultsInfo.textContent = 'Catálogo temporariamente indisponível. Atualize a página.';
  } finally {
    setTimeout(() => {
      if (refs.preloader) refs.preloader.classList.add('hidden');
    }, 300);
  }
});
