(() => {
    const header = document.querySelector('.eyewear-header');
    if (!header) return;

    const navHome = header.querySelector('#category-nav-home');
    const nav = navHome.querySelector('nav');
    const drawer = header.querySelector('#menu-mobile');
    const drawerNav = drawer.querySelector('#category-nav-drawer');
    const toggle = header.querySelector('#menu-toggle');
    const contact = header.querySelector('.eyewear-contact-details');
    const desktop = window.matchMedia('(min-width: 56rem)');
    const categories = nav.querySelectorAll('.eyewear-category-list > li > details');

    for (const category of categories) {
        category.addEventListener('toggle', () => {
            if (!desktop.matches || !category.open) return;

            for (const other of categories) {
                if (other !== category) other.open = false;
            }

            const dropdown = category.querySelector(':scope > .eyewear-category-dropdown');
            category.classList.remove('eyewear-dropdown-end');
            if (dropdown.getBoundingClientRect().right > document.documentElement.clientWidth - 12) {
                category.classList.add('eyewear-dropdown-end');
            }
        });
    }

    document.addEventListener('click', (event) => {
        if (contact?.open && !contact.contains(event.target)) contact.open = false;
        if (!desktop.matches || nav.contains(event.target)) return;
        for (const category of categories) category.open = false;
    });

    contact?.addEventListener('keydown', (event) => {
        if (event.key !== 'Escape' || !contact.open) return;
        contact.open = false;
        contact.querySelector('summary').focus();
        event.preventDefault();
    });

    nav.addEventListener('keydown', (event) => {
        if (!desktop.matches || event.key !== 'Escape') return;

        const expanded = event.target.closest('details[open]');
        if (expanded) {
            expanded.open = false;
            expanded.querySelector('summary').focus();
            event.preventDefault();
        }
    });

    if (typeof drawer.showModal !== 'function') return;

    const search = header.querySelector('.eyewear-search');
    const actions = header.querySelector('.eyewear-header-actions');

    function placeSearch() {
        const alreadyPlaced = desktop.matches ? search.nextElementSibling === actions : actions.nextElementSibling === search;
        if (alreadyPlaced) return;
        const focused = document.activeElement;
        if (desktop.matches) actions.before(search);
        else actions.after(search);
        if (search.contains(focused)) focused.focus({ preventScroll: true });
    }

    toggle.addEventListener('click', () => {
        drawerNav.append(nav);
        drawer.showModal();
    });

    drawer.addEventListener('close', () => {
        navHome.append(nav);
        if (!desktop.matches) toggle.focus();
    });

    drawer.addEventListener('click', (event) => {
        if (event.target === drawer && event.clientX > drawer.getBoundingClientRect().right) {
            drawer.close();
        }
    });

    desktop.addEventListener('change', () => {
        placeSearch();
        if (drawer.open) drawer.close();
        for (const category of categories) category.open = false;
    });

    placeSearch();
    header.classList.add('eyewear-menu-enhanced');
    toggle.hidden = false;
})();
