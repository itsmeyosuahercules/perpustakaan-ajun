<?php
/**
 * Konfigurasi Aplikasi Perpustakaan
 *
 * File ini dipakai untuk setting global.
 * Nanti siswa bisa hubungkan ke database lewat konstanta di sini.
 */

define('APP_NAME', 'Perpustakaan Digital');
define('APP_VERSION', '1.0.0');
define('BASE_URL', '');

// TODO: Siswa — ganti ke true setelah backend siap
define('USE_API', false);
define('API_URL', 'http://ajun-learn.test/api');

/**
 * Helper: generate URL relatif dari root project
 */
function url(string $path = ''): string
{
    $base = rtrim(BASE_URL, '/');
    $path = ltrim($path, '/');

    if ($path === '') {
        return $base === '' ? '/' : $base;
    }

    return ($base === '' ? '' : $base) . '/' . $path;
}

/**
 * Helper: path ke assets
 */
function asset(string $path): string
{
    return url('assets/' . ltrim($path, '/'));
}
