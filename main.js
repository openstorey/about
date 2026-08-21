document.addEventListener('DOMContentLoaded', () => {
    const root = document.documentElement;
    const header = document.querySelector('.site-header');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const themeButtons = [...document.querySelectorAll('[data-theme-option]')];
    const heroImage = document.querySelector('.hero-image-main');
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
                'network-body': 'Different practices, shared curiosity.',
                'journal-eyebrow': 'The journal',
                'journal-title': 'Notes from the archive.',
                'journal-body': 'Ideas, process, and the connections between the things we make.',
                'journal-entry-1-title': 'Four disciplines. One living story.',
                'journal-entry-1-meta': 'Archive note / the ecosystem',
                'journal-entry-2-title': 'A studio built for collaboration.',
                'journal-entry-2-meta': 'Studio note / how we work',
                'journal-entry-3-title': 'Three entities. One ecosystem.',
                'journal-entry-3-meta': 'Network note / our collaborators'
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
                'network-body': 'Design, technology, and sound in conversation.',
                'journal-eyebrow': 'The journal',
                'journal-title': 'Signals from the studio.',
                'journal-body': 'Notes on craft, collaboration, and the ideas that stay in motion.',
                'journal-entry-1-title': 'Where craft meets frequency.',
                'journal-entry-1-meta': 'Signal note / the disciplines',
                'journal-entry-2-title': 'Build something that moves.',
                'journal-entry-2-meta': 'Studio note / our ecosystem',
                'journal-entry-3-title': 'Three connected studios.',
                'journal-entry-3-meta': 'Network note / our collaborators'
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
                'hero-title': 'Where Design,<br>Tech, <span class="hero-title-accent hero-title-accent-film">Film,</span><br>and <span class="hero-title-accent hero-title-accent-music">Music</span> meet.',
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
                'network-body': 'Different lenses, one shared purpose.',
                'journal-eyebrow': 'The journal',
                'journal-title': 'Notes from the open field.',
                'journal-body': 'Ideas, process, and the connections between the things we make.',
                'journal-entry-1-title': 'Four disciplines. One shared purpose.',
                'journal-entry-1-meta': 'Field note / the ecosystem',
                'journal-entry-2-title': 'From spark to legacy.',
                'journal-entry-2-meta': 'Studio note / how we work',
                'journal-entry-3-title': 'Connected spaces. Shared values.',
                'journal-entry-3-meta': 'Network note / our collaborators'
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

    const initialTheme = THEMES[root.dataset.theme] ? root.dataset.theme : 'living-archive';
    const themeAssets = {
        'living-archive': ['images/hero.png', 'images/design_preview.jpg', 'images/detail.png', 'images/autoyou.png', 'images/autoyou-logo.png', 'images/studio-hertz-logo.png'],
        'signal-sound': ['images/hero.png', 'images/design_preview.jpg', 'images/detail.png', 'images/autoyou.png', 'images/autoyou-logo.png', 'images/studio-hertz-logo.png'],
        'open-field': ['images/open-field-collage.png', 'images/open-field-map.png']
    };
    const heroImages = {
        'living-archive': { src: 'images/hero.png', alt: 'An open creative studio combining design workstations, technology, and a piano', width: 1024, height: 1024 },
        'signal-sound': { src: 'images/hero.png', alt: 'An open creative studio combining design workstations, technology, and a piano', width: 1024, height: 1024 },
        'open-field': { src: 'images/open-field-collage.png', alt: 'Editorial collage of a woman in a cap working at a laptop beside a studio speaker, camera, and piano keyboard', width: 1122, height: 1402 }
    };
    const warmedThemes = new Set();

    function updateCopy(theme) {
        const selected = THEMES[theme];
        Object.entries(selected.copy).forEach(([key, value]) => {
            const node = document.querySelector('[data-copy="' + key + '"]');
            if (node) node[key === 'hero-title' ? 'innerHTML' : 'textContent'] = value;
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
        if (heroImage && heroImages[theme]) {
            const image = heroImages[theme];
            heroImage.src = image.src;
            heroImage.alt = image.alt;
            heroImage.width = image.width;
            heroImage.height = image.height;
        }
        themeButtons.forEach(button => {
            button.setAttribute('aria-pressed', String(button.dataset.themeOption === theme));
        });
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
        return Promise.allSettled((themeAssets[theme] || []).map(preloadAsset)).then(() => {
            warmedThemes.add(theme);
        });
    }

    function warmOtherThemes() {
        const remaining = Object.keys(THEMES).filter(theme => !warmedThemes.has(theme));
        remaining.reduce((promise, theme) => promise.then(() => warmTheme(theme)), Promise.resolve());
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
        let pointerFrame = 0;
        let pointerClientX = 0;
        let pointerClientY = 0;
        hero.addEventListener('pointermove', event => {
            pointerClientX = event.clientX;
            pointerClientY = event.clientY;
            if (pointerFrame) return;
            pointerFrame = requestAnimationFrame(() => {
                const rect = hero.getBoundingClientRect();
                hero.style.setProperty('--pointer-x', ((pointerClientX - rect.left) / rect.width - 0.5) * 24);
                hero.style.setProperty('--pointer-y', ((pointerClientY - rect.top) / rect.height - 0.5) * 24);
                pointerFrame = 0;
            });
        });
        hero.addEventListener('pointerleave', () => {
            hero.style.setProperty('--pointer-x', 0);
            hero.style.setProperty('--pointer-y', 0);
        });
    }
});
