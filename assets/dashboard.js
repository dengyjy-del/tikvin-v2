
(function () {
  const params = new URLSearchParams(window.location.search);
  const roles = {
    public: 'Публичный доступ',
    customer: 'Заказчик',
    contractor: 'Подрядчик',
    operator: 'Эксплуатация'
  };
  const role = params.get('role') || 'customer';
  const safeRole = roles[role] ? role : 'customer';
  const roleBadge = document.getElementById('role-badge');
  const roleSwitcher = document.getElementById('role-switcher');
  const searchInput = document.getElementById('site-search');
  const roleMap = {
    public: { hide: ['customer', 'contractor', 'operator'], showBudgetDetails: false },
    customer: { hide: [], showBudgetDetails: true },
    contractor: { hide: ['operator'], showBudgetDetails: true },
    operator: { hide: ['contractor'], showBudgetDetails: false },
  };

  if (roleBadge) roleBadge.textContent = `Роль: ${roles[safeRole]}`;
  if (roleSwitcher) roleSwitcher.value = safeRole;

  function applyRole(currentRole) {
    document.querySelectorAll('[data-role]').forEach(el => {
      const allowed = (el.getAttribute('data-role') || '').split(/\s+/).filter(Boolean);
      if (!allowed.length || allowed.includes(currentRole)) {
        el.classList.remove('hidden-by-role');
      } else {
        el.classList.add('hidden-by-role');
      }
    });

    document.querySelectorAll('[data-role-hide]').forEach(el => {
      const hiddenFor = (el.getAttribute('data-role-hide') || '').split(/\s+/).filter(Boolean);
      if (hiddenFor.includes(currentRole)) {
        el.classList.add('hidden-by-role');
      } else {
        el.classList.remove('hidden-by-role');
      }
    });
  }

  applyRole(safeRole);

  if (roleSwitcher) {
    roleSwitcher.addEventListener('change', (e) => {
      const nextRole = e.target.value;
      const url = new URL(window.location.href);
      url.searchParams.set('role', nextRole);
      window.location.href = url.toString();
    });
  }

  function clearSearchState() {
    document.querySelectorAll('.searchable, [data-search]').forEach(el => {
      el.classList.remove('search-hide', 'search-hit');
    });
  }

  function applySearch(query) {
    const q = query.trim().toLowerCase();
    clearSearchState();
    if (!q) return;

    document.querySelectorAll('.searchable').forEach(el => {
      const hay = (el.dataset.search || el.textContent || '').toLowerCase();
      if (hay.includes(q)) {
        el.classList.add('search-hit');
      } else {
        el.classList.add('search-hide');
      }
    });

    document.querySelectorAll('[data-search]').forEach(section => {
      const hay = (section.dataset.search || section.textContent || '').toLowerCase();
      const visibleChild = section.querySelector('.searchable:not(.search-hide)');
      if (hay.includes(q) || visibleChild) {
        section.classList.add('search-hit');
      } else {
        section.classList.add('search-hide');
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => applySearch(e.target.value));
  }
})();
