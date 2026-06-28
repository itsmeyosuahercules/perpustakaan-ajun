<?php
$pageTitle = 'Beranda';
$currentPage = 'home';
$extraScripts = ['catalog.js'];
require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/includes/navbar.php';
?>

<!-- Hero Section -->
<section class="hero">
    <div class="container">
        <h1>Selamat Datang di Perpustakaan Digital</h1>
        <p>Jelajahi ribuan koleksi buku. Pinjam, baca, dan kembangkan wawasanmu bersama kami.</p>

        <!-- Form pencarian di hero — submit akan scroll ke katalog -->
        <form class="search-bar" id="heroSearch">
            <input type="text" placeholder="Cari judul buku, penulis, atau ISBN..." aria-label="Cari buku">
            <button type="submit">Cari</button>
        </form>
    </div>
</section>

<!-- Katalog Buku -->
<section id="katalog" class="container" style="padding-top: 2rem;">
    <h2 class="section-title">Katalog Buku</h2>
    <p class="section-subtitle" id="bookCount">Memuat buku...</p>

    <!-- Filter Bar -->
    <div class="filter-bar">
        <div class="form-group" style="margin-bottom: 0; flex: 1; min-width: 200px;">
            <input type="text" id="searchInput" placeholder="🔍 Cari buku...">
        </div>
        <div class="form-group" style="margin-bottom: 0;">
            <select id="filterCategory">
                <option value="">Semua Kategori</option>
            </select>
        </div>
        <div class="form-group" style="margin-bottom: 0;">
            <select id="filterAvailability">
                <option value="">Semua Status</option>
                <option value="available">Tersedia</option>
                <option value="unavailable">Habis</option>
            </select>
        </div>
    </div>

    <!-- Grid buku — di-render oleh catalog.js -->
    <div class="book-grid" id="bookGrid">
        <p class="text-muted text-center" style="grid-column: 1/-1">Memuat katalog buku...</p>
    </div>

    <!-- Pagination — di-render oleh catalog.js -->
    <div class="pagination" id="pagination"></div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
