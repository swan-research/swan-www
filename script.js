(() => {
    const header = document.getElementById('site-header');
    const heroBanner = document.querySelector('.hero-banner');

    // Subtle header hairline & wordmark reveal once the hero banner scrolls out of view
    const updateHeaderState = () => {
        if (!header) return;
        const scrolled = window.scrollY > 24;
        header.classList.toggle('is-scrolled', scrolled);

        if (heroBanner) {
            const rect = heroBanner.getBoundingClientRect();
            const pastBanner = rect.bottom <= header.offsetHeight + 12;
            header.classList.toggle('show-wordmark', pastBanner);
        }
    };

    window.addEventListener('scroll', updateHeaderState, { passive: true });
    window.addEventListener('resize', updateHeaderState, { passive: true });
    updateHeaderState();

    // Progressive scroll reveal for editorial sections
    const revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealItems.length) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
        );
        revealItems.forEach((el) => observer.observe(el));
    } else {
        revealItems.forEach((el) => el.classList.add('is-visible'));
    }

    // One-click email copy micro-interaction
    const copyBtn = document.getElementById('copy-email-btn');
    const copyStatus = document.getElementById('copy-status');
    let resetTimer;

    if (copyBtn) {
        copyBtn.addEventListener('click', async () => {
            const value = copyBtn.dataset.copy;
            if (!value) return;

            try {
                await navigator.clipboard.writeText(value);
            } catch {
                // Fallback for older or restricted clipboard contexts
                const ta = document.createElement('textarea');
                ta.value = value;
                ta.setAttribute('readonly', '');
                ta.style.position = 'absolute';
                ta.style.left = '-9999px';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }

            copyBtn.textContent = 'Copied';
            copyBtn.classList.add('is-copied');
            if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard.';

            clearTimeout(resetTimer);
            resetTimer = setTimeout(() => {
                copyBtn.textContent = 'Copy';
                copyBtn.classList.remove('is-copied');
                if (copyStatus) copyStatus.textContent = '';
            }, 2200);
        });
    }
})();
