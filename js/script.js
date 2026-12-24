// Marks the nav link for the section currently in view.
document.addEventListener('DOMContentLoaded', () => {
    const links = [...document.querySelectorAll('.nav-link')];
    const sections = links
        .map(link => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);

    if (!sections.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            const link = links.find(l => l.getAttribute('href') === '#' + entry.target.id);
            link.classList.toggle('active', entry.isIntersecting);
            if (entry.isIntersecting) link.setAttribute('aria-current', 'true');
            else link.removeAttribute('aria-current');
        });
    }, { rootMargin: '-45% 0px -50% 0px' });

    sections.forEach(section => observer.observe(section));
});
