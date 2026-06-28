<?php
$pageTitle = 'Kelola Buku';
$adminPage = 'books';
$extraScripts = ['admin.js'];
require_once __DIR__ . '/../includes/header.php';
require_once __DIR__ . '/../includes/navbar.php';
?>

<div class="admin-layout" data-admin-page="books">
    <?php require_once __DIR__ . '/../includes/admin-sidebar.php'; ?>

    <main class="admin-content">
        <div class="page-header">
            <h1>Kelola Buku</h1>
            <button class="btn btn-accent" id="btnAddBook">+ Tambah Buku</button>
        </div>

        <div class="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Judul</th>
                        <th>Penulis</th>
                        <th>Kategori</th>
                        <th>Stok</th>
                        <th>Status</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody id="booksTableBody">
                    <tr><td colspan="7" class="text-center text-muted">Memuat data...</td></tr>
                </tbody>
            </table>
        </div>
    </main>
</div>

<!-- Modal Form Buku -->
<div class="modal-overlay" id="bookModal">
    <div class="modal">
        <div class="modal-header">
            <h3 id="bookModalTitle">Tambah Buku</h3>
            <button class="modal-close">&times;</button>
        </div>
        <form id="bookForm">
            <div class="modal-body">
                <input type="hidden" name="id" id="bookFormId">
                <div class="form-group">
                    <label>Judul Buku</label>
                    <input type="text" name="title" required>
                </div>
                <div class="form-group">
                    <label>Penulis</label>
                    <input type="text" name="author" required>
                </div>
                <div class="form-group">
                    <label>ISBN</label>
                    <input type="text" name="isbn" required>
                </div>
                <div class="form-group">
                    <label>Kategori</label>
                    <select name="category" required>
                        <option value="Novel">Novel</option>
                        <option value="Teknologi">Teknologi</option>
                        <option value="Sejarah">Sejarah</option>
                        <option value="Pendidikan">Pendidikan</option>
                        <option value="Pengembangan Diri">Pengembangan Diri</option>
                        <option value="Sains">Sains</option>
                        <option value="Anak-anak">Anak-anak</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Penerbit</label>
                    <input type="text" name="publisher">
                </div>
                <div class="form-group">
                    <label>Tahun Terbit</label>
                    <input type="number" name="year" min="1900" max="2099" required>
                </div>
                <div class="form-group">
                    <label>Stok</label>
                    <input type="number" name="stock" min="0" required>
                </div>
                <div class="form-group">
                    <label>Deskripsi</label>
                    <textarea name="description"></textarea>
                </div>
            </div>
            <div class="modal-footer">
                <button type="button" class="btn btn-outline modal-close">Batal</button>
                <button type="submit" class="btn btn-primary">Simpan</button>
            </div>
        </form>
    </div>
</div>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>
