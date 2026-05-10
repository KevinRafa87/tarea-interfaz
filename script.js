// ===== MODO OSCURO / CLARO =====
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('.icono-tema');

// Detectar modo del sistema o preferencia guardada
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
    document.body.classList.add('dark-mode');
    themeIcon.textContent = '☀️';
    themeToggle.setAttribute('aria-label', 'Cambiar modo claro');
    themeToggle.title = 'Modo claro';
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    
    if (isDark) {
        themeIcon.textContent = '☀️';
        themeToggle.setAttribute('aria-label', 'Cambiar modo claro');
        themeToggle.title = 'Modo claro';
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.textContent = '🌙';
        themeToggle.setAttribute('aria-label', 'Cambiar modo oscuro');
        themeToggle.title = 'Modo oscuro';
        localStorage.setItem('theme', 'light');
    }
});

// ===== SCROLL SUAVE AL HACER CLIC EN "EXPLORAR DESTINOS" =====
const explorarBtn = document.getElementById('explorar-btn');
const galeriaSection = document.getElementById('galeria');

explorarBtn.addEventListener('click', () => {
    galeriaSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

// ===== BOTÓN SCROLL TO TOP =====
const scrollTopBtn = document.getElementById('scroll-top');

function manejarScrollTop() {
    if (window.scrollY > 350) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
}

window.addEventListener('scroll', manejarScrollTop, { passive: true });

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Verificar posición inicial al cargar
manejarScrollTop();

