(() => {
    const page = document.querySelector('[data-product-page]');
    if (!page) return;

    const buyControls = page.querySelector('[data-buy-product="box"]');
    const buyIcon = buyControls?.querySelector('[data-pdp-cta-icon]');
    const buyLabel = buyControls?.dataset.pdpCtaLabel;
    if (buyControls && (buyIcon || buyLabel)) {
        const enhanced = new WeakSet();
        function styleBuyControl() {
            const button = buyControls.querySelector('button[type="submit"], input[type="submit"], #button-buy');
            if (!button || enhanced.has(button)) return;
            enhanced.add(button);

            if (button instanceof HTMLInputElement) {
                if (buyLabel && button.type === 'submit' && !button.name) button.value = buyLabel;
                return;
            }
            if (!button.matches('button, a')) return;
            const label = [...button.childNodes].find((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
            if (buyLabel && label) {
                label.textContent = buyLabel;
                if (button.hasAttribute('aria-label')) button.setAttribute('aria-label', buyLabel);
            }
            if (buyIcon) {
                button.prepend(buyIcon.content.cloneNode(true));
                button.classList.add('eyewear-pdp-buy-icon');
            }
        }
        new MutationObserver(styleBuyControl).observe(buyControls, { childList: true, subtree: true });
        styleBuyControl();
    }

    const gallery = page.querySelector('[data-product-gallery]');
    const media = gallery.querySelector('[data-product-media]');
    const thumbs = gallery.querySelector('[data-product-thumbs]');
    const photoStatus = gallery.querySelector('[data-gallery-status]');
    const name = page.querySelector('#product-title').textContent.trim();
    const baseFrames = [...media.children];
    const baseThumbs = [...thumbs.children];

    function selectPhoto(index, announce = false) {
        const frames = [...media.querySelectorAll('[data-product-frame]')];
        for (const [position, frame] of frames.entries()) frame.hidden = position !== index;
        for (const [position, thumb] of [...thumbs.children].entries()) {
            if (position === index) thumb.setAttribute('aria-current', 'true');
            else thumb.removeAttribute('aria-current');
        }
        if (announce && frames.length) photoStatus.textContent = `Foto ${index + 1} de ${frames.length}`;
    }

    function makePhotoLink(source, index, total, thumbnail = '') {
        const link = document.createElement('a');
        const img = document.createElement('img');
        if (thumbnail) {
            link.href = `#pdp-photo-${index + 1}`;
            link.setAttribute('aria-label', `Ver foto ${index + 1} de ${total}`);
            img.src = thumbnail;
            img.alt = '';
            img.width = img.height = 64;
        } else {
            link.href = source;
            link.id = `pdp-photo-${index + 1}`;
            link.className = 'eyewear-pdp-frame';
            link.setAttribute('data-product-frame', '');
            img.src = source;
            img.alt = `${name} · Foto ${index + 1}`;
        }
        img.decoding = 'async';
        if (thumbnail || index > 0) img.loading = 'lazy';
        link.append(img);
        return link;
    }

    function showGallery(photos = []) {
        const focusInGallery = media.contains(document.activeElement) || thumbs.contains(document.activeElement);
        const count = photos.length;
        media.replaceChildren(...(count ? photos.map((photo, index) => makePhotoLink(photo.source, index, count)) : baseFrames));
        thumbs.replaceChildren(...(count
            ? photos.map((photo, index) => makePhotoLink(photo.source, index, count, photo.thumbnail))
            : baseThumbs));
        thumbs.hidden = thumbs.children.length <= 1;
        selectPhoto(0);
        photoStatus.textContent = '';
        if (focusInGallery) (thumbs.hidden ? media.querySelector('a') : thumbs.querySelector('a'))?.focus();
    }

    thumbs.addEventListener('click', (event) => {
        const thumb = event.target.closest('a');
        if (!thumb || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        selectPhoto([...thumbs.children].indexOf(thumb), true);
    });

    gallery.classList.add('is-enhanced');
    selectPhoto(0);

    function imageUrl(value) {
        if (typeof value !== 'string' || !value) return '';
        try {
            const url = new URL(value, window.location.href);
            return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
        } catch {
            return '';
        }
    }

    const variants = page.querySelector('[data-product-variants]');
    if (variants) {
        let selectedId = '';
        let currentRequest;
        let showingVariant = false;

        async function refreshVariant(candidate = '') {
            const input = page.querySelector('input[type="hidden"][name="variacao"]');
            const variantId = String(input ? input.value : candidate).trim();
            if (variantId === selectedId) return;
            selectedId = variantId;
            currentRequest?.abort();
            if (showingVariant) {
                showGallery();
                showingVariant = false;
            }
            if (!/^[1-9]\d*$/.test(variantId)) return;

            const request = new AbortController();
            currentRequest = request;
            try {
                const response = await fetch(`/web_api/variants/${variantId}`, { signal: request.signal });
                if (!response.ok) throw new Error('Variant images unavailable');
                const { Variant: variant } = await response.json();
                if (request.signal.aborted || currentRequest !== request) return;
                if (String(variant?.id) !== variantId || String(variant?.product_id) !== page.dataset.productId) return;

                const images = Array.isArray(variant.VariantImage) ? variant.VariantImage : [];
                const photos = images.flatMap((image) => {
                    const source = imageUrl(image.https || image.http);
                    if (!source) return [];
                    const preview = image.thumbs?.[90];
                    return [{ source, thumbnail: imageUrl(preview?.https || preview?.http) || source }];
                });
                if (photos.length) {
                    showGallery(photos);
                    showingVariant = true;
                }
            } catch {
                // The product's gallery remains available if the variant image request fails.
            }
        }

        variants.addEventListener('change', (event) => {
            const option = event.target;
            const singleSelect = option.matches('select') && variants.querySelectorAll('select').length === 1;
            const nativeRadio = option.matches('input[type="radio"]') && option.closest('.lista-radios-input');
            queueMicrotask(() => refreshVariant(singleSelect || nativeRadio ? option.value : ''));
        });
        variants.addEventListener('click', (event) => {
            const swatch = event.target.closest('.lista_cor_variacao li[data-id]');
            if (swatch) queueMicrotask(() => refreshVariant(swatch.dataset.id));
        });
        new MutationObserver(() => {
            if (page.querySelector('input[type="hidden"][name="variacao"]')) refreshVariant();
        }).observe(variants.closest('form') || variants, { childList: true, subtree: true, attributes: true, attributeFilter: ['value'] });
        refreshVariant();
    }

    const details = page.querySelector('[data-product-details]');
    const tablist = details?.querySelector('[data-product-tabs]');
    const panels = details ? [...details.querySelectorAll('[data-product-panel]')] : [];
    if (panels.length < 2) return;

    const tabs = panels.map((panel) => {
        const tab = document.createElement('button');
        tab.type = 'button';
        tab.id = `${panel.id}-tab`;
        tab.textContent = panel.querySelector('h2').textContent;
        tab.setAttribute('role', 'tab');
        tab.setAttribute('aria-controls', panel.id);
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tab.id);
        panel.tabIndex = 0;
        tablist.append(tab);
        return tab;
    });

    function selectTab(index, focus = false) {
        for (const [position, tab] of tabs.entries()) {
            const active = position === index;
            tab.tabIndex = active ? 0 : -1;
            tab.setAttribute('aria-selected', String(active));
            panels[position].hidden = !active;
        }
        if (focus) tabs[index].focus();
    }

    tablist.addEventListener('click', (event) => {
        const index = tabs.indexOf(event.target.closest('button'));
        if (index >= 0) selectTab(index);
    });
    tablist.addEventListener('keydown', (event) => {
        const index = tabs.indexOf(event.target);
        if (index < 0) return;
        const next = {
            ArrowLeft: (index - 1 + tabs.length) % tabs.length,
            ArrowRight: (index + 1) % tabs.length,
            Home: 0,
            End: tabs.length - 1
        }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        selectTab(next, true);
    });

    function showHash(focus = false) {
        const panelIndex = panels.findIndex((panel) => `#${panel.id}` === window.location.hash);
        if (panelIndex < 0) return false;
        selectTab(panelIndex);
        if (focus) {
            panels[panelIndex].focus({ preventScroll: true });
            panels[panelIndex].scrollIntoView({ block: 'start' });
        }
        return true;
    }

    page.querySelector('.eyewear-pdp-rating')?.addEventListener('click', () => {
        const index = panels.findIndex((panel) => panel.id === 'pdp-reviews');
        if (index >= 0) selectTab(index);
    });
    window.addEventListener('hashchange', () => showHash(true));
    if (!showHash()) selectTab(0);
    details.classList.add('is-enhanced');
    tablist.hidden = false;
})();
