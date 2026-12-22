(() => {
    const page = document.querySelector('[data-product-page]');
    if (!page) return;

    const buyControls = page.querySelector('[data-buy-product="box"]');
    const buyIcon = buyControls?.querySelector('[data-pdp-cta-icon]');
    const buyLabel = buyControls?.dataset.pdpCtaLabel;
    if (buyControls && (buyIcon || buyLabel)) {
        const addedIcons = new WeakMap();
        function styleBuyControl() {
            const button = buyControls.querySelector('#button-buy:is(button, a, input[type="submit"])')
                || buyControls.querySelector('button[type="submit"], input[type="submit"]');
            if (!button) return;

            if (button instanceof HTMLInputElement) {
                if (buyLabel && !button.name && button.value !== buyLabel) button.value = buyLabel;
                return;
            }
            if (buyLabel) {
                const nativeLabel = button.querySelector('.botao-commerce-img');
                const label = [...(nativeLabel?.childNodes ?? []), ...button.childNodes]
                    .find((node) => node.nodeType === Node.TEXT_NODE && node.data.trim());
                if (label) {
                    if (label.data !== buyLabel) label.data = buyLabel;
                    if (button.hasAttribute('aria-label') && button.getAttribute('aria-label') !== buyLabel) {
                        button.setAttribute('aria-label', buyLabel);
                    }
                }
            }
            if (buyIcon && !button.contains(addedIcons.get(button))) {
                const icon = buyIcon.content.firstElementChild?.cloneNode(true);
                if (!icon) return;
                button.prepend(icon);
                addedIcons.set(button, icon);
                button.classList.add('eyewear-pdp-buy-icon');
            }
        }
        new MutationObserver(styleBuyControl).observe(buyControls, { childList: true, characterData: true, subtree: true });
        styleBuyControl();
    }

    const payment = page.querySelector('[data-product-payment]');
    const refreshPayment = payment ? enhancePayment(payment) : null;

    function formatPaymentMethods(board) {
        const labelText = (node) => (node?.textContent || '').replace(/\s+/g, ' ').trim();
        const methods = board.querySelectorAll('.Forma1 > li');
        for (const method of methods) {
            const title = method.querySelector(':scope > a');
            const table = method.querySelector(':scope > table');
            if (!title || !table || !labelText(title)) continue;

            const disclosure = document.createElement('details');
            disclosure.className = 'eyewear-pdp-payment-method';
            disclosure.name = 'eyewear-payment-method';
            const summary = document.createElement('summary');
            const name = document.createElement('span');
            name.textContent = labelText(title);
            const logo = table.querySelector('img[src]');
            if (logo) {
                const icon = document.createElement('img');
                icon.src = logo.src;
                icon.alt = '';
                icon.width = 44;
                icon.height = 28;
                icon.loading = 'lazy';
                summary.append(icon);
            }
            summary.append(name);
            disclosure.append(summary);

            const conditions = document.createElement('div');
            conditions.className = 'eyewear-pdp-payment-conditions';
            const cells = table.rows[0]?.cells;
            const labels = cells?.[1]?.querySelectorAll('.item-parcela');
            const amounts = cells?.[2]?.querySelectorAll('.item-parcela');
            if (table.rows.length === 1 && cells.length === 4 && labels?.length && labels.length === amounts?.length) {
                const installments = document.createElement('table');
                installments.setAttribute('aria-label', `Condições de ${name.textContent}`);
                const header = installments.createTHead().insertRow();
                for (const text of ['Parcela', 'Valor']) {
                    const cell = document.createElement('th');
                    cell.scope = 'col';
                    cell.textContent = text;
                    header.append(cell);
                }
                const body = installments.createTBody();
                labels.forEach((label, index) => {
                    const row = body.insertRow();
                    const heading = document.createElement('th');
                    heading.scope = 'row';
                    heading.textContent = labelText(label);
                    row.append(heading);

                    const cell = row.insertCell();
                    const condition = labelText(amounts[index]);
                    const amount = labelText(amounts[index].querySelector('b, strong'));
                    if (amount && condition.startsWith(amount)) {
                        const value = document.createElement('strong');
                        value.textContent = amount;
                        cell.append(value);
                        const fee = condition.slice(amount.length).trim();
                        if (fee) {
                            const note = document.createElement('small');
                            note.textContent = fee;
                            cell.append(note);
                        }
                    } else {
                        cell.textContent = condition;
                    }
                });
                conditions.append(installments);
                const minimum = labelText(cells[3]);
                if (minimum) {
                    const note = document.createElement('p');
                    note.textContent = minimum;
                    conditions.append(note);
                }
                table.remove();
            } else {
                conditions.append(table);
            }
            disclosure.append(conditions);
            title.replaceWith(disclosure);
        }
    }

    function enhancePayment(panel) {
        const summary = panel.querySelector('summary');
        const content = panel.querySelector('[data-payment-content]');
        const status = panel.querySelector('[data-payment-status]');
        const fallback = panel.querySelector('[data-payment-fallback]');
        const fallbackOptions = fallback.querySelector('ul');
        let activeRequest;
        let loadedVariant;

        async function loadOptions(value) {
            if (!panel.open) return;
            const variant = /^[1-9]\d*$/.test(value) ? value : '0';
            if (variant === loadedVariant) return;
            activeRequest?.abort();
            loadedVariant = variant;
            content.replaceChildren();
            fallback.hidden = false;
            fallbackOptions.hidden = variant !== '0';
            if (!panel.dataset.paymentUrl) return;

            const request = new AbortController();
            activeRequest = request;
            status.hidden = false;
            status.textContent = 'Carregando formas de pagamento…';
            try {
                const address = panel.dataset.paymentUrl.replace(/%s|%25s/gi, variant);
                const url = new URL(address, window.location.href);
                if (url.origin !== window.location.origin) throw new Error('Origem de pagamento inválida');
                const response = await fetch(url, { signal: request.signal, redirect: 'error' });
                if (!response.ok) throw new Error('Formas de pagamento indisponíveis');
                const charset = response.headers.get('content-type')?.match(/charset\s*=\s*"?([\w-]+)/i)?.[1] || 'utf-8';
                const html = new TextDecoder(charset).decode(await response.arrayBuffer());
                if (request.signal.aborted) return;

                const template = document.createElement('template');
                template.innerHTML = html;
                const options = template.content.querySelector('.board');
                if (!options?.textContent.trim()) throw new Error('Sem formas de pagamento');
                formatPaymentMethods(options);
                content.replaceChildren(options);
                fallback.hidden = true;
                status.textContent = '';
                status.hidden = true;
            } catch {
                if (request.signal.aborted) return;
                loadedVariant = undefined;
                status.textContent = 'Não foi possível carregar todas as opções. Reabra esta seção para tentar novamente.';
            }
        }

        panel.addEventListener('toggle', () => {
            if (panel.open) loadOptions(page.querySelector('input[type="hidden"][name="variacao"]')?.value.trim());
        });
        page.addEventListener('click', (event) => {
            const link = event.target.closest('#showPaymentMethods');
            if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            panel.open = true;
            summary.focus({ preventScroll: true });
            panel.scrollIntoView({ block: 'start' });
        }, true);
        if (window.location.hash === '#formaPagto') panel.open = true;
        return loadOptions;
    }

    function enhanceGallery(gallery) {
        const media = gallery.querySelector('[data-product-media]');
        const thumbs = gallery.querySelector('[data-product-thumbs]');
        const photoStatus = gallery.querySelector('[data-gallery-status]');
        const name = page.querySelector('#product-title').textContent.trim();
        const baseFrames = [...media.children];
        const baseThumbs = [...thumbs.children];
        const viewer = gallery.querySelector('[data-photo-viewer]');
        const viewerImage = viewer?.querySelector('[data-viewer-image]');
        const viewerCounter = viewer?.querySelector('[data-viewer-counter]');
        const viewerSteps = viewer?.querySelectorAll('[data-photo-step]');
        const canOpenViewer = typeof viewer?.showModal === 'function';
        let selectedPhoto = 0;

        function selectPhoto(index, announce = false) {
            const frames = [...media.querySelectorAll('[data-product-frame]')];
            selectedPhoto = index;
            frames.forEach((frame, position) => {
                frame.hidden = position !== index;
                frame.classList.remove('is-zoomed');
                if (canOpenViewer) {
                    frame.setAttribute('aria-haspopup', 'dialog');
                    frame.setAttribute('aria-controls', viewer.id);
                }
            });
            [...thumbs.children].forEach((thumb, position) => {
                if (position === index) thumb.setAttribute('aria-current', 'true');
                else thumb.removeAttribute('aria-current');
            });
            media.scrollLeft = 0;
            if (viewer?.open) updateViewer(frames);
            else if (announce && frames.length) photoStatus.textContent = `Foto ${index + 1} de ${frames.length}`;
        }

        function updateViewer(frames) {
            const frame = frames[selectedPhoto];
            if (!frame) {
                viewer.close();
                return;
            }
            viewerImage.src = frame.href;
            viewerImage.alt = frame.querySelector('img').alt;
            viewerCounter.textContent = `Foto ${selectedPhoto + 1} de ${frames.length}`;
            viewerSteps.forEach((button) => { button.hidden = frames.length < 2; });
        }

        function stepPhoto(direction) {
            const count = media.querySelectorAll('[data-product-frame]').length;
            if (count > 1) selectPhoto((selectedPhoto + direction + count) % count);
        }

        function primaryClick(event) {
            return !event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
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
            if (!thumb || !primaryClick(event)) return;
            event.preventDefault();
            selectPhoto([...thumbs.children].indexOf(thumb), true);
        });

        media.addEventListener('pointermove', (event) => {
            if (event.pointerType !== 'mouse' || event.buttons) return;
            const frame = event.target.closest('[data-product-frame]');
            const img = frame?.querySelector('img');
            if (!img?.naturalWidth || !img.clientWidth || !img.clientHeight) return;
            const fit = Math.min(img.clientWidth / img.naturalWidth, img.clientHeight / img.naturalHeight);
            const scale = Math.min(2.5, 1 / fit);
            if (scale <= 1) return;

            const rect = frame.getBoundingClientRect();
            frame.style.setProperty('--pdp-zoom-scale', scale);
            frame.style.setProperty('--pdp-zoom-origin', `${(event.clientX - rect.left) / rect.width * 100}% ${(event.clientY - rect.top) / rect.height * 100}%`);
            frame.classList.add('is-zoomed');
        });
        media.addEventListener('pointerleave', () => {
            media.querySelector('.is-zoomed')?.classList.remove('is-zoomed');
        });

        if (canOpenViewer) {
            const close = viewer.querySelector('[data-photo-close]');
            close.addEventListener('click', () => viewer.close());
            viewerSteps.forEach((button) => {
                button.addEventListener('click', () => stepPhoto(Number(button.dataset.photoStep)));
            });
            viewer.addEventListener('keydown', (event) => {
                if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
                event.preventDefault();
                stepPhoto(event.key === 'ArrowLeft' ? -1 : 1);
            });
            viewer.addEventListener('close', () => {
                viewerImage.removeAttribute('src');
                media.querySelector('[data-product-frame]:not([hidden])')?.focus({ preventScroll: true });
            });
            media.addEventListener('click', (event) => {
                const frame = event.target.closest('[data-product-frame]');
                if (!frame || !primaryClick(event)) return;
                event.preventDefault();
                frame.classList.remove('is-zoomed');
                updateViewer([...media.querySelectorAll('[data-product-frame]')]);
                viewer.showModal();
            });
        }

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
                refreshPayment?.(variantId);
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
    }

    const gallery = page.querySelector('[data-product-gallery]');
    if (gallery) enhanceGallery(gallery);

    const details = page.querySelector('[data-product-details]');
    const tablist = details?.querySelector('[data-product-tabs]');
    const panels = details ? [...details.querySelectorAll('[data-product-panel]')] : [];
    if (!tablist || panels.length < 2) return;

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
        tabs.forEach((tab, position) => {
            const active = position === index;
            tab.tabIndex = active ? 0 : -1;
            tab.setAttribute('aria-selected', String(active));
            panels[position].hidden = !active;
        });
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
