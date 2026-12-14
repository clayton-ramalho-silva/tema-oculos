(() => {
    const root = document.documentElement;
    const drawer = document.querySelector('[data-cart-drawer]');
    const cartLink = document.querySelector('[data-cart-open]');
    if (!drawer || !cartLink || typeof drawer.showModal !== 'function') return;

    const status = drawer.querySelector('[data-cart-status]');
    const retry = drawer.querySelector('[data-cart-retry]');
    const empty = drawer.querySelector('[data-cart-empty]');
    const list = drawer.querySelector('[data-cart-items]');
    const titleCount = drawer.querySelector('[data-cart-drawer-count]');
    const subtotal = drawer.querySelector('[data-cart-subtotal]');
    const subtotalValue = drawer.querySelector('[data-cart-subtotal-value]');
    const close = drawer.querySelector('[data-cart-close]');
    const recommendations = drawer.querySelector('[data-cart-recommendations]');
    const suggestions = drawer.querySelector('[data-cart-suggestions]');
    const quickButtons = [...document.querySelectorAll('[data-cart-add]')];
    const removals = new WeakMap();
    const numberFormat = new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
    const parser = document.createElement('template');
    const quoteScope = root.dataset.catalogQuote || '';
    const quoteItems = new Set(quoteScope.split(','));
    const quoteProduct = (productId) => quoteScope === 'all' || quoteItems.has(productId);

    let returnFocus;
    let readVersion = 0;
    let suggestionVersion = 0;
    let writing = false;
    let unreconciledSession = '';
    let lastSession = session();

    function session() {
        const value = root.dataset.session || '';
        return /^[A-Za-z0-9_-]{1,128}$/.test(value) ? value : '';
    }

    function identifiedCustomer() {
        return Array.isArray(window.dataLayer) && window.dataLayer.some((entry) => id(entry?.customerId));
    }

    function id(value) {
        const text = String(value ?? '');
        return /^[1-9]\d*$/.test(text) && Number.isSafeInteger(Number(text)) ? text : '';
    }

    function enabled(value) {
        return value === true || value === 1 || value === '1';
    }

    function hasValue(value) {
        if (Array.isArray(value)) return value.length > 0;
        if (value && typeof value === 'object') return Object.keys(value).length > 0;
        return !['', '0', '[]', '{}', 'false', 'null'].includes(String(value ?? '').trim());
    }

    function safeUrl(value) {
        if (typeof value !== 'string' || !value) return '';
        try {
            const url = new URL(value, window.location.origin);
            return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
        } catch {
            return '';
        }
    }

    function plainText(value) {
        parser.innerHTML = String(value ?? '').replace(/<br\s*\/?\s*>/gi, ' · ');
        return parser.content.textContent.trim();
    }

    function element(tag, className, content = '') {
        const node = document.createElement(tag);
        if (className) node.className = className;
        node.textContent = content;
        return node;
    }

    function cents(amount) {
        const value = typeof amount === 'number' ? String(amount) : amount;
        if (typeof value !== 'string' || !/^\d+(?:\.\d+)?$/.test(value.trim())) return null;
        const price = Math.round(Number(value) * 100);
        return Number.isSafeInteger(price) ? price : null;
    }

    function formatPrice(value) {
        return `${drawer.dataset.cartCurrency} ${numberFormat.format(value / 100)}`;
    }

    function formatCount(value) {
        return `${value} ${value === 1 ? 'item' : 'itens'}`;
    }

    async function request(path, { method = 'GET', payload, headers = {}, emptyOn404 = false } = {}) {
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 9000);
        try {
            const response = await fetch(path, {
                method,
                headers: { Accept: 'application/json', ...headers, ...(payload && { 'Content-Type': 'application/json' }) },
                body: payload && JSON.stringify(payload),
                credentials: 'same-origin',
                cache: 'no-store',
                signal: controller.signal
            });

            if (emptyOn404 && response.status === 404) return [];
            if (!response.ok) throw new Error('Tray cart request failed');
            if (response.status === 204) return null;
            const data = await response.json();
            if (Number(data?.code) >= 400) throw new Error('Tray rejected cart request');
            return data;
        } finally {
            window.clearTimeout(timeout);
        }
    }

    function imageNode(image) {
        const item = image?.thumbs?.[90];
        const source = safeUrl(item?.https || item?.http || image?.https || image?.http);
        const container = element('span', 'eyewear-cart-image');
        container.setAttribute('aria-hidden', 'true');
        if (source) {
            const img = document.createElement('img');
            img.src = source;
            img.alt = '';
            img.width = img.height = 72;
            img.loading = 'lazy';
            img.decoding = 'async';
            container.append(img);
        }
        return container;
    }

    function rowsFrom(data) {
        if (!Array.isArray(data)) throw new Error('Invalid Tray cart response');

        return data.map(({ Cart: item }) => {
            const product = id(item?.product_id);
            const quantity = Number(item?.quantity);
            if (!product || !Number.isSafeInteger(quantity) || quantity < 1) {
                throw new Error('Invalid Tray cart item');
            }
            const nativeVariant = id(item.variant_id);
            const variant = nativeVariant || '0';
            const additional = typeof item.additional_information === 'string' ? item.additional_information : '';
            const [title, ...details] = String(item.product_name ?? '').split(/<br\b[^>]*>/i);
            const baseName = plainText(title);
            const detailLabel = plainText(details.join(' · '));
            const name = [baseName, detailLabel].filter(Boolean).join(' · ') || 'Produto';
            const price = cents(item.price);
            const lineTotal = price === null ? null : price * quantity;
            return {
                product,
                variant,
                additional,
                key: JSON.stringify([product, variant, additional]),
                name,
                baseName,
                variantLabel: nativeVariant ? detailLabel : '',
                quantity,
                price: Number.isSafeInteger(lineTotal) ? lineTotal : null,
                url: safeUrl(item.product_url?.https || item.product_url?.http),
                image: item.product_image,
                useNative: enabled(item.is_kit) || hasValue(item.variants_kit) || hasValue(item.additional_info_kit)
                    || hasValue(item.bought_together_id) || (hasValue(item.additional_information) && !additional)
                    || (hasValue(item.variant_id) && !nativeVariant)
            };
        });
    }

    function itemNode(row, removeInDrawer) {
        const node = element('li', 'eyewear-cart-item');
        const content = element('div');
        const label = element('h3');
        const title = row.variantLabel && row.baseName ? row.baseName : row.name;
        if (row.url) {
            const link = element('a', '', title);
            link.href = row.url;
            label.append(link);
        } else {
            label.textContent = title;
        }
        content.append(label);
        if (row.variantLabel) content.append(element('p', '', row.variantLabel));
        const additional = plainText(row.additional);
        if (additional && additional !== row.variantLabel) content.append(element('p', '', additional));
        const values = element('div', 'eyewear-cart-item-values');
        values.append(element('p', '', `Quantidade: ${row.quantity}`));
        if (row.price !== null) {
            const line = element('p');
            line.append(element('strong', '', formatPrice(row.price)));
            values.append(line);
        }
        content.append(values);

        const actions = element('div', 'eyewear-cart-item-actions');
        const edit = element('a', '', removeInDrawer ? 'Alterar quantidade' : 'Editar no carrinho');
        edit.href = cartLink.href;
        edit.setAttribute('aria-label', `${edit.textContent}: ${row.name}`);
        actions.append(edit);
        if (removeInDrawer) {
            const button = element('button', '', 'Remover');
            button.type = 'button';
            button.dataset.cartRemove = '';
            button.setAttribute('aria-label', `Remover ${row.name}`);
            button.disabled = writing;
            removals.set(button, row);
            actions.append(button);
        }
        content.append(actions);
        node.append(imageNode(row.image), content);
        return node;
    }

    async function updateRecommendations(rows) {
        const version = ++suggestionVersion;
        recommendations.hidden = true;
        suggestions.replaceChildren();
        const store = id(root.dataset.store);
        const names = [...new Set(rows.filter(({ product }) => !quoteProduct(product)).map(({ baseName }) => baseName).filter(Boolean))].slice(0, 2);
        if (!store || !names.length) return;

        const query = new URLSearchParams(names.map((name, index) => [`related_product_${index + 1}`, name]));
        try {
            const data = await request(`/cart-api/partners/v1/products/related?${query}`, {
                headers: { 'Store-id': store, 'Content-Type': 'application/json' }
            });
            if (version !== suggestionVersion || !drawer.open || !Array.isArray(data?.RelatedProducts)) return;

            const alreadyShown = new Set(rows.map((row) => row.product));
            for (const product of data.RelatedProducts) {
                const productId = id(product?.id);
                const url = safeUrl(product?.url);
                if (!productId || alreadyShown.has(productId) || !url || !product.name) continue;
                alreadyShown.add(productId);
                const link = element('a');
                link.href = url;
                link.append(imageNode(product.images?.[0]), element('span', '', plainText(product.name)));
                const row = element('li', 'eyewear-cart-suggestion');
                row.append(link);
                if (!identifiedCustomer() && !quoteProduct(productId) && product.has_variation === false
                    && product.is_kit === false && product.has_additional_info === false) {
                    const add = element('button', 'eyewear-button', 'Adicionar');
                    add.type = 'button';
                    add.dataset.cartAdd = productId;
                    add.dataset.cartProductLink = url;
                    add.setAttribute('aria-label', `Adicionar ${plainText(product.name)} à sacola`);
                    add.disabled = writing;
                    row.append(add);
                }
                suggestions.append(row);
                if (suggestions.children.length === 2) break;
            }
            recommendations.hidden = !suggestions.children.length;
        } catch {
            // Recommendations are optional. Keep the cart available if the service is disabled or unreachable.
        }
    }

    function setStatus(message = '', error = false) {
        status.toggleAttribute('data-cart-error', error);
        status.textContent = message;
    }

    function clearDrawer() {
        ++suggestionVersion;
        list.replaceChildren();
        suggestions.replaceChildren();
        titleCount.hidden = true;
        subtotal.hidden = true;
        empty.hidden = true;
        recommendations.hidden = true;
        retry.hidden = true;
    }

    function render(rows, count) {
        const duplicateKeys = new Map();
        for (const row of rows) duplicateKeys.set(row.key, (duplicateKeys.get(row.key) || 0) + 1);
        const resetFocus = list.contains(document.activeElement);
        list.replaceChildren(...rows.map((row) => itemNode(row, !row.useNative && duplicateKeys.get(row.key) === 1)));
        if (resetFocus) close.focus();
        titleCount.textContent = formatCount(count);
        titleCount.hidden = false;
        empty.hidden = rows.length > 0;
        const value = rows.reduce((sum, row) => sum + row.price, 0);
        subtotal.hidden = !rows.length || rows.some((row) => row.price === null) || !Number.isSafeInteger(value);
        subtotalValue.textContent = subtotal.hidden ? '' : formatPrice(value);
        retry.hidden = true;
        updateRecommendations(rows);
    }

    async function refresh({ loading = false, message = '', error = false } = {}) {
        const version = ++readVersion;
        const sessionId = session();
        if (loading && drawer.open) setStatus('Carregando sua sacola…');

        try {
            if (!sessionId) throw new Error('Tray session unavailable');
            const data = await request(`/web_api/cart/${encodeURIComponent(sessionId)}`, { emptyOn404: true });
            if (version !== readVersion || sessionId !== session()) return;
            const rows = rowsFrom(data);
            if (sessionId === unreconciledSession) unreconciledSession = '';
            const count = rows.reduce((sum, row) => sum + row.quantity, 0);
            for (const counter of document.querySelectorAll('[data-cart="amount"]')) counter.textContent = count;

            if (drawer.open) {
                render(rows, count);
                setStatus(message, error);
            }
        } catch {
            if (version === readVersion && drawer.open) {
                clearDrawer();
                setStatus('Não foi possível atualizar a sacola. Confira os itens no carrinho ou tente carregar novamente.', true);
                retry.hidden = false;
            }
        }
    }

    function setBusy(value) {
        writing = value;
        list.setAttribute('aria-busy', String(value));
        for (const button of document.querySelectorAll('[data-cart-add], [data-cart-remove]')) button.disabled = value;
        retry.disabled = value;
    }

    function openDrawer(trigger) {
        if (drawer.open) return;
        returnFocus = trigger;
        clearDrawer();
        setStatus('Carregando sua sacola…');
        drawer.showModal();
        root.classList.add('eyewear-cart-open');
        close.focus();
    }

    cartLink.addEventListener('click', (event) => {
        if (!session() || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        openDrawer(cartLink);
        if (!writing) refresh();
    });

    drawer.addEventListener('close', () => {
        root.classList.remove('eyewear-cart-open');
        ++suggestionVersion;
        if (returnFocus?.isConnected && !returnFocus.disabled) returnFocus.focus();
        else cartLink.focus();
    });

    drawer.addEventListener('click', (event) => {
        if (event.target === drawer && event.clientX < drawer.getBoundingClientRect().left) drawer.close();
    });

    retry.addEventListener('click', async () => {
        if (writing) return;
        const refocus = document.activeElement === retry;
        await refresh({ loading: true });
        if (refocus && drawer.open && retry.hidden) close.focus();
    });

    list.addEventListener('click', async (event) => {
        const button = event.target.closest('[data-cart-remove]');
        const row = removals.get(button);
        const sessionId = session();
        if (!row || !sessionId || writing) return;
        const refocus = button === document.activeElement;
        setBusy(true);
        ++readVersion;
        setStatus('Removendo item…');
        const query = new URLSearchParams({ additional_information: row.additional });
        const path = `/web_api/carts/${encodeURIComponent(sessionId)}/${row.product}/${row.variant}?${query}`;
        try {
            await request(path, { method: 'DELETE' });
            await refresh({ message: sessionId === session() ? 'Sacola atualizada.' : '' });
        } catch {
            if (sessionId === session()) {
                await refresh({ message: 'A remoção não foi confirmada. Confira os itens da sacola.', error: true });
            } else {
                await refresh();
            }
        } finally {
            setBusy(false);
            if (refocus && drawer.open) (list.querySelector('[data-cart-remove]') || close).focus();
        }
    });

    async function eligibleProduct(productId) {
        const { Product: product } = await request(`/web_api/products/${productId}`);
        return id(product?.id) === productId
            && enabled(product.available_for_purchase ?? product.available)
            && !enabled(product.upon_request)
            && !enabled(product.has_variation)
            && !enabled(product.is_kit)
            && Array.isArray(product.Variant) && !product.Variant.length
            && Array.isArray(product.AdditionalInfos) && !product.AdditionalInfos.length;
    }

    document.addEventListener('click', async (event) => {
        const button = event.target.closest('[data-cart-add]');
        if (!button || button.hidden || writing) return;
        const sessionId = session();
        const product = id(button.dataset.cartAdd);
        const productLink = safeUrl(button.dataset.cartProductLink);
        const refocus = drawer.contains(button) && button === document.activeElement;
        if (!product) return;
        function openProduct() { if (productLink) window.location.assign(productLink); }
        if (!sessionId || identifiedCustomer() || quoteProduct(product)) {
            openProduct();
            return;
        }
        if (sessionId === unreconciledSession) {
            openDrawer(button);
            await refresh({
                message: 'Confira a sacola antes de adicionar o produto novamente.',
                error: true
            });
            return;
        }

        setBusy(true);
        ++readVersion;
        try {
            const eligible = await eligibleProduct(product).catch(() => false);
            if (!eligible || sessionId !== session() || identifiedCustomer()) {
                openProduct();
                return;
            }
            openDrawer(button);
            setStatus('Adicionando produto…');
            try {
                await request('/web_api/cart/', {
                    method: 'POST',
                    payload: { Cart: { session_id: sessionId, product_id: Number(product), quantity: 1 } }
                });
                await refresh({ message: sessionId === session() ? 'Produto adicionado à sacola.' : '' });
            } catch {
                if (sessionId === session()) unreconciledSession = sessionId;
                await refresh({
                    message: sessionId === session() ? 'A adição não foi confirmada. Confira a sacola antes de tentar novamente.' : '',
                    error: true
                });
            }
        } finally {
            setBusy(false);
            if (refocus && drawer.open) close.focus();
        }
    });

    function updateCapabilities() {
        const ready = Boolean(session());
        if (ready) {
            cartLink.setAttribute('aria-haspopup', 'dialog');
            cartLink.setAttribute('aria-controls', drawer.id);
        } else {
            cartLink.removeAttribute('aria-haspopup');
            cartLink.removeAttribute('aria-controls');
        }

        const quickAdd = ready && !identifiedCustomer();
        for (const button of quickButtons) {
            button.hidden = !quickAdd;
            const details = button.parentElement.querySelector('.eyewear-product-action');
            if (details) details.hidden = quickAdd;
        }
    }

    function syncCart() {
        updateCapabilities();
        if (session() && !writing) refresh();
    }

    new MutationObserver(() => {
        const nextSession = session();
        if (nextSession === lastSession) return;
        lastSession = nextSession;
        unreconciledSession = '';
        ++readVersion;
        updateCapabilities();
        if (!drawer.open) return;
        clearDrawer();
        if (!writing) refresh({ loading: true });
    }).observe(root, { attributes: true, attributeFilter: ['data-session'] });
    root.addEventListener('tray-session-loaded', updateCapabilities);
    root.addEventListener('eyewear:cart-preview-updated', syncCart);
    window.addEventListener('pageshow', (event) => { if (event.persisted) syncCart(); });
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') syncCart(); });

    const previewEvents = [
        'tray:cart_preview:added_item', 'tray:cart_preview:removed_item',
        'tray:cart_preview_modal:added_item', 'tray:cart_preview_modal:removed_item',
        'tray:cart_preview_lightwindow:added_item', 'tray:cart_preview_lightwindow:removed_item'
    ];
    if (typeof window.jQuery === 'function') window.jQuery(document).on(previewEvents.join(' '), syncCart);

    updateCapabilities();
})();
