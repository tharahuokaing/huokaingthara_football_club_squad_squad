// Toggle Language Functionality between English and Khmer
let currentLang = 'en';

function toggleLanguage() {
    const enElements = document.querySelectorAll('.en-text');
    const khElements = document.querySelectorAll('.kh-text');
    const langBtn = document.getElementById('lang-btn');

    if (currentLang === 'en') {
        enElements.forEach(el => el.style.display = 'none');
        khElements.forEach(el => el.style.display = 'inline-block');
        langBtn.innerHTML = '🇬🇧 English';
        document.documentElement.lang = 'km';
        currentLang = 'kh';
    } else {
        enElements.forEach(el => el.style.display = 'inline-block');
        khElements.forEach(el => el.style.display = 'none');
        langBtn.innerHTML = '🇰🇭 ខ្មែរ';
        document.documentElement.lang = 'en';
        currentLang = 'en';
    }
}

// Filter 22-Player Squad Cards by Position
function filterSquad(position, clickedBtn) {
    const cards = document.querySelectorAll('.player-card');
    const buttons = document.querySelectorAll('.filter-btn');

    buttons.forEach(btn => btn.classList.remove('active'));
    if (clickedBtn) {
        clickedBtn.classList.add('active');
    }

    cards.forEach(card => {
        if (position === 'all' || card.getAttribute('data-position') === position) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}
