(() => {
    const entries = [...document.querySelectorAll('[data-promotion-until]')].map((element) => ({
        element,
        end: Number(element.dataset.promotionUntil) * 1000,
        clock: element.querySelector('[data-promotion-clock]'),
        label: element.querySelector('[data-promotion-label]')
    })).filter(({ end }) => Number.isFinite(end) && end > 0);
    if (!entries.length) return;

    let timer;
    function updatePromotions() {
        clearTimeout(timer);
        if (document.hidden) return;
        let nextUpdate = Infinity;
        const now = Date.now();
        for (const { element, end, clock, label } of entries) {
            const remaining = end - now;
            if (remaining <= 0) {
                element.hidden = true;
                continue;
            }
            nextUpdate = Math.min(nextUpdate, remaining, clock ? 60000 : Infinity);
            if (!clock) continue;
            const minutes = Math.ceil(remaining / 60000);
            const days = Math.floor(minutes / 1440);
            const hours = Math.floor((minutes % 1440) / 60);
            const rest = minutes % 60;
            label.textContent = 'Tempo restante:';
            clock.dateTime = `P${days}DT${hours}H${rest}M`;
            clock.textContent = remaining < 60000 ? 'menos de 1 min' : `${days ? days + ' d ' : ''}${hours ? hours + ' h ' : ''}${rest} min`;
        }
        if (Number.isFinite(nextUpdate)) timer = setTimeout(updatePromotions, Math.min(nextUpdate, 2147483647));
    }
    document.addEventListener('visibilitychange', updatePromotions);
    updatePromotions();
})();
