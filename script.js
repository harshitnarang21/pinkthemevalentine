document.addEventListener("DOMContentLoaded", () => {
    // 1. Intersection Observer for Timeline Items
    const timelineItems = document.querySelectorAll(".timeline-item");
    const observerOptions = {
        root: null,
        rootMargin: "0px",
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    timelineItems.forEach(item => {
        observer.observe(item);
    });

    // 2. Falling Hearts Animation Logic
    const heartsContainer = document.querySelector('.hearts-container');
    
    if (heartsContainer) {
        function createHeart() {
            const heart = document.createElement('div');
            heart.classList.add('heart');
            heart.innerHTML = '❤';
            
            // Randomize position, size, and animation duration
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = Math.random() * 3 + 4 + 's'; // 4 to 7 seconds
            heart.style.fontSize = Math.random() * 1.5 + 0.5 + 'rem'; // 0.5 to 2 rem
            
            heartsContainer.appendChild(heart);
            
            // Remove the heart after it falls out of view
            setTimeout(() => {
                heart.remove();
            }, 7000); // slightly longer than max animation duration
        }

        // Create a new heart every 300ms
        setInterval(createHeart, 300);
    }
});
