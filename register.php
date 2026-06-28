<?php
$pageTitle = 'Daftar Anggota';
$currentPage = 'register';
$extraScripts = ['auth.js'];
require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/includes/navbar.php';
?>

<div class="auth-page">
    <div class="auth-card">
        <h1>Daftar Anggota</h1>
        <p class="subtitle">Buat akun untuk meminjam buku</p>

        <!--
            TODO: Siswa — form ini nanti submit ke API backend
            Endpoint: POST /api/auth/register
        -->
        <form id="registerForm">
            <div class="form-group">
                <label for="name">Nama Lengkap</label>
                <input type="text" id="name" name="name" placeholder="Nama lengkap" required>
            </div>
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" placeholder="nama@email.com" required>
            </div>
            <div class="form-group">
                <label for="phone">No. Telepon</label>
                <input type="tel" id="phone" name="phone" placeholder="08xxxxxxxxxx">
            </div>
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" placeholder="Min. 6 karakter" required>
            </div>
            <div class="form-group">
                <label for="confirmPassword">Konfirmasi Password</label>
                <input type="password" id="confirmPassword" name="confirmPassword" placeholder="Ulangi password" required>
            </div>
            <button type="submit" class="btn btn-accent btn-block">Daftar</button>
        </form>

        <p class="text-center text-sm mt-3">
            Sudah punya akun? <a href="<?= url('login.php') ?>">Masuk di sini</a>
        </p>
    </div>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
