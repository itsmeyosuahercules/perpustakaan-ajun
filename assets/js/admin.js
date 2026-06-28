/**
 * ADMIN.JS — Panel admin (dashboard, buku, anggota)
 *
 * Konsep: CRUD UI dengan modal form.
 * Data dari mock JSON — nanti diganti API calls.
 */

let adminData = { books: [], members: [], loans: [] };

document.addEventListener('DOMContentLoaded', async () => {
  const page = document.querySelector('[data-admin-page]')?.dataset.adminPage;

  try {
    adminData = await App.fetchData('books');
  } catch (err) {
    App.toast('Gagal memuat data admin', 'error');
    return;
  }

  switch (page) {
    case 'dashboard':
      renderDashboard();
      break;
    case 'books':
      renderBooksTable();
      setupBookModal();
      break;
    case 'members':
      renderMembersTable();
      setupMemberModal();
      break;
  }
});

/* --- Dashboard --- */
function renderDashboard() {
  const { books, members, loans } = adminData;

  document.getElementById('statBooks').textContent = books.length;
  document.getElementById('statMembers').textContent = members.length;
  document.getElementById('statActiveLoans').textContent = loans.filter((l) => l.status === 'active').length;
  document.getElementById('statOverdue').textContent = loans.filter((l) => l.status === 'overdue').length;

  const recentLoans = document.getElementById('recentLoans');
  if (!recentLoans) return;

  const activeLoans = loans.filter((l) => l.status !== 'returned').slice(0, 5);

  recentLoans.innerHTML = activeLoans.length
    ? `<div class="table-wrapper"><table>
        <thead><tr><th>Anggota</th><th>Buku</th><th>Jatuh Tempo</th><th>Status</th></tr></thead>
        <tbody>${activeLoans.map((l) => `
          <tr>
            <td>${l.memberName}</td>
            <td>${l.bookTitle}</td>
            <td>${App.formatDate(l.dueDate)}</td>
            <td>${App.statusBadge(l.status)}</td>
          </tr>`).join('')}
        </tbody></table></div>`
    : '<p class="text-muted">Tidak ada peminjaman aktif.</p>';
}

/* --- Books CRUD --- */
function renderBooksTable() {
  const tbody = document.getElementById('booksTableBody');
  if (!tbody) return;

  tbody.innerHTML = adminData.books.map((book) => `
    <tr>
      <td>${book.id}</td>
      <td><strong>${book.title}</strong></td>
      <td>${book.author}</td>
      <td>${book.category}</td>
      <td>${book.available} / ${book.stock}</td>
      <td>${book.available > 0 ? App.statusBadge('available') : App.statusBadge('unavailable')}</td>
      <td>
        <button class="btn btn-sm btn-outline" onclick="editBook(${book.id})">Edit</button>
        <button class="btn btn-sm btn-danger" onclick="deleteBook(${book.id})">Hapus</button>
      </td>
    </tr>`).join('');
}

function setupBookModal() {
  document.getElementById('btnAddBook')?.addEventListener('click', () => {
    document.getElementById('bookForm').reset();
    document.getElementById('bookFormId').value = '';
    document.getElementById('bookModalTitle').textContent = 'Tambah Buku';
    openModal('bookModal');
  });

  document.getElementById('bookForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    saveBook(new FormData(e.target));
  });
}

function editBook(id) {
  const book = adminData.books.find((b) => b.id === id);
  if (!book) return;

  const form = document.getElementById('bookForm');
  form.querySelector('[name="id"]').value = book.id;
  form.querySelector('[name="title"]').value = book.title;
  form.querySelector('[name="author"]').value = book.author;
  form.querySelector('[name="isbn"]').value = book.isbn;
  form.querySelector('[name="category"]').value = book.category;
  form.querySelector('[name="publisher"]').value = book.publisher;
  form.querySelector('[name="year"]').value = book.year;
  form.querySelector('[name="stock"]').value = book.stock;

  document.getElementById('bookModalTitle').textContent = 'Edit Buku';
  openModal('bookModal');
}

function saveBook(formData) {
  const id = formData.get('id');
  const bookData = {
    title: formData.get('title'),
    author: formData.get('author'),
    isbn: formData.get('isbn'),
    category: formData.get('category'),
    publisher: formData.get('publisher'),
    year: parseInt(formData.get('year')),
    stock: parseInt(formData.get('stock')),
    available: parseInt(formData.get('stock')),
    cover: `https://picsum.photos/seed/${Date.now()}/300/400`,
    description: formData.get('description') || 'Belum ada deskripsi.',
  };

  if (id) {
    const index = adminData.books.findIndex((b) => b.id === parseInt(id));
    if (index !== -1) {
      bookData.id = parseInt(id);
      bookData.available = adminData.books[index].available;
      adminData.books[index] = { ...adminData.books[index], ...bookData };
    }
    App.toast('Buku berhasil diupdate!', 'success');
  } else {
    bookData.id = Date.now();
    adminData.books.push(bookData);
    App.toast('Buku berhasil ditambahkan!', 'success');
  }

  closeModal('bookModal');
  renderBooksTable();
}

function deleteBook(id) {
  if (!confirm('Yakin ingin menghapus buku ini?')) return;
  adminData.books = adminData.books.filter((b) => b.id !== id);
  renderBooksTable();
  App.toast('Buku dihapus', 'success');
}

/* --- Members CRUD --- */
function renderMembersTable() {
  const tbody = document.getElementById('membersTableBody');
  if (!tbody) return;

  tbody.innerHTML = adminData.members.map((member) => `
    <tr>
      <td>${member.id}</td>
      <td><strong>${member.name}</strong></td>
      <td>${member.email}</td>
      <td>${member.phone}</td>
      <td>${App.formatDate(member.joined)}</td>
      <td>${App.statusBadge(member.status)}</td>
      <td>
        <button class="btn btn-sm btn-outline" onclick="editMember(${member.id})">Edit</button>
      </td>
    </tr>`).join('');
}

function setupMemberModal() {
  document.getElementById('btnAddMember')?.addEventListener('click', () => {
    document.getElementById('memberForm').reset();
    document.getElementById('memberFormId').value = '';
    document.getElementById('memberModalTitle').textContent = 'Tambah Anggota';
    openModal('memberModal');
  });

  document.getElementById('memberForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    saveMember(new FormData(e.target));
  });
}

function editMember(id) {
  const member = adminData.members.find((m) => m.id === id);
  if (!member) return;

  const form = document.getElementById('memberForm');
  form.querySelector('[name="id"]').value = member.id;
  form.querySelector('[name="name"]').value = member.name;
  form.querySelector('[name="email"]').value = member.email;
  form.querySelector('[name="phone"]').value = member.phone;
  form.querySelector('[name="status"]').value = member.status;

  document.getElementById('memberModalTitle').textContent = 'Edit Anggota';
  openModal('memberModal');
}

function saveMember(formData) {
  const id = formData.get('id');
  const memberData = {
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
    status: formData.get('status'),
    joined: new Date().toISOString().split('T')[0],
  };

  if (id) {
    const index = adminData.members.findIndex((m) => m.id === parseInt(id));
    if (index !== -1) {
      memberData.id = parseInt(id);
      memberData.joined = adminData.members[index].joined;
      adminData.members[index] = { ...adminData.members[index], ...memberData };
    }
    App.toast('Anggota berhasil diupdate!', 'success');
  } else {
    memberData.id = Date.now();
    adminData.members.push(memberData);
    App.toast('Anggota berhasil ditambahkan!', 'success');
  }

  closeModal('memberModal');
  renderMembersTable();
}
