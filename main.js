document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const header = document.querySelector('.site-header');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const themeStatus = document.querySelector('.theme-status');
    const themeButtons = [...document.querySelectorAll('[data-theme-option]')];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const THEMES = {
        'living-archive': {
            name: 'Living Archive',
            copy: {
                'hero-eyebrow': 'The archive',
                'hero-title': 'Four disciplines. One living story.',
                'hero-body': 'OpenStorey is a creative studio where Design, Tech, Film, and Music meet. We build brands, products, experiences, and stories that move culture forward.',
                'hero-primary': 'Explore the work',
                'hero-secondary': 'Work with us',
                'hero-note': 'A living archive of ideas, objects, and experiences.',
                'hero-caption': 'Building better stories',
                'section-eyebrow': 'The archive / disciplines',
                'section-title': 'Explore by discipline. Connected by craft.',
                'section-lead': 'From visual identity to original sound, we make work that holds its shape and keeps moving.',
                'story-eyebrow': 'Studio story',
                'story-title': 'A studio built for collaboration and cultural impact.',
                'story-body': 'OpenStorey brings together a multidisciplinary team and a global network of collaborators. We partner with ambitious clients and independent creators to build timeless work that lives at the intersection of art, technology, and soul.',
                'story-link': 'About the studio',
                'network-title': 'Three entities. One ecosystem.',
                'network-body': 'Different practices, shared curiosity.'
            },
            disciplineCopy: {
                design: 'Brand identity, digital products, and spaces with clarity and character.',
                tech: 'Products and systems engineered for performance, scale, and human impact.',
                film: 'Narrative-led content and cinematic storytelling that captures culture.',
                music: 'Original music, sound design, and sonic identities that stay with you.'
            }
        },
        'signal-sound': {
            name: 'Signal / Sound',
            copy: {
                'hero-eyebrow': 'A creative studio',
                'hero-title': 'Make the disciplines resonate.',
                'hero-body': 'OpenStorey connects Design, Tech, Film, and Music into one signal—building ideas that are thoughtful, crafted, and felt.',
                'hero-primary': 'Explore the studio',
                'hero-secondary': 'Start a conversation',
                'hero-note': 'Currently open for new collaborations.',
                'hero-caption': 'Building better stories',
                'section-eyebrow': 'One signal. Four disciplines.',
                'section-title': 'Where craft meets frequency.',
                'section-lead': 'We build brands, products, stories, and sound that carry a clear point of view.',
                'story-eyebrow': 'Our ecosystem',
                'story-title': 'Build something that moves.',
                'story-body': 'Agile specialists under the OpenStorey umbrella, collaborating across disciplines to deliver integrated, future-facing work.',
                'story-link': 'Find your frequency',
                'network-title': 'Three connected studios. One shared signal.',
                'network-body': 'Design, technology, and sound in conversation.'
            },
            disciplineCopy: {
                design: 'Brand systems, visual language, and digital experiences that communicate with clarity.',
                tech: 'Web, apps, and tools engineered with precision—performant, scalable, and built to last.',
                film: 'Storytelling and production that move people—from concept to screen.',
                music: 'Sound design, original music, and sonic identities that elevate every experience.'
            }
        },
        'open-field': {
            name: 'Open Field',
            copy: {
                'hero-eyebrow': 'Open field',
                'hero-title': 'Where Design, Tech, Film, and Music meet.',
                'hero-body': 'An open ecosystem for making ideas, experiences, and culture that move people forward.',
                'hero-primary': 'Explore the ecosystem',
                'hero-secondary': 'Collaborate',
                'hero-note': 'Open to new collaborations.',
                'hero-caption': 'Building better stories',
                'section-eyebrow': 'The ecosystem',
                'section-title': 'Four disciplines. One shared purpose.',
                'section-lead': 'We bring together complementary minds and craft to design, build, tell, and compose work with impact. Hover or focus a discipline to explore.',
                'story-eyebrow': 'What we do',
                'story-title': 'From spark to legacy.',
                'story-body': 'Strategy to execution. Concept to craft. We build meaningful work across every touchpoint.',
                'story-link': 'See how we work',
                'network-title': 'Connected spaces. Shared values.',
                'network-body': 'Different lenses, one shared purpose.'
            },
            disciplineCopy: {
                design: "Brand, experience, and product design that's human and intentional.",
                tech: 'Engineering, platforms, and systems that scale beautiful ideas.',
                film: 'Storytelling and production that moves audiences and culture.',
                music: 'Original music, sound design, and sonic identities that resonate.'
            }
        }
    };

    console.assert(Object.keys(THEMES).length === 3, 'OpenStorey requires exactly three themes.');

    const initialTheme = THEMES[root.dataset.theme] ? root.dataset.theme : 'open-field';
    const themeAssets = ['images/hero.png', 'images/design_preview.jpg', 'images/detail.png', 'images/autoyou.png'];
    const warmedThemes = new Set();

    function updateCopy(theme) {
        const selected = THEMES[theme];
        Object.entries(selected.copy).forEach(([key, value]) => {
            const node = document.querySelector('[data-copy="' + key + '"]');
            if (node) node.textContent = value;
        });
        Object.entries(selected.disciplineCopy).forEach(([key, value]) => {
            const node = document.querySelector('[data-discipline-copy="' + key + '"]');
            if (node) node.textContent = value;
        });
        document.title = 'OpenStorey — ' + selected.name;
    }

    function setTheme(theme) {
        if (!THEMES[theme]) return;
        root.dataset.theme = theme;
        updateCopy(theme);
        themeButtons.forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.themeOption === theme));
        });
        try {
            localStorage.setItem('openstorey-theme', theme);
        } catch (error) {
            // Preference storage is optional.
        }
        if (themeStatus) {
            themeStatus.textContent = warmedThemes.has(theme)
                ? THEMES[theme].name + ' ready'
                : 'Loading ' + THEMES[theme].name;
        }
    }

    function preloadAsset(src) {
        return new Promise(resolve => {
            const image = new Image();
            image.decoding = 'async';
            image.onload = image.onerror = resolve;
            image.src = src;
        });
    }

    function warmTheme(theme) {
        if (warmedThemes.has(theme)) return Promise.resolve();
        return Promise.allSettled(themeAssets.map(preloadAsset)).then(() => {
            warmedThemes.add(theme);
            if (root.dataset.theme === theme && themeStatus) {
                themeStatus.textContent = THEMES[theme].name + ' ready';
            }
        });
    }

    function warmOtherThemes() {
        const remaining = Object.keys(THEMES).filter(theme => !warmedThemes.has(theme));
        remaining.reduce((promise, theme) => promise.then(() => warmTheme(theme)), Promise.resolve()).then(() => {
            if (themeStatus) themeStatus.textContent = 'All themes ready';
        });
    }

    setTheme(initialTheme);
    warmTheme(initialTheme).then(() => {
        const warm = () => warmOtherThemes();
        if ('requestIdleCallback' in window) window.requestIdleCallback(warm, { timeout: 1200 });
        else window.setTimeout(warm, 80);
    });

    themeButtons.forEach(button => button.addEventListener('click', () => setTheme(button.dataset.themeOption)));

    function updateHeader() {
        header?.classList.toggle('is-scrolled', window.scrollY > 16);
    }

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });

    navToggle?.addEventListener('click', () => {
        const open = navLinks.classList.toggle('is-open');
        navToggle.classList.toggle('is-open', open);
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });

    document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => link.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        navToggle?.classList.remove('is-open');
        navToggle?.setAttribute('aria-expanded', 'false');
        navToggle?.setAttribute('aria-label', 'Open navigation');
    }));

    document.querySelectorAll('a[href^="#"]').forEach(anchor => anchor.addEventListener('click', event => {
        const targetId = anchor.getAttribute('href');
        const target = targetId === '#' ? document.querySelector('#top') : document.querySelector(targetId);
        if (!target) return;
        event.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    }));

    const revealNodes = document.querySelectorAll('.reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
        revealNodes.forEach(node => node.classList.add('is-visible'));
    } else {
        const observer = new IntersectionObserver(entries => entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        }), { threshold: 0.12 });
        revealNodes.forEach(node => observer.observe(node));
    }

    document.querySelectorAll('.discipline-card').forEach(card => {
        ['mouseenter', 'focusin'].forEach(eventName => card.addEventListener(eventName, () => card.classList.add('is-active')));
        ['mouseleave', 'focusout'].forEach(eventName => card.addEventListener(eventName, event => {
            if (eventName === 'mouseleave' || !card.contains(event.relatedTarget)) card.classList.remove('is-active');
        }));
    });

    const hero = document.querySelector('.hero');
    if (!reduceMotion && hero) {
        hero.addEventListener('pointermove', event => {
            const rect = hero.getBoundingClientRect();
            hero.style.setProperty('--pointer-x', ((event.clientX - rect.left) / rect.width - 0.5) * 24);
            hero.style.setProperty('--pointer-y', ((event.clientY - rect.top) / rect.height - 0.5) * 24);
        });
    }
});
