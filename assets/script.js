
(function () {
  const modal = document.getElementById('login-modal');
  const openers = document.querySelectorAll('[data-open-login]');
  const closers = document.querySelectorAll('[data-close-login]');
  const rolePicker = document.getElementById('role-picker');
  const continueLink = document.getElementById('login-continue');
  const mainImage = document.getElementById('gallery-main');
  let currentRole = 'public';

  function openModal() {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  openers.forEach(btn => btn.addEventListener('click', openModal));
  closers.forEach(btn => btn.addEventListener('click', closeModal));
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  if (rolePicker && continueLink) {
    rolePicker.addEventListener('click', (e) => {
      const option = e.target.closest('[data-role]');
      if (!option) return;
      rolePicker.querySelectorAll('.role-option').forEach(el => el.classList.remove('active'));
      option.classList.add('active');
      currentRole = option.dataset.role;
      continueLink.href = `dashboard.html?role=${currentRole}`;
    });
  }

  document.querySelectorAll('.thumb').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!mainImage) return;
      mainImage.src = btn.dataset.image;
      mainImage.alt = btn.dataset.alt || 'Изображение школы';
    });
  });
})();
