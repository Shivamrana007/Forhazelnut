let currentPage = 1;
const totalPages = 6;

function nextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        updateDisplay();
    }
}

function updateDisplay() {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show current page
    const current = document.getElementById(`page${currentPage}`);
    current.classList.add('active');

    // Update dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        if (index === currentPage - 1) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function triggerMagic() {
    document.body.classList.add('blue-sky-theme');

    // Create hearts loop
    for (let i = 0; i < 50; i++) {
        setTimeout(createHeart, i * 100); // Faster hearts
    }
    
    const magicBtn = document.querySelector('.magic-btn');
    magicBtn.innerText = "Forever & Always ✨";
    magicBtn.style.background = "linear-gradient(45deg, #0099ff, #00ccff)";
    magicBtn.style.boxShadow = "0 0 30px rgba(0, 153, 255, 0.6)";
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    
    const colors = ['❤️', '💖', '✨', '💙', '🤍', '🌸'];
    heart.innerText = colors[Math.floor(Math.random() * colors.length)];
    
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 3 + 's'; 
    heart.style.fontSize = Math.random() * 2 + 1 + 'rem'; 
    
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 6000);
}