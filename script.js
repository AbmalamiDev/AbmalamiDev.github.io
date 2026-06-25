document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const burger = document.getElementById('sidebar-burger');
    const sidebar = document.getElementById('sidebar-menu-panel');
    const body = document.body;

    if (burger && sidebar) {
        burger.addEventListener('click', (e) => {
            e.stopPropagation();
            burger.classList.toggle('is-active');
            sidebar.classList.toggle('is-active');
        });
    }

    // Close sidebar on tapping main area if mobile active
    document.querySelector('.main-wrapper').addEventListener('click', () => {
        if (sidebar && sidebar.classList.contains('is-active')) {
            sidebar.classList.remove('is-active');
            burger.classList.remove('is-active');
        }
    });

    // Highlight current active link automatically based on window.location
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const menuLinks = document.querySelectorAll('.sidebar-menu a');
    
    menuLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath) {
            link.classList.add('is-active');
        } else {
            link.classList.remove('is-active');
        }
    });
});