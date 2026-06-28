<?php
$pageTitle = 'Peminjaman Saya';
$currentPage = 'loans';
$extraScripts = ['loans.js'];
require_once __DIR__ . '/../includes/header.php';
require_once __DIR__ . '/../includes/navbar.php';
?>

<section class="container" style="padding: 2rem 0 4rem;">
    <!-- Prompt login jika belum auth -->
    <div id="loginPrompt" style="display: none;">
        <div class="empty-state">
            <h3>Silakan Login Dulu</h3>
            <p>Anda perlu masuk untuk melihat riwayat peminjaman.</p>
            <a href="<?= url('login.php?redirect=member/loans.php') ?>" class="btn btn-primary mt-2">Masuk</a>
        </div>
    </div>

    <div id="loansContent">
        <h1 class="section-title" id="userGreeting">Peminjaman Saya</h1>
        <p class="section-subtitle">Kelola buku yang sedang kamu pinjam</p>
        <div id="loansTable">
            <p class="text-muted">Memuat data peminjaman...</p>
        </div>
    </div>
</section>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>
