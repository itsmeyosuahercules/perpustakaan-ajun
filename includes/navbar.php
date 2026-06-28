<?php
/**
 * Navbar — komponen navigasi utama
 *
 * Variabel $currentPage dipakai untuk highlight menu aktif.
 * Contoh di halaman: $currentPage = 'home';
 */
$currentPage = $currentPage ?? '';
?>
<nav class="navbar">
    <div class="container">
        <a href="<?= url('index.php') ?>" class="navbar-brand">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M4 19.5A2.5 2.5 0 016.5 17H20"/>
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"/>
            </svg>
            <?= APP_NAME ?>
        </a>

        <button class="navbar-toggle" id="navbarToggle" aria-label="Toggle menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="3" y1="6" x2="21" y2="6"/>
                <line x1="3" y1="12" x2="21" y2="12"/>
                <line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
        </button>

        <ul class="navbar-nav" id="navbarNav">
            <li><a href="<?= url('index.php') ?>" class="<?= $currentPage === 'home' ? 'active' : '' ?>">Beranda</a></li>
            <li><a href="<?= url('index.php') ?>#katalog" class="<?= $currentPage === 'catalog' ? 'active' : '' ?>">Katalog</a></li>
            <li><a href="<?= url('member/loans.php') ?>" class="<?= $currentPage === 'loans' ? 'active' : '' ?>">Peminjaman Saya</a></li>
            <li><a href="<?= url('login.php') ?>" class="<?= $currentPage === 'login' ? 'active' : '' ?>">Masuk</a></li>
            <li><a href="<?= url('register.php') ?>" class="btn btn-accent btn-sm">Daftar</a></li>
        </ul>
    </div>
</nav>

<div class="toast-container" id="toastContainer"></div>
