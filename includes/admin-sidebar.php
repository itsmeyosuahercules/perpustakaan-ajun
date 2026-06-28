<?php
/**
 * Sidebar Admin — komponen navigasi panel admin
 * Variabel $adminPage: 'dashboard' | 'books' | 'members'
 */
$adminPage = $adminPage ?? '';
?>
<aside class="sidebar">
    <p class="sidebar-title">Panel Admin</p>
    <ul class="sidebar-nav">
        <li><a href="<?= url('admin/index.php') ?>" class="<?= $adminPage === 'dashboard' ? 'active' : '' ?>">📊 Dashboard</a></li>
        <li><a href="<?= url('admin/books.php') ?>" class="<?= $adminPage === 'books' ? 'active' : '' ?>">📚 Kelola Buku</a></li>
        <li><a href="<?= url('admin/members.php') ?>" class="<?= $adminPage === 'members' ? 'active' : '' ?>">👥 Kelola Anggota</a></li>
        <li><a href="<?= url('index.php') ?>">← Kembali ke Situs</a></li>
    </ul>
</aside>
