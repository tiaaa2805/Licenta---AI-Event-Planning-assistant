// Se execută înainte de afișarea paginii, pentru a aplica tema de la început.
(function () {
    const root = document.documentElement;
    const preferenceKey = 'eventful-theme';
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
    let savedTheme = null;
    try { savedTheme = localStorage.getItem(preferenceKey); } catch { /* Stocarea poate fi blocată. */ }
    const incomingTheme = new URLSearchParams(location.search).get('theme');
    let manualTheme = ['light', 'dark'].includes(incomingTheme) ? incomingTheme
        : ['light', 'dark'].includes(savedTheme) ? savedTheme : null;

    function updateNavigation(theme) {
        // Parametrul păstrează tema și când paginile sunt deschise direct ca fișiere locale.
        document.querySelectorAll('a[href]').forEach((link) => {
            const href = link.getAttribute('href');
            if (!href || href.startsWith('#')) return;
            const url = new URL(href, location.href);
            if (url.origin === location.origin && /\/(index|plan|ghid|texte)\.html$/.test(url.pathname)) {
                url.searchParams.set('theme', theme);
                link.href = url.href;
            }
        });
    }

    function applyTheme(theme) {
        root.dataset.theme = theme;
        const button = document.querySelector('#theme-toggle');
        if (button) {
            button.setAttribute('aria-pressed', String(theme === 'dark'));
            button.setAttribute('aria-label', theme === 'dark' ? 'Activeaza modul luminos' : 'Activeaza modul intunecat');
            button.title = button.getAttribute('aria-label');
            button.querySelector('.theme-icon').textContent = theme === 'dark' ? '☀' : '☾';
            button.querySelector('.theme-label').textContent = theme === 'dark' ? 'Mod luminos' : 'Mod intunecat';
        }
        updateNavigation(theme);
    }

    applyTheme(manualTheme || (systemTheme.matches ? 'dark' : 'light'));

    document.addEventListener('DOMContentLoaded', () => {
        applyTheme(root.dataset.theme);
        document.querySelector('#theme-toggle').addEventListener('click', () => {
            manualTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem(preferenceKey, manualTheme); } catch { /* Navigarea păstrează alegerea. */ }
            // Actualizăm și URL-ul curent, ca reîncărcarea să folosească ultima alegere.
            try {
                const url = new URL(location.href);
                url.searchParams.set('theme', manualTheme);
                history.replaceState(null, '', url.href);
            } catch { /* Unele browsere limitează history pentru fișiere locale. */ }
            applyTheme(manualTheme);
        });
    });

    systemTheme.addEventListener('change', (event) => {
        if (!manualTheme) applyTheme(event.matches ? 'dark' : 'light');
    });
    window.addEventListener('storage', (event) => {
        if (event.key !== preferenceKey) return;
        manualTheme = ['light', 'dark'].includes(event.newValue) ? event.newValue : null;
        applyTheme(manualTheme || (systemTheme.matches ? 'dark' : 'light'));
    });
}());
