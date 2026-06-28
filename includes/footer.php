<footer class="footer">
    <div class="container">
        <div class="footer-grid">
            <div>
                <h4><?= APP_NAME ?></h4>
                <p>Sistem informasi perpustakaan digital untuk pembelajaran. Template frontend siap dihubungkan ke backend.</p>
            </div>
            <div>
                <h4>Navigasi</h4>
                <ul>
                    <li><a href="<?= url('index.php') ?>">Beranda</a></li>
                    <li><a href="<?= url('index.php') ?>#katalog">Katalog Buku</a></li>
                    <li><a href="<?= url('member/loans.php') ?>">Peminjaman Saya</a></li>
                </ul>
            </div>
            <div>
                <h4>Akun</h4>
                <ul>
                    <li><a href="<?= url('login.php') ?>">Masuk</a></li>
                    <li><a href="<?= url('register.php') ?>">Daftar Anggota</a></li>
                    <li><a href="<?= url('admin/index.php') ?>">Panel Admin</a></li>
                </ul>
            </div>
            <div>
                <h4>Informasi</h4>
                <ul>
                    <li>Senin – Jumat: 08.00 – 16.00</li>
                    <li>Sabtu: 08.00 – 12.00</li>
                    <li>Email: perpus@sekolah.id</li>
                </ul>
            </div>
        </div>
        <div class="footer-bottom">
            &copy; <?= date('Y') ?> <?= APP_NAME ?> — Template Belajar v<?= APP_VERSION ?>
        </div>
    </div>
</footer>

<script>window.APP_CONFIG = { baseUrl: '<?= BASE_URL ?>' };</script>
<script src="<?= asset('js/app.js') ?>"></script>
<?php if (isset($extraScripts)): ?>
    <?php foreach ($extraScripts as $script): ?>
        <script src="<?= asset('js/' . $script) ?>"></script>
    <?php endforeach; ?>
<?php endif; ?>
</body>
</html>
