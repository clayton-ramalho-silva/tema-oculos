(() => {
    const root = document.documentElement;
    const keyRoot = `eyewear:communication:${root.dataset.store}:`;
    const day = 86400000;

    function read(area, key) {
        try { return window[area].getItem(keyRoot + key); } catch { return null; }
    }

    function save(area, key, value) {
        try {
            window[area].setItem(keyRoot + key, value);
            return true;
        } catch {
            return false;
        }
    }

    const notice = document.querySelector('[data-privacy-notice]');
    if (notice) {
        const dismiss = notice.querySelector('[data-privacy-dismiss]');
        const next = notice.nextElementSibling?.querySelector('a[href], summary');
        notice.hidden = read('sessionStorage', 'notice') === 'closed';
        dismiss.hidden = false;
        dismiss.addEventListener('click', () => {
            notice.hidden = true;
            save('sessionStorage', 'notice', 'closed');
            (next || document.querySelector('#conteudo'))?.focus();
        });
    }

    const media = document.querySelector('[data-media-preferences]');
    if (media) {
        const key = 'media-v1';
        const controls = media.querySelector('[data-media-actions]');
        const status = media.querySelector('[data-media-status]');
        const buttons = [...controls.querySelectorAll('[data-media-choice]')];
        function storedChoice() {
            const [choice, expiry] = (read('localStorage', key) || '').split(':');
            return Number(expiry) > Date.now() && ['allow', 'deny'].includes(choice) ? choice : '';
        }
        function updateMedia(choice, persisted = true) {
            root.dataset.eyewearMediaChoice = choice;
            for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.mediaChoice === choice));
            const message = { allow: 'Vídeos incorporados permitidos.', deny: 'Vídeos incorporados bloqueados.' };
            status.textContent = (message[choice] || 'Vídeos incorporados ficam bloqueados até você escolher.') +
                (persisted ? '' : ' Escolha aplicada nesta página.');
            document.dispatchEvent(new Event('eyewear:media-preference'));
        }
        controls.hidden = false;
        updateMedia(storedChoice());
        for (const button of buttons) {
            button.addEventListener('click', () => {
                const choice = button.dataset.mediaChoice;
                updateMedia(choice, save('localStorage', key, `${choice}:${Date.now() + 180 * day}`));
            });
        }
        for (const link of document.querySelectorAll('[data-media-preferences-link]')) {
            link.addEventListener('click', (event) => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                media.open = true;
                media.querySelector('summary').focus({ preventScroll: true });
                media.scrollIntoView({ block: 'nearest' });
            });
        }
        window.addEventListener('storage', (event) => {
            if (event.key === keyRoot + key || event.key === null) updateMedia(storedChoice());
        });
    }

    if (typeof HTMLDialogElement === 'undefined' || typeof HTMLDialogElement.prototype.showModal !== 'function') return;
    const dialogs = [...document.querySelectorAll('[data-communication-dialog]')];
    if (!dialogs.length) return;
    const markers = [...document.querySelectorAll('.eyewear-auth-marker')];
    const pointer = matchMedia('(hover: hover) and (pointer: fine)');
    const startedAt = Date.now();
    const appearance = { age: 250, notice: 2000, newsletter: 5000, exit: 20000 };
    let shown = false;

    function sessionAudience() {
        const visible = markers.filter((marker) =>
            marker.getClientRects().length > 0 && getComputedStyle(marker).visibility !== 'hidden');
        if (visible.length !== 1) return '';
        return visible[0].dataset.loggedUser === 'true' ? 'logged' : 'guest';
    }

    function storageArea(dialog) {
        return dialog.dataset.popupFrequency === 'session' ? 'sessionStorage' : 'localStorage';
    }

    function available(dialog) {
        const record = read(storageArea(dialog), dialog.dataset.communicationDialog);
        return record !== 'shown' && !(Number(record) > Date.now());
    }

    function canInterrupt() {
        const active = document.activeElement;
        return !document.hidden
            && !active?.closest('input, textarea, select, [contenteditable="true"]')
            && ![...document.querySelectorAll('dialog[open], .modal.show, .modal.in, [aria-modal="true"]')]
                .some((element) => element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden');
    }

    function useLoggedVersion(dialog, audience) {
        if (dialog.dataset.communicationDialog !== 'exit' || audience !== 'logged') return;
        const title = dialog.querySelector('[data-dialog-logged-title]');
        const text = dialog.querySelector('[data-dialog-logged-text]');
        const link = dialog.querySelector('[data-dialog-logged-link]');
        if (title) dialog.querySelector('[data-dialog-title]').textContent = title.content.textContent;
        if (text) {
            const defaultText = dialog.querySelector('[data-dialog-text]');
            if (defaultText) defaultText.hidden = true;
            text.hidden = false;
        }
        if (link) {
            const defaultLink = dialog.querySelector('[data-dialog-link]');
            if (defaultLink) defaultLink.hidden = true;
            link.hidden = false;
        }
    }

    function openDialog(dialog, audience) {
        if (shown || !canInterrupt() || !available(dialog)) return false;
        const area = storageArea(dialog);
        if (!save(area, dialog.dataset.communicationDialog, area === 'sessionStorage' ? 'shown' : String(Date.now() + day))) return false;
        const previous = document.activeElement;
        useLoggedVersion(dialog, audience);
        const image = dialog.querySelector('[data-dialog-image]');
        if (image) image.replaceWith(image.content.cloneNode(true));
        dialog.addEventListener('close', () => {
            if (previous && previous !== document.body && previous.isConnected) previous.focus();
            else document.querySelector('#conteudo')?.focus({ preventScroll: true });
        }, { once: true });
        dialog.showModal();
        shown = true;
        return true;
    }

    function runAutomatic(exitIntent = false) {
        if (shown) return;
        const elapsed = Date.now() - startedAt;
        const audience = sessionAudience();
        let waiting = false;
        for (const dialog of dialogs) {
            const type = dialog.dataset.communicationDialog;
            const exitAllowed = pointer.matches ? exitIntent : dialog.hasAttribute('data-popup-mobile-delay');
            if (!available(dialog) || (type === 'exit' && !exitAllowed)) continue;
            const target = dialog.dataset.popupAudience;
            if (target !== 'all' && !audience && elapsed < 8000) {
                waiting = true;
                break;
            }
            if (target !== 'all' && target !== audience) continue;
            const delay = type === 'exit' && exitIntent ? 5000 : appearance[type];
            if (elapsed >= delay && openDialog(dialog, audience)) return;
            waiting = true;
            break;
        }
        if (!exitIntent && waiting && elapsed < 30000) setTimeout(runAutomatic, 500);
    }

    const exit = dialogs.find((dialog) => dialog.dataset.communicationDialog === 'exit');
    if (exit) document.addEventListener('pointerout', (event) => {
        if (event.pointerType !== 'mouse' || !pointer.matches || event.relatedTarget || event.clientY > 0 || Date.now() - startedAt < 5000) return;
        runAutomatic(true);
    });

    setTimeout(runAutomatic, 250);
})();
