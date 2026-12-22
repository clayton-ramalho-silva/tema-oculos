(() => {
    const home = document.querySelector('.eyewear-home');
    const desktop = window.matchMedia('(min-width: 56rem)');
    const canObserve = Boolean(home?.matches('[data-optimize-desktop], [data-optimize-mobile]') && 'IntersectionObserver' in window);

    for (const carousel of document.querySelectorAll('[data-home-carousel]')) {
        const slides = [...carousel.querySelectorAll('.eyewear-home-slide')];
        const controls = carousel.querySelector('[data-carousel-controls]');
        const status = carousel.querySelector('[data-carousel-status]');
        const toggle = controls.querySelector('[data-carousel-toggle]');
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        const seconds = Math.max(3, Math.min(10, Number(carousel.dataset.carouselAuto) || 6));
        let current = 0;
        let timer;
        let paused = false;
        let hovered = false;
        let inView = true;

        function showSlide(index, announce = true) {
            current = (index + slides.length) % slides.length;
            slides.forEach((slide, position) => { slide.hidden = position !== current; });
            if (announce) {
                const label = slides[current].querySelector('img').alt;
                status.textContent = `Campanha ${current + 1} de ${slides.length}${label ? `: ${label}` : ''}`;
            }
        }

        function scheduleRotation() {
            clearTimeout(timer);
            const optimized = canObserve && home.hasAttribute(desktop.matches ? 'data-optimize-desktop' : 'data-optimize-mobile');
            if (!toggle || paused || hovered || reducedMotion.matches || document.hidden
                || carousel.contains(document.activeElement) || !carousel.getClientRects().length || (optimized && !inView)) return;
            timer = setTimeout(() => {
                if (optimized) {
                    const bounds = carousel.getBoundingClientRect();
                    if (bounds.bottom <= 0 || bounds.top >= innerHeight) return;
                }
                showSlide(current + 1, false);
                scheduleRotation();
            }, seconds * 1000);
        }

        controls.addEventListener('click', (event) => {
            const button = event.target.closest('button');
            if (!button) return;
            if (button === toggle) {
                paused = !paused;
                // The Tray CDN can serve this script with a legacy charset.
                toggle.textContent = paused ? 'Retomar rota\u00e7\u00e3o' : 'Pausar rota\u00e7\u00e3o';
                scheduleRotation();
                return;
            }

            showSlide(current + Number(button.dataset.carouselStep));
        });

        controls.addEventListener('keydown', (event) => {
            const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
            if (!step) return;
            event.preventDefault();
            showSlide(current + step);
        });

        showSlide(0, false);
        carousel.classList.add('is-enhanced');
        controls.hidden = false;
        if (toggle) {
            function updateMotionPreference() {
                toggle.hidden = reducedMotion.matches;
                scheduleRotation();
            }

            if (carousel.hasAttribute('data-carousel-pause-hover')) {
                carousel.addEventListener('mouseenter', () => { hovered = true; scheduleRotation(); });
                carousel.addEventListener('mouseleave', () => { hovered = false; scheduleRotation(); });
            }
            carousel.addEventListener('focusin', scheduleRotation);
            carousel.addEventListener('focusout', (event) => {
                if (!carousel.contains(event.relatedTarget)) queueMicrotask(scheduleRotation);
            });
            document.addEventListener('visibilitychange', scheduleRotation);
            desktop.addEventListener('change', scheduleRotation);
            reducedMotion.addEventListener('change', updateMotionPreference);
            if (canObserve) {
                const observer = new IntersectionObserver(([entry]) => {
                    inView = entry.isIntersecting;
                    scheduleRotation();
                });
                observer.observe(carousel);
            }
            updateMotionPreference();
        }
    }

    const benefits = home?.querySelector('[data-benefits-carousel]');
    if (benefits) {
        const track = benefits.querySelector('#home-benefits');
        const items = [...track.children];
        const status = benefits.querySelector('[data-benefits-status]');

        for (const button of benefits.querySelectorAll('[data-benefits-step]')) {
            button.hidden = false;
            button.addEventListener('click', () => {
                const width = track.clientWidth;
                if (!width) return;
                const current = Math.round(track.scrollLeft / width);
                const next = (current + Number(button.dataset.benefitsStep) + items.length) % items.length;
                track.scrollTo({ left: next * width, behavior: 'instant' });
                status.textContent = items[next].querySelector('strong').textContent;
            });
        }
    }

    const countdown = document.querySelector('[data-operation-countdown]');
    if (countdown) {
        const deadline = Date.parse(countdown.closest('[data-operation-date]').querySelector('time').dateTime);
        const updateCountdown = () => {
            const remaining = deadline - Date.now();
            countdown.hidden = !(remaining > 0);
            if (countdown.hidden) return;
            const minutes = Math.ceil(remaining / 60000);
            const days = Math.floor(minutes / 1440);
            const hours = Math.floor(minutes / 60) % 24;
            countdown.textContent = `Faltam ${days} d, ${hours} h e ${minutes % 60} min`;
            setTimeout(updateCountdown, Math.min(remaining, remaining % 60000 || 60000));
        };
        updateCountdown();
    }

    for (const video of document.querySelectorAll('[data-home-video]')) {
        const button = video.querySelector('[data-home-video-play]');
        const needsConsent = video.hasAttribute('data-home-video-consent');
        const canLoad = () => !needsConsent || document.documentElement.dataset.eyewearMediaChoice === 'allow';
        function updateVideo() {
            if (!canLoad() && !video.contains(button)) video.replaceChildren(button);
            button.hidden = !canLoad();
        }
        button.addEventListener('click', () => {
            if (!canLoad()) return;
            const frame = document.createElement('iframe');
            frame.title = video.closest('section').querySelector('h2').textContent;
            frame.src = button.dataset.homeVideoPlay;
            frame.referrerPolicy = 'strict-origin-when-cross-origin';
            frame.allowFullscreen = true;
            video.replaceChildren(frame);
            frame.focus();
        });
        if (needsConsent) document.addEventListener('eyewear:media-preference', updateVideo);
        updateVideo();
    }

    const showcase = document.querySelector('[data-collection-showcase]');
    const collections = showcase?.querySelector('[data-collection-buttons]');
    if (!collections) return;

    const list = showcase.querySelector('.eyewear-home-products');
    const products = [...list.children];
    const choices = [...collections.querySelectorAll('button')];
    const status = showcase.querySelector('[data-collection-status]');

    collections.addEventListener('click', (event) => {
        const choice = event.target.closest('[data-collection]');
        if (!choice) return;

        const collection = choice.dataset.collection;
        let visible = 0;
        for (const product of products) {
            product.hidden = Boolean(collection && product.dataset.productCollection !== collection);
            if (!product.hidden) visible += 1;
        }
        choices.forEach((button) => button.setAttribute('aria-pressed', String(button === choice)));
        list.scrollLeft = 0;
        status.textContent = visible === 1 ? '1 produto exibido' : `${visible} produtos exibidos`;
    });

    collections.hidden = false;
})();
