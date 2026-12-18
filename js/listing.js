(() => {
    const form = document.querySelector('[data-product-listing]');
    if (!form) return;

    const query = new URLSearchParams(window.location.search);
    const order = form.querySelector('#listing-sort');
    const requestedOrder = query.get('order') || query.get('sort');
    if (order && requestedOrder && [...order.options].some((option) => option.value === requestedOrder)) {
        order.value = requestedOrder;
    }

    const viewControls = form.querySelector('[data-listing-view]');
    if (viewControls) {
        const products = form.querySelector('#listing-products');
        const buttons = [...viewControls.querySelectorAll('button[data-view]')];
        const preferenceKey = 'eyewear-listing-view';
        function showView(view) {
            products.classList.toggle('eyewear-listing-products--rows', view === 'list');
            for (const button of buttons) {
                button.setAttribute('aria-pressed', String(button.dataset.view === view));
            }
        }
        try {
            const preferredView = sessionStorage.getItem(preferenceKey);
            if (buttons.some((button) => button.dataset.view === preferredView)) showView(preferredView);
        } catch {
            // O formato inicial continua disponível se o armazenamento estiver bloqueado.
        }
        for (const button of buttons) {
            button.addEventListener('click', () => {
                showView(button.dataset.view);
                try { sessionStorage.setItem(preferenceKey, button.dataset.view); } catch {
                    // A troca continua funcionando na página atual.
                }
            });
        }
        viewControls.hidden = false;
    }

    const clearShapes = form.querySelector('[data-listing-clear-shapes]');
    if (clearShapes) {
        const shapes = [...form.querySelectorAll('[data-listing-shape]')];
        const updateShapes = () => {
            clearShapes.setAttribute('aria-pressed', String(!shapes.some((shape) => shape.checked)));
        };
        for (const shape of shapes) shape.addEventListener('change', updateShapes);
        clearShapes.addEventListener('click', () => {
            for (const shape of shapes) shape.checked = false;
            form.requestSubmit();
        });
        updateShapes();
        clearShapes.hidden = false;
    }

    const pagination = form.querySelector('.eyewear-listing-pagination');
    if (pagination) {
        const filterFields = /^(?:loja|categoria|palavra_busca|categories|brands?|availability|prices?|properties|propertie|variants?|order|sort)(?:\[\d*\])?$/;
        const filterEntries = [...query].filter(([key]) => filterFields.test(key));
        for (const link of pagination.querySelectorAll('a[href]')) {
            const destination = new URL(link.href);
            if (destination.origin !== window.location.origin) continue;

            const destinationFields = new Set([...destination.searchParams.keys()].map((key) => key.split('[')[0]));
            for (const [key, value] of filterEntries) {
                if (!destinationFields.has(key.split('[')[0])) {
                    destination.searchParams.append(key, value);
                }
            }
            if (destination.href !== link.href) link.href = destination.href;
        }
        const currentPage = pagination.querySelector('.eyewear-pagination-current');
        if (currentPage) currentPage.setAttribute('aria-current', 'page');
    }

    const toggle = form.querySelector('[data-listing-filter-toggle]');
    const panel = form.querySelector('#listing-filters');
    if (!toggle || !panel) return;

    const desktop = window.matchMedia('(min-width: 56rem)');
    const above = Boolean(form.querySelector('[data-listing-filters-above]'));
    function showFilters(open) {
        if (!open && panel.contains(document.activeElement)) toggle.focus();
        panel.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', () => showFilters(panel.hidden));
    if (!above) desktop.addEventListener('change', () => showFilters(desktop.matches));
    showFilters(above ? panel.querySelector('input:checked') !== null : desktop.matches);
    toggle.hidden = false;
})();
