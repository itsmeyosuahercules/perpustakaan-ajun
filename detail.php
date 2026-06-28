<?php
$pageTitle = 'Detail Buku';
$currentPage = 'catalog';
$extraScripts = ['detail.js'];
require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/includes/navbar.php';
?>

<section class="container book-detail">
    <!-- Konten di-render oleh detail.js berdasarkan ?id= -->
    <div id="bookDetail">
        <p class="text-muted text-center">Memuat detail buku...</p>
    </div>
</section>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
