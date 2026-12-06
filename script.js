(function () {
  'use strict';

  var root = document.documentElement;
  var themeToggle = document.getElementById('themeToggle');
  var themeLabel = document.getElementById('themeLabel');
  var navToggle = document.getElementById('navToggle');
  var mainNav = document.getElementById('mainNav');
  var systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

  function readSavedTheme() {
    try {
      return localStorage.getItem('theme');
    } catch (error) {
      console.warn('Theme preference could not be read from local storage.', error);
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem('theme', theme);
    } catch (error) {
      console.warn('Theme preference could not be saved to local storage.', error);
    }
  }

  function applyTheme(theme) {
    var nextTheme = theme === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', theme);
    if (themeLabel) themeLabel.textContent = nextTheme === 'dark' ? 'Dark' : 'Light';
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', 'Switch to ' + nextTheme + ' theme');
      themeToggle.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
  }

  var savedTheme = readSavedTheme();
  if (savedTheme !== 'dark' && savedTheme !== 'light') savedTheme = null;
  applyTheme(savedTheme || (systemTheme.matches ? 'dark' : 'light'));

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      savedTheme = nextTheme;
      applyTheme(nextTheme);
      saveTheme(nextTheme);
    });
  }

  function handleSystemThemeChange(event) {
    if (!savedTheme) applyTheme(event.matches ? 'dark' : 'light');
  }

  if (typeof systemTheme.addEventListener === 'function') {
    systemTheme.addEventListener('change', handleSystemThemeChange);
  } else if (typeof systemTheme.addListener === 'function') {
    systemTheme.addListener(handleSystemThemeChange);
  }

  function closeMenu() {
    if (!mainNav || !navToggle) return;
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open navigation');
  }

  if (navToggle && mainNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = mainNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });

    mainNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', function (event) {
      if (mainNav.classList.contains('open') &&
          !mainNav.contains(event.target) &&
          !navToggle.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mainNav.classList.contains('open')) {
        closeMenu();
        navToggle.focus();
      }
    });
  }

  var year = document.getElementById('currentYear');
  if (year) year.textContent = new Date().getFullYear();
     })();
