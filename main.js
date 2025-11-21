// Urutan Halaman (Index adalah halaman pertama)
const pageOrder = [
    'index.html', 
    'experience.html', 
    'education.html', 
    'skills.html', 
    'portfolio.html', 
    'contact.html'
];

document.addEventListener("DOMContentLoaded", () => {
    // Animasi Masuk
    setTimeout(() => {
        document.body.classList.add('is-loaded');
    }, 100);

    loadNavbar();
    setupLightbox(); // Untuk portfolio
});

function navigateTo(targetUrl) {
    const currentPage = window.location.pathname.split("/").pop() || 'index.html';
    // Handle jika targetUrl cuma nama file atau path lengkap
    const targetPage = targetUrl.split("/").pop();

    if (targetPage === currentPage || targetUrl === '#') return;

    // Animasi Keluar
    document.body.classList.remove('is-loaded');
    document.body.classList.add('is-exiting');

    setTimeout(() => {
        window.location.href = targetUrl;
    }, 600); 
}

function loadNavbar() {
    // Hapus pengecekan index.html agar navbar SELALU muncul
    fetch('component/navbar/navbar.html')
        .then(r => { if(!r.ok) throw new Error(); return r.text(); })
        .then(data => {
            document.getElementById('navbar-placeholder').innerHTML = data;
            highlightActiveMenu(); 
            setupNavigationButtons(); 
            setupLinkTransitions();
        }).catch(e => console.error(e));
}

function setupLinkTransitions() {
    document.querySelectorAll('a').forEach(link => {
        if (link.getAttribute('href') && !link.getAttribute('target')) {
            link.addEventListener('click', function(e) {
                e.preventDefault(); navigateTo(this.getAttribute('href'));
            });
        }
    });
}

function setupNavigationButtons() {
    const page = window.location.pathname.split("/").pop() || 'index.html';
    let idx = pageOrder.indexOf(page);
    
    if (idx === -1) idx = 0; // Default ke index jika tidak ketemu

    const prev = (idx - 1 + pageOrder.length) % pageOrder.length;
    const next = (idx + 1) % pageOrder.length;
    
    const bPrev = document.getElementById('btn-prev');
    const bNext = document.getElementById('btn-next');
    if (bPrev) bPrev.onclick = () => navigateTo(pageOrder[prev]);
    if (bNext) bNext.onclick = () => navigateTo(pageOrder[next]);
}

function highlightActiveMenu() {
    const page = window.location.pathname.split("/").pop() || 'index.html';
    
    const map = {
        '': 'menu-home', 
        'index.html': 'menu-home', // Index kembali jadi Home
        'experience.html': 'menu-exp',
        'education.html': 'menu-edu',
        'skills.html': 'menu-skills',
        'portfolio.html': 'menu-portfolio',
        'contact.html': 'menu-contact'
    };
    if(map[page]) document.getElementById(map[page])?.classList.add('active');
}

// Setup Lightbox (Tetap sama)
function setupLightbox() {
    const modal = document.getElementById("imageModal");
    if (!modal) return;
    const modalImg = document.getElementById("fullImage");
    const captionText = document.getElementById("captionText");
    const closeBtn = document.querySelector(".close-btn");
    
    document.querySelectorAll(".gallery-item").forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            const title = this.querySelector('h4').innerText;
            modal.style.display = "block";
            setTimeout(() => { modal.classList.add("show"); }, 10);
            modalImg.src = img.src;
            captionText.innerHTML = title;
        });
    });
    
    function closeModal() {
        modal.classList.remove("show");
        setTimeout(() => { modal.style.display = "none"; }, 300);
    }
    
    if(closeBtn) closeBtn.onclick = closeModal;
    window.onclick = function(event) { if (event.target == modal) closeModal(); }
}