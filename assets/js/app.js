/**
 * APP.JS — Utility & fungsi global
 *
 * File ini berisi helper yang dipakai di seluruh halaman.
 * Konsep: modular JS — pisahkan logic per fitur.
 */

const App = {
  /** Base URL — diset dari PHP (includes/config.php) */
  get baseUrl() {
    return window.APP_CONFIG?.baseUrl ?? '';
  },

  /**
   * Fetch data dari mock JSON atau API backend
   * TODO: Siswa — ganti USE_API ke true setelah backend siap
   */
  async fetchData(endpoint) {
    const useApi = false; // nanti dari PHP: <?= USE_API ? 'true' : 'false' ?>

    if (useApi) {
      const response = await fetch(`${this.baseUrl}/api/${endpoint}`);
      if (!response.ok) throw new Error('Gagal mengambil data');
      return response.json();
    }

    const response = await fetch(`${this.baseUrl}/data/books.json`);
    if (!response.ok) throw new Error('Gagal memuat data mock');
    return response.json();
  },

  /** Format tanggal ke locale Indonesia */
  formatDate(dateStr) {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  },

  /** Toast notification */
  toast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.3s';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  },

  /** Simpan ke localStorage (simulasi session sebelum backend) */
  storage: {
    get(key) {
      try {
        return JSON.parse(localStorage.getItem(key));
      } catch {
        return null;
      }
    },
    set(key, value) {
      localStorage.setItem(key, JSON.stringify(value));
    },
    remove(key) {
      localStorage.removeItem(key);
    },
  },

  /** Ambil parameter dari URL query string */
  getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
  },

  /** Debounce untuk search input */
  debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), delay);
    };
  },

  /** Generate badge HTML berdasarkan status */
  statusBadge(status) {
    const map = {
      active: '<span class="badge badge-success">Aktif</span>',
      inactive: '<span class="badge badge-danger">Nonaktif</span>',
      overdue: '<span class="badge badge-danger">Terlambat</span>',
      returned: '<span class="badge badge-info">Dikembalikan</span>',
      available: '<span class="badge badge-success">Tersedia</span>',
      unavailable: '<span class="badge badge-danger">Habis</span>',
    };
    return map[status] || `<span class="badge">${status}</span>`;
  },
};

/* --- Navbar mobile toggle --- */
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('navbarToggle');
  const nav = document.getElementById('navbarNav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
    });
  }
});

/* --- Modal helper --- */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('active');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('active');
  }
  if (e.target.classList.contains('modal-close')) {
    e.target.closest('.modal-overlay')?.classList.remove('active');
  }
});
