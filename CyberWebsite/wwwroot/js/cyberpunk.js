// Navigation between sections
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });

    // Remove active from all buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected section
    document.getElementById(sectionId).classList.add('active');

    // Activate clicked button - find the button that was clicked
    const clickedButton = Array.from(document.querySelectorAll('.nav-btn')).find(btn =>
        btn.textContent.toLowerCase() === sectionId
    );
    if (clickedButton) {
        clickedButton.classList.add('active');
    }
}

// Add some random glitch effects
setInterval(() => {
    const glitchElements = document.querySelectorAll('.glitch-text');
    glitchElements.forEach(el => {
        if (Math.random() > 0.95) {
            el.style.animation = 'none';
            setTimeout(() => {
                el.style.animation = 'chromatic 3s infinite';
            }, 100);
        }
    });
}, 3000);

// CRT flicker effect
setInterval(() => {
    if (Math.random() > 0.98) {
        document.body.style.animation = 'none';
        setTimeout(() => {
            document.body.style.animation = 'flicker 0.15s infinite';
        }, 50);
    }
}, 2000);

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    console.log('%c[ SYSTEM INITIALIZED ]', 'color: #00ff88; font-family: monospace; font-size: 14px;');
    console.log('%cWelcome to Night City, Choom.', 'color: #00ccff; font-family: monospace;');
});