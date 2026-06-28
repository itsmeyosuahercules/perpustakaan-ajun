<?php
$pageTitle = 'Dashboard Admin';
$adminPage = 'dashboard';
$extraScripts = ['admin.js'];
require_once __DIR__ . '/../includes/header.php';
require_once __DIR__ . '/../includes/navbar.php';
?>

<div class="admin-layout" data-admin-page="dashboard">
    <?php require_once __DIR__ . '/../includes/admin-sidebar.php'; ?>

    <main class="admin-content">
        <div class="page-header">
            <h1>Dashboard</h1>
        </div>

        <!-- Statistik ringkas -->
        <div class="stats-grid">
            <div class="stat-card">
                <p class="stat-label">Total Buku</p>
                <p class="stat-value" id="statBooks">-</p>
            </div>
            <div class="stat-card accent">
                <p class="stat-label">Total Anggota</p>
                <p class="stat-value" id="statMembers">-</p>
            </div>
            <div class="stat-card success">
                <p class="stat-label">Sedang Dipinjam</p>
                <p class="stat-value" id="statActiveLoans">-</p>
            </div>
            <div class="stat-card danger">
                <p class="stat-label">Terlambat</p>
                <p class="stat-value" id="statOverdue">-</p>
            </div>
        </div>

        <!-- Peminjaman terbaru -->
        <div class="card">
            <div class="card-header">
                <h2>Peminjaman Aktif Terbaru</h2>
            </div>
            <div id="recentLoans">
                <p class="text-muted">Memuat data...</p>
            </div>
        </div>
    </main>
</div>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>
