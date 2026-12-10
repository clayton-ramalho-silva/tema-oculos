(() => {
    for (const carousel of document.querySelectorAll('[data-home-carousel]')) {
        const slides = [...carousel.querySelectorAll('.eyewear-home-slide')];
        const controls = carousel.querySelector('[data-carousel-controls]');
        const pages = [...controls.querySelectorAll('[data-carousel-slide]')];
        const status = carousel.querySelector('[data-carousel-status]');
        let current = 0;

        function showSlide(index, announce = true) {
            current = (index + slides.length) % slides.length;
            slides.forEach((slide, position) => { slide.hidden = position !== current; });
            pages.forEach((page, position) => {
                if (position === current) page.setAttribute('aria-current', 'true');
                else page.removeAttribute('aria-current');
            });
            if (announce) {
                const label = slides[current].querySelector('img').alt;
                status.textContent = `Campanha ${current + 1} de ${slides.length}${label ? `: ${label}` : ''}`;
            }
        }

        controls.addEventListener('click', (event) => {
            const button = event.target.closest('button');
            if (!button) return;

            const { carouselSlide, carouselStep } = button.dataset;
            showSlide(carouselSlide === undefined ? current + Number(carouselStep) : Number(carouselSlide));
        });

        controls.addEventListener('keydown', (event) => {
            const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
            if (!step) return;
            event.preventDefault();
            showSlide(current + step);
            pages[current].focus();
        });

        showSlide(0, false);
        carousel.classList.add('is-enhanced');
        controls.hidden = false;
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
