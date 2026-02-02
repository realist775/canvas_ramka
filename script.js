// DOM Elements
const sidebar = document.getElementById('sidebar');
const mobileOverlay = document.getElementById('mobile-overlay');
const openSidebarBtn = document.getElementById('open-sidebar');
const closeSidebarBtn = document.getElementById('close-sidebar');
const navItems = document.querySelectorAll('.nav-item');
const accordions = document.querySelectorAll('.accordion');
const headerTitle = document.getElementById('header-section-title');
const sections = document.querySelectorAll('.section-block');

// --- Sidebar Logic ---
function toggleSidebar(open) {
    if (open) {
        sidebar.classList.remove('-translate-x-full');
        mobileOverlay.classList.remove('hidden');
    } else {
        sidebar.classList.add('-translate-x-full');
        mobileOverlay.classList.add('hidden');
    }
}

openSidebarBtn.addEventListener('click', () => toggleSidebar(true));
closeSidebarBtn.addEventListener('click', () => toggleSidebar(false));
mobileOverlay.addEventListener('click', () => toggleSidebar(false));

// Close sidebar on link click (mobile)
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if (window.innerWidth < 1024) {
            toggleSidebar(false);
        }
    });
});

// --- Accordion Logic ---
accordions.forEach(acc => {
    const btn = acc.querySelector('.accordion-btn');
    const content = acc.querySelector('.accordion-content');
    const icon = btn.querySelector('i');

    btn.addEventListener('click', () => {
        content.classList.toggle('hidden');
        icon.classList.toggle('rotate-180');
    });
});

// --- Scroll Spy & Header Update ---
function updateActiveSection() {
    let current = '';
    let currentTitle = 'Overview';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            current = '#' + section.getAttribute('id');
            currentTitle = section.getAttribute('data-title');
        }
    });

    // Update Nav Highlight
    navItems.forEach(item => {
        item.classList.remove('bg-corp-primary', 'text-white', 'shadow-md');
        item.classList.add('hover:bg-slate-800', 'hover:text-white', 'text-slate-300');

        if (item.getAttribute('href') === current) {
            item.classList.add('bg-corp-primary', 'text-white', 'shadow-md');
            item.classList.remove('hover:bg-slate-800', 'hover:text-white', 'text-slate-300');
        }
    });

    // Update Header Title
    if (headerTitle) {
        headerTitle.textContent = currentTitle;
    }
}

window.addEventListener('scroll', updateActiveSection);
updateActiveSection(); // Run on load
