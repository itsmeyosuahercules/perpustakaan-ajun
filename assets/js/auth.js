/**
 * AUTH.JS — Login & Register (simulasi tanpa backend)
 *
 * Konsep: form validation di client-side.
 * Data disimpan di localStorage sebagai simulasi session.
 * TODO: Siswa — ganti dengan fetch POST ke API backend.
 */

document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  if (loginForm) loginForm.addEventListener('submit', handleLogin);
  if (registerForm) registerForm.addEventListener('submit', handleRegister);
});

function handleLogin(e) {
  e.preventDefault();

  const email = e.target.email.value.trim();
  const password = e.target.password.value;

  clearErrors(e.target);

  if (!email || !password) {
    showError(e.target.email, 'Email dan password wajib diisi');
    return;
  }

  // Simulasi login — nanti diganti fetch ke API
  const users = App.storage.get('users') || getDefaultUsers();
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    showError(e.target.email, 'Email atau password salah');
    return;
  }

  App.storage.set('currentUser', { id: user.id, name: user.name, email: user.email, role: user.role });
  App.toast(`Selamat datang, ${user.name}!`, 'success');

  const redirect = App.getQueryParam('redirect');
  setTimeout(() => {
    window.location.href = redirect
      ? `${App.baseUrl}/${redirect}`
      : `${App.baseUrl}/index.php`;
  }, 800);
}

function handleRegister(e) {
  e.preventDefault();

  const name = e.target.name.value.trim();
  const email = e.target.email.value.trim();
  const phone = e.target.phone.value.trim();
  const password = e.target.password.value;
  const confirm = e.target.confirmPassword.value;

  clearErrors(e.target);

  if (!name || !email || !password) {
    showError(e.target.name, 'Semua field wajib diisi');
    return;
  }

  if (password.length < 6) {
    showError(e.target.password, 'Password minimal 6 karakter');
    return;
  }

  if (password !== confirm) {
    showError(e.target.confirmPassword, 'Password tidak cocok');
    return;
  }

  const users = App.storage.get('users') || getDefaultUsers();

  if (users.some((u) => u.email === email)) {
    showError(e.target.email, 'Email sudah terdaftar');
    return;
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    phone,
    password,
    role: 'member',
  };

  users.push(newUser);
  App.storage.set('users', users);
  App.storage.set('currentUser', { id: newUser.id, name, email, role: 'member' });

  App.toast('Registrasi berhasil! Selamat datang.', 'success');
  setTimeout(() => {
    window.location.href = `${App.baseUrl}/index.php`;
  }, 800);
}

function getDefaultUsers() {
  return [
    { id: 1, name: 'Admin Perpus', email: 'admin@perpus.id', password: 'admin123', role: 'admin' },
    { id: 2, name: 'Budi Santoso', email: 'budi@email.com', password: '123456', role: 'member' },
  ];
}

function showError(input, message) {
  const group = input.closest('.form-group');
  const error = document.createElement('p');
  error.className = 'form-error';
  error.textContent = message;
  group.appendChild(error);
  input.focus();
}

function clearErrors(form) {
  form.querySelectorAll('.form-error').forEach((el) => el.remove());
}
