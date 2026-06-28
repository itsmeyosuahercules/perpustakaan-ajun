/**
 * CATALOG.JS — Halaman katalog buku (index.php)
 *
 * Konsep yang diajarkan:
 * - Fetch data async (Promise)
 * - DOM manipulation (createElement, innerHTML)
 * - Event listener (search, filter)
 * - Render ulang berdasarkan state
 */

let allBooks = [];
let filteredBooks = [];
let currentPage = 1;
const perPage = 8;

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const data = await App.fetchData('books');
    allBooks = data.books;
    filteredBooks = [...allBooks];

    populateCategoryFilter(data.categories);
    renderBooks();
    setupEventListeners();
  } catch (err) {
    document.getElementById('bookGrid').innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1">
        <h3>Gagal memuat data</h3>
        <p>${err.message}</p>
      </div>`;
  }
});

function populateCategoryFilter(categories) {
  const select = document.getElementById('filterCategory');
  if (!select) return;

  categories.forEach((cat) => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    select.appendChild(option);
  });
}

function setupEventListeners() {
  const searchInput = document.getElementById('searchInput');
  const filterCategory = document.getElementById('filterCategory');
  const filterAvailability = document.getElementById('filterAvailability');
  const heroSearch = document.getElementById('heroSearch');

  if (searchInput) {
    searchInput.addEventListener('input', App.debounce(applyFilters));
  }

  if (heroSearch) {
    heroSearch.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = e.target.querySelector('input').value;
      document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' });
      if (searchInput) searchInput.value = query;
      applyFilters();
    });
  }

  if (filterCategory) filterCategory.addEventListener('change', applyFilters);
  if (filterAvailability) filterAvailability.addEventListener('change', applyFilters);
}

function applyFilters() {
  const query = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const category = document.getElementById('filterCategory')?.value || '';
  const availability = document.getElementById('filterAvailability')?.value || '';

  filteredBooks = allBooks.filter((book) => {
    const matchSearch =
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.isbn.includes(query);

    const matchCategory = !category || book.category === category;

    const matchAvailability =
      !availability ||
      (availability === 'available' && book.available > 0) ||
      (availability === 'unavailable' && book.available === 0);

    return matchSearch && matchCategory && matchAvailability;
  });

  currentPage = 1;
  renderBooks();
}

function renderBooks() {
  const grid = document.getElementById('bookGrid');
  const countEl = document.getElementById('bookCount');
  if (!grid) return;

  const start = (currentPage - 1) * perPage;
  const pageBooks = filteredBooks.slice(start, start + perPage);

  if (countEl) {
    countEl.textContent = `${filteredBooks.length} buku ditemukan`;
  }

  if (pageBooks.length === 0) {
    grid.innerHTML = `
      <div class="empty-state" style="grid-column: 1/-1">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
        </svg>
        <h3>Tidak ada buku ditemukan</h3>
        <p>Coba ubah kata kunci pencarian atau filter kategori.</p>
      </div>`;
    renderPagination();
    return;
  }

  grid.innerHTML = pageBooks.map((book) => createBookCard(book)).join('');
  renderPagination();
}

function createBookCard(book) {
  const isAvailable = book.available > 0;
  return `
    <article class="book-card">
      <div class="book-cover">
        <img src="${book.cover}" alt="Cover ${book.title}" loading="lazy"
             onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
        <div class="book-cover-placeholder" style="display:none">📚</div>
        <span class="book-badge ${isAvailable ? '' : 'unavailable'}">
          ${isAvailable ? `${book.available} tersedia` : 'Habis'}
        </span>
      </div>
      <div class="book-info">
        <h3>${book.title}</h3>
        <p class="author">${book.author}</p>
        <div class="book-meta">
          <span class="book-category">${book.category}</span>
          <span>${book.year}</span>
        </div>
        <a href="${App.baseUrl}/detail.php?id=${book.id}" class="btn btn-primary btn-sm btn-block mt-2">
          Lihat Detail
        </a>
      </div>
    </article>`;
}

function renderPagination() {
  const container = document.getElementById('pagination');
  if (!container) return;

  const totalPages = Math.ceil(filteredBooks.length / perPage);
  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  let html = `<button ${currentPage === 1 ? 'disabled' : ''} onclick="goToPage(${currentPage - 1})">← Prev</button>`;

  for (let i = 1; i <= totalPages; i++) {
    html += `<button class="${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
  }

  html += `<button ${currentPage === totalPages ? 'disabled' : ''} onclick="goToPage(${currentPage + 1})">Next →</button>`;
  container.innerHTML = html;
}

function goToPage(page) {
  currentPage = page;
  renderBooks();
  document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' });
}
