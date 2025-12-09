document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu
    const mobileBtn = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => { navLinks.classList.toggle('active'); });
    }

    // Active Link
    const currentLocation = location.href;
    document.querySelectorAll('.nav-links a').forEach(item => {
        if(item.href === currentLocation) item.classList.add("active");
    });

    // Dark Mode
    const toggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    if(localStorage.getItem('theme') === 'dark') { body.classList.add('dark-mode'); }
    if(toggleBtn){
        toggleBtn.addEventListener('click', () => {
            body.classList.toggle('dark-mode');
            localStorage.setItem('theme', body.classList.contains('dark-mode') ? 'dark' : 'light');
        });
    }

    // --- SEARCH FUNCTIONALITY (FIXED) ---
    const searchInput = document.getElementById('searchInput');
    let noResultsMsg = document.getElementById('no-results');
    if (!noResultsMsg) {
        noResultsMsg = document.createElement('div');
        noResultsMsg.id = 'no-results';
        noResultsMsg.innerText = "No results found.";
        noResultsMsg.style.display = 'none';
        noResultsMsg.style.textAlign = 'center';
        noResultsMsg.style.marginTop = '20px';
        const gridContainer = document.querySelector('.grid');
        if (gridContainer) gridContainer.parentNode.insertBefore(noResultsMsg, gridContainer.nextSibling);
    }

    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const term = e.target.value.toLowerCase().trim();
            let hasResults = false;
            document.querySelectorAll('.search-item').forEach(card => {
                const title = card.querySelector('h3') ? card.querySelector('h3').innerText.toLowerCase() : '';
                const pText = card.querySelector('p') ? card.querySelector('p').innerText.toLowerCase() : '';
                const codeText = card.querySelector('code') ? card.querySelector('code').innerText.toLowerCase() : '';

                if (title.includes(term) || pText.includes(term) || codeText.includes(term)) {
                    card.style.setProperty('display', 'flex', 'important'); 
                    card.style.opacity = "1"; card.style.transform = "translateY(0)";
                    hasResults = true;
                } else {
                    card.style.setProperty('display', 'none', 'important');
                }
            });
            if (noResultsMsg) noResultsMsg.style.display = hasResults ? "none" : "block";
        });
    }

    // --- COPY CODE ---
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const codeBlock = btn.nextElementSibling;
            if(codeBlock) {
                navigator.clipboard.writeText(codeBlock.innerText).then(() => {
                    const orig = btn.innerText; btn.innerText = 'Copied!';
                    setTimeout(() => { btn.innerText = orig; }, 2000);
                });
            }
        });
    });

    // --- 3D TILT (Cards Only) ---
    const isHomePage = document.body.classList.contains('home-page');
    const isDesktop = window.matchMedia("(pointer: fine)").matches;
    if (isHomePage && isDesktop) {
        document.querySelectorAll('.feature-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateX = ((y - rect.height/2) / (rect.height/2)) * -5;
                const rotateY = ((x - rect.width/2) / (rect.width/2)) * 5;
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            });
        });
    }

    // Back to Top
    let backBtn = document.getElementById('back-to-top');
    if (!backBtn) {
        backBtn = document.createElement('div');
        backBtn.id = 'back-to-top';
        backBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        document.body.appendChild(backBtn);
    }
    window.addEventListener('scroll', () => {
        backBtn.classList.toggle('visible', window.scrollY > 300);
    });
    backBtn.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });
});