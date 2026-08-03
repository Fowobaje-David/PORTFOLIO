document.addEventListener('DOMContentLoaded', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Preloader Animation Sequence
    const preloader = document.querySelector('.preloader');
    const bars = document.querySelectorAll('.bar');
    const textSpans = document.querySelectorAll('.preloader-text span');

    document.body.style.overflow = 'hidden';

    let delay = 300;
    textSpans.forEach((span, index) => {
        setTimeout(() => {
            span.style.transition = 'opacity 0.4s ease';
            span.style.opacity = '1';
        }, delay + (index * 50));
    });

    setTimeout(() => {
        bars.forEach((bar, index) => {
            setTimeout(() => {
                bar.style.transition = 'transform 0.6s cubic-bezier(0.76, 0, 0.24, 1)';
                bar.style.transform = 'scaleY(0)';
            }, index * 100);
        });

        setTimeout(() => {
            preloader.style.opacity = '0';
            preloader.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                preloader.style.display = 'none';
                document.body.style.overflow = '';

                triggerInitialFade();
                document.querySelector('.floating-nav')?.classList.add('revealed');
            }, 500);
        }, 800);

    }, reduceMotion ? 0 : 1800);


    // 2. Scroll Intersections (Fade up)
    const fadeElements = document.querySelectorAll('.scroll-fade');

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

    fadeElements.forEach(el => observer.observe(el));

    function triggerInitialFade() {
        const heroItems = document.querySelectorAll('#hero .scroll-fade');
        heroItems.forEach((item, idx) => {
            setTimeout(() => item.classList.add('visible'), idx * 150);
        });
    }

    // Stagger the project cards as they enter, so they cascade rather than pop.
    const projectItems = document.querySelectorAll('.project-item');
    const projectObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry, i) => {
            if (!entry.isIntersecting) return;
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, i * 90);
            obs.unobserve(entry.target);
        });
    }, { threshold: 0.1 });

    if (!reduceMotion) {
        projectItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(28px)';
            item.style.transition = 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1), box-shadow 0.45s ease, background-color 0.45s ease, border-color 0.45s ease';
            projectObserver.observe(item);
        });
    }


    // 3. Rotating Words Animation
    const rotatingWordElement = document.getElementById('rotating-word');
    if (rotatingWordElement) {
        const words = ['technical', 'human', 'financial', 'beautiful'];
        let currentIndex = 0;

        setInterval(() => {
            rotatingWordElement.style.transition = 'opacity 0.4s ease';
            rotatingWordElement.style.opacity = '0';

            setTimeout(() => {
                currentIndex = (currentIndex + 1) % words.length;
                rotatingWordElement.textContent = words[currentIndex];
                rotatingWordElement.style.opacity = '1';
            }, 400);
        }, 3000);
    }


    // 4. Scroll progress bar
    const progress = document.querySelector('.scroll-progress span');
    if (progress) {
        const updateProgress = () => {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
            progress.style.transform = `scaleX(${Math.min(ratio, 1)})`;
        };
        window.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();
    }


    // 5. Cursor spotlight, lerped so it trails the pointer instead of snapping
    const glow = document.querySelector('.cursor-glow');
    const finePointer = window.matchMedia('(pointer: fine)').matches;

    if (glow && finePointer && !reduceMotion) {
        let targetX = window.innerWidth / 2;
        let targetY = window.innerHeight / 2;
        let x = targetX;
        let y = targetY;

        window.addEventListener('mousemove', e => {
            targetX = e.clientX;
            targetY = e.clientY;
            glow.classList.add('active');
        }, { passive: true });

        document.addEventListener('mouseleave', () => glow.classList.remove('active'));

        (function render() {
            x += (targetX - x) * 0.09;
            y += (targetY - y) * 0.09;
            glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            requestAnimationFrame(render);
        })();
    }


    // 6. Project card tilt
    if (!reduceMotion && finePointer) {
        projectItems.forEach(card => {
            card.addEventListener('mousemove', e => {
                const rect = card.getBoundingClientRect();
                const px = (e.clientX - rect.left) / rect.width - 0.5;
                const py = (e.clientY - rect.top) / rect.height - 0.5;
                card.style.transform =
                    `perspective(1000px) rotateY(${px * 4}deg) rotateX(${-py * 4}deg) translateY(-6px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) translateY(0)';
            });
        });
    }


    // 7. Magnetic buttons
    if (!reduceMotion && finePointer) {
        document.querySelectorAll('.cmd-button, .email-link').forEach(el => {
            el.addEventListener('mousemove', e => {
                const rect = el.getBoundingClientRect();
                const mx = e.clientX - rect.left - rect.width / 2;
                const my = e.clientY - rect.top - rect.height / 2;
                el.style.transform = `translate(${mx * 0.18}px, ${my * 0.28 - 2}px)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
    }


    // 8. Nav: highlight the section currently in view
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = [...navLinks]
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if (sections.length) {
        const navObserver = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                navLinks.forEach(link =>
                    link.classList.toggle('active', link.getAttribute('href') === '#' + entry.target.id)
                );
            });
        }, { rootMargin: '-45% 0px -50% 0px' });

        sections.forEach(section => navObserver.observe(section));
    }
});
