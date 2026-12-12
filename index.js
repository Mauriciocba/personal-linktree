document.addEventListener('DOMContentLoaded', function () {
    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    const profileIcon = document.getElementById('profileIcon');
    profileIcon.addEventListener('click', function () {
        this.style.transform = 'scale(1.2) rotateY(360deg)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 600);
    });

    const spotlightEl = document.getElementById('cursorSpotlight');
    window.addEventListener('mousemove', (event) => {
        spotlightEl.style.setProperty('--spot-x', `${event.clientX}px`);
        spotlightEl.style.setProperty('--spot-y', `${event.clientY}px`);
        spotlightEl.classList.add('visible');
    });
    window.addEventListener('mouseleave', () => {
        spotlightEl.classList.remove('visible');
    });

    const backgroundEl = document.getElementById('background');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let parallaxX = 0;
    let parallaxY = 0;
    let parallaxFrame = null;

    window.addEventListener('mousemove', (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
    });

    function parallaxLoop() {
        const targetX = (mouseX / window.innerWidth - 0.5) * -30;
        const targetY = (mouseY / window.innerHeight - 0.5) * -30;
        parallaxX += (targetX - parallaxX) * 0.06;
        parallaxY += (targetY - parallaxY) * 0.06;
        backgroundEl.style.transform =
            `translate(${parallaxX.toFixed(2)}px, ${parallaxY.toFixed(2)}px)`;
        parallaxFrame = requestAnimationFrame(parallaxLoop);
    }

    if (!reducedMotion) {
        parallaxFrame = requestAnimationFrame(parallaxLoop);
    }

    let particleContainer = null;

    tsParticles.load({
        id: 'tsparticles',
        options: {
            fullScreen: { enable: false },
            background: { color: '#0a0a12' },
            fpsLimit: 60,
            particles: {
                number: {
                    value: 90,
                    density: { enable: true, area: 900 },
                },
                color: { value: '#d714ac' },
                links: { enable: false },
                move: {
                    enable: !reducedMotion,
                    speed: 1.2,
                    random: true,
                },
                size: { value: { min: 1, max: 3 } },
                opacity: { value: 0.7 },
            },
            interactivity: {
                detectsOn: 'window',
                events: {
                    onHover: { enable: true, mode: 'attract' },
                },
                modes: {
                    attract: {
                        distance: 220,
                        duration: 0.4,
                        factor: 3,
                        speed: 1,
                    },
                },
            },
            detectRetina: true,
        },
    }).then((container) => {
        particleContainer = container;
        if (document.hidden && particleContainer) {
            particleContainer.pause();
        }
    });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (parallaxFrame) {
                cancelAnimationFrame(parallaxFrame);
                parallaxFrame = null;
            }
            if (particleContainer) particleContainer.pause();
            return;
        }

        if (!parallaxFrame && !reducedMotion) {
            parallaxFrame = requestAnimationFrame(parallaxLoop);
        }
        if (particleContainer) particleContainer.play();
    });
});
