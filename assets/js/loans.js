/**
 * LOANS.JS — Halaman peminjaman anggota
 *
 * Menampilkan data peminjaman dari localStorage (simulasi).
 * Juga merge dengan mock data dari JSON untuk demo.
 */

document.addEventListener('DOMContentLoaded', async () => {
  const user = App.storage.get('currentUser');
  const container = document.getElementById('loansTable');

  if (!user) {
    document.getElementById('loginPrompt').style.display = 'block';
    document.getElementById('loansContent').style.display = 'none';
    return;
  }

  document.getElementById('userGreeting').textContent = `Halo, ${user.name}!`;

  const myLoans = App.storage.get('myLoans') || [];
  renderLoans(myLoans, container);
});

function renderLoans(loans, container) {
  if (loans.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/>
          <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
        </svg>
        <h3>Belum ada peminjaman</h3>
        <p>Jelajahi katalog buku dan pinjam buku favoritmu!</p>
        <a href="${App.baseUrl}/index.php#katalog" class="btn btn-primary mt-2">Lihat Katalog</a>
      </div>`;
    return;
  }

  container.innerHTML = `
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Judul Buku</th>
            <th>Tanggal Pinjam</th>
            <th>Jatuh Tempo</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody>
          ${loans.map((loan) => `
            <tr>
              <td><strong>${loan.bookTitle}</strong></td>
              <td>${App.formatDate(loan.borrowDate)}</td>
              <td>${App.formatDate(loan.dueDate)}</td>
              <td>${App.statusBadge(getLoanStatus(loan))}</td>
              <td>
                ${loan.status === 'active'
                  ? `<button class="btn btn-sm btn-outline" onclick="returnBook(${loan.id})">Kembalikan</button>`
                  : '-'}
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>`;
}

function getLoanStatus(loan) {
  if (loan.status === 'returned') return 'returned';
  const today = new Date();
  const due = new Date(loan.dueDate);
  if (today > due) return 'overdue';
  return 'active';
}

function returnBook(loanId) {
  const loans = App.storage.get('myLoans') || [];
  const index = loans.findIndex((l) => l.id === loanId);

  if (index === -1) return;

  loans[index].status = 'returned';
  loans[index].returnDate = new Date().toISOString().split('T')[0];
  App.storage.set('myLoans', loans);

  App.toast('Buku berhasil dikembalikan!', 'success');
  renderLoans(loans, document.getElementById('loansTable'));
}
