// --- TEXT WRITING EFFECT ---
const nameElement = document.getElementById('heroNameText');
function animateText() {
    const text = nameElement.textContent;
    nameElement.textContent = '';    
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const span = document.createElement('span');
        if (char === ' ') {
            span.innerHTML = '&nbsp;';
        } else {
            span.textContent = char;
        }
        span.style.animationDelay = `${i * 0.15}s`;
        nameElement.appendChild(span);
    }
}
animateText();

// --- STAR EFFECT ---
const heroSection = document.querySelector('.hero');
const starCount = 30;
function createStars() {
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        setRandomPosition(star);
        const size = Math.random() * 15 + 10 + 'px';
        star.style.width = size;
        star.style.height = size;
        const duration = Math.random() * 3 + 2 + 's';
        star.style.setProperty('--duration', duration);
        star.addEventListener('animationiteration', () => {
            setRandomPosition(star);
        });
        heroSection.appendChild(star);
    }
}
function setRandomPosition(element) {
    const randomTop = Math.random() * 100;
    const randomLeft = Math.random() * 100;
    element.style.top = randomTop + '%';
    element.style.left = randomLeft + '%';
    element.style.setProperty('--random-top', randomTop + '%'); // Animasiya üçün random dəyərlər əlavə et
    element.style.setProperty('--random-left', randomLeft + '%');
}
createStars();

// --- MENU SCRIPT ---
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li');
burger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    if(navLinks.classList.contains('nav-active')){
        burger.innerHTML = '<i class="fas fa-times"></i>';
    } else {
        burger.innerHTML = '<i class="fas fa-bars"></i>';
    }
});
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('nav-active');
        burger.innerHTML = '<i class="fas fa-bars"></i>';
    });
});