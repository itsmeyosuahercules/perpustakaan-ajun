<?php
$pageTitle = 'Kelola Anggota';
$adminPage = 'members';
$extraScripts = ['admin.js'];
require_once __DIR__ . '/../includes/header.php';
require_once __DIR__ . '/../includes/navbar.php';
?>

<div class="admin-layout" data-admin-page="members">
    <?php require_once __DIR__ . '/../includes/admin-sidebar.php'; ?>

    <main class="admin-content">
        <div class="page-header">
            <h1>Kelola Anggota</h1>
            <button class="btn btn-accent" id="btnAddMember">+ Tambah Anggota</button>
        </div>

        <div class="table-wrapper">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nama</th>
                        <th>Email</th>
                        <th>Telepon</th>
                        <th>Bergabung</th>
                        <th>Status</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody id="membersTableBody">
                    <tr><td colspan="7" class="text-center text-muted">Memuat data...</td></tr>
                </tbody>
            </table>
        </div>
    </main>
</div>

<!-- Modal Form Anggota -->
<div class="modal-overlay" id="memberModal">
    <div class="modal">
        <div class="modal-header">
            <h3 id="memberModalTitle">Tambah Anggota</h3>
            <button class="modal-close">&times;</button>
        </div>
        <form id="memberForm">
            <div class="modal-body">
                <input type="hidden" name="id" id="memberFormId">
                <div class="form-group">
                    <label>Nama Lengkap</label>
                    <input type="text" name="name" required>
                </div>
                <div class="form-group">
                    <label>Email</label>
                    <input type="email" name="email" required>
                </div>
                <div class="form-group">
                    <label>No. Telepon</label>
                    <input type="tel" name="phone">
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select name="status" required>
                        <option value="active">Aktif</option>
                        <option value="inactive">Nonaktif</option>
                    </select>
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
