(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     Accessible Light / Dark Theme Toggle
     ------------------------------------------------------------------------ */
  var themeToggle = document.getElementById('theme-toggle');
  var themeLabel = document.getElementById('theme-toggle-label');

  function applyTheme(theme, persist) {
    document.documentElement.setAttribute('data-theme', theme);
    if (themeToggle) {
      var isDark = theme === 'dark';
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light theme' : 'Switch to dark theme'
      );
      themeToggle.setAttribute(
        'title',
        isDark ? 'Switch to light theme' : 'Switch to dark theme'
      );
      if (themeLabel) {
        themeLabel.textContent = isDark
          ? 'Switch to light theme'
          : 'Switch to dark theme';
      }
    }
    if (persist) {
      try {
        localStorage.setItem('jj-theme', theme);
      } catch (e) {}
    }
  }

  var initialTheme =
    document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(initialTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current =
        document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark', true);
    });
  }

  /* ------------------------------------------------------------------------
     Accessible Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  var menuToggle = document.getElementById('menu-toggle');
  var primaryNav = document.getElementById('primary-nav');

  function setMenuOpen(open) {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute(
      'aria-label',
      open ? 'Close navigation menu' : 'Open navigation menu'
    );
    primaryNav.classList.toggle('is-open', open);
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener('click', function () {
      var expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    primaryNav.addEventListener('click', function (event) {
      if (event.target && event.target.matches('a.nav-link')) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Accessible Publication Filter (Research Page)
     ------------------------------------------------------------------------ */
  var filterButtons = document.querySelectorAll('[data-pub-filter]');
  var pubItems = document.querySelectorAll('[data-pub-category]');
  var filterStatus = document.getElementById('pub-filter-status');

  if (filterButtons.length > 0 && pubItems.length > 0) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-pub-filter');
        filterButtons.forEach(function (other) {
          other.setAttribute('aria-pressed', String(other === btn));
        });

        var visibleCount = 0;
        pubItems.forEach(function (item) {
          var cats = (item.getAttribute('data-pub-category') || '').split(/\s+/);
          var match = selected === 'all' || cats.indexOf(selected) !== -1;
          item.hidden = !match;
          if (match) visibleCount += 1;
        });

        if (filterStatus) {
          filterStatus.textContent =
            'Showing ' + visibleCount + (visibleCount === 1 ? ' item' : ' items');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Print / Save PDF Button (CV Page)
     ------------------------------------------------------------------------ */
  var printBtn = document.getElementById('print-cv-btn');
  if (printBtn) {
    printBtn.addEventListener('click', function () {
      window.print();
    });
  }
})();
