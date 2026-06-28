<?php
$pageTitle = 'Masuk';
$currentPage = 'login';
$extraScripts = ['auth.js'];
require_once __DIR__ . '/includes/header.php';
require_once __DIR__ . '/includes/navbar.php';
?>

<div class="auth-page">
    <div class="auth-card">
        <h1>Masuk</h1>
        <p class="subtitle">Masuk ke akun perpustakaanmu</p>

        <!--
            TODO: Siswa — form ini nanti submit ke API backend
            Endpoint: POST /api/auth/login
        -->
        <form id="loginForm">
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" placeholder="nama@email.com" required>
            </div>
            <div class="form-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" placeholder="••••••" required>
            </div>
            <button type="submit" class="btn btn-primary btn-block">Masuk</button>
        </form>

        <div class="auth-divider">atau</div>

        <p class="text-center text-sm">
            Belum punya akun? <a href="<?= url('register.php') ?>">Daftar di sini</a>
        </p>

        <!-- Info demo untuk siswa -->
        <div class="card mt-3" style="background: var(--color-bg); padding: 1rem;">
            <p class="text-sm text-muted" style="margin: 0;">
                <strong>Demo login:</strong><br>
                Admin: admin@perpus.id / admin123<br>
                Anggota: budi@email.com / 123456
            </p>
        </div>
    </div>
</div>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
