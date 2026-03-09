// app.js
// Shared Interactive Logic for AI Learning Hub

document.addEventListener('DOMContentLoaded', () => {
    
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
    
    // Navbar Glass Effect on Scroll
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                navbar.classList.add('shadow-lg', 'border-b', 'border-white/5', 'bg-slate-900/80');
                navbar.classList.remove('glass');
            } else {
                navbar.classList.remove('shadow-lg', 'border-b', 'border-white/5', 'bg-slate-900/80');
                navbar.classList.add('glass');
            }
        });
        
        // Trigger once on load in case the page is already scrolled down
        if (window.scrollY > 20) {
            navbar.classList.add('shadow-lg', 'border-b', 'border-white/5', 'bg-slate-900/80');
            navbar.classList.remove('glass');
        }
    }
    
});
