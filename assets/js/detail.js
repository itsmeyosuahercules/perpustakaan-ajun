/**
 * DETAIL.JS — Halaman detail buku
 *
 * Konsep: baca query parameter (?id=1) lalu render data buku.
 */

document.addEventListener('DOMContentLoaded', async () => {
  const bookId = parseInt(App.getQueryParam('id'));
  const container = document.getElementById('bookDetail');

  if (!bookId) {
    container.innerHTML = '<div class="empty-state"><h3>ID buku tidak valid</h3></div>';
    return;
  }

  try {
    const data = await App.fetchData('books');
    const book = data.books.find((b) => b.id === bookId);

    if (!book) {
      container.innerHTML = '<div class="empty-state"><h3>Buku tidak ditemukan</h3></div>';
      return;
    }

    renderBookDetail(book);
  } catch (err) {
    container.innerHTML = `<div class="empty-state"><h3>Error</h3><p>${err.message}</p></div>`;
  }
});

function renderBookDetail(book) {
  const isAvailable = book.available > 0;
  document.title = `${book.title} — Perpustakaan Digital`;

  document.getElementById('bookDetail').innerHTML = `
    <div class="book-detail-grid">
      <div class="book-detail-cover">
        <img src="${book.cover}" alt="Cover ${book.title}"
             onerror="this.parentElement.innerHTML='<div style=\\'display:flex;align-items:center;justify-content:center;height:100%;font-size:4rem\\'>📚</div>'">
      </div>
      <div class="book-detail-info">
        <span class="book-category">${book.category}</span>
        <h1>${book.title}</h1>
        <p class="author-name">oleh ${book.author}</p>

        <div class="detail-meta">
          <div><dt>ISBN</dt><dd>${book.isbn}</dd></div>
          <div><dt>Penerbit</dt><dd>${book.publisher}</dd></div>
          <div><dt>Tahun Terbit</dt><dd>${book.year}</dd></div>
          <div><dt>Stok</dt><dd>${book.available} / ${book.stock} tersedia</dd></div>
        </div>

        <h3 class="mt-3">Sinopsis</h3>
        <p class="book-description">${book.description}</p>

        <div class="book-actions">
          <button class="btn btn-accent" id="btnBorrow" ${!isAvailable ? 'disabled' : ''}>
            ${isAvailable ? '📖 Pinjam Buku' : 'Stok Habis'}
          </button>
          <a href="${App.baseUrl}/index.php" class="btn btn-outline">← Kembali ke Katalog</a>
        </div>
      </div>
    </div>`;

  if (isAvailable) {
    document.getElementById('btnBorrow')?.addEventListener('click', () => handleBorrow(book));
  }
}

function handleBorrow(book) {
  const user = App.storage.get('currentUser');

  if (!user) {
    App.toast('Silakan login terlebih dahulu untuk meminjam buku', 'warning');
    setTimeout(() => {
      window.location.href = `${App.baseUrl}/login.php?redirect=detail.php?id=${book.id}`;
    }, 1500);
    return;
  }

  const loans = App.storage.get('myLoans') || [];
  const alreadyBorrowed = loans.some((l) => l.bookId === book.id && l.status === 'active');

  if (alreadyBorrowed) {
    App.toast('Anda sudah meminjam buku ini', 'warning');
    return;
  }

  const newLoan = {
    id: Date.now(),
    bookId: book.id,
    bookTitle: book.title,
    borrowDate: new Date().toISOString().split('T')[0],
    dueDate: getDueDate(14),
    status: 'active',
  };

  loans.push(newLoan);
  App.storage.set('myLoans', loans);

  App.toast(`Berhasil meminjam "${book.title}"!`, 'success');
  document.getElementById('btnBorrow').disabled = true;
  document.getElementById('btnBorrow').textContent = 'Sudah Dipinjam';
}

function getDueDate(days) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}
