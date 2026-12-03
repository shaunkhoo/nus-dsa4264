// Top bar: mobile menu toggle and the "Past projects" dropdown.
(function () {
    var nav = document.getElementById('site-nav');
    var menuToggle = document.querySelector('.menu-toggle');
    var dropdown = document.querySelector('.nav-dropdown');
    var dropdownToggle = dropdown && dropdown.querySelector('.nav-dropdown-toggle');

    function setMenu(open) {
        if (!nav || !menuToggle) return;
        nav.classList.toggle('is-open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.textContent = open ? 'Close' : 'Menu';
    }

    function setDropdown(open) {
        if (!dropdown || !dropdownToggle) return;
        dropdown.classList.toggle('is-open', open);
        dropdownToggle.setAttribute('aria-expanded', String(open));
    }

    if (menuToggle) {
        menuToggle.addEventListener('click', function () {
            setMenu(!nav.classList.contains('is-open'));
        });
    }

    if (dropdownToggle) {
        dropdownToggle.addEventListener('click', function () {
            setDropdown(!dropdown.classList.contains('is-open'));
        });
    }

    // Close on outside click
    document.addEventListener('click', function (e) {
        if (dropdown && !dropdown.contains(e.target)) setDropdown(false);
        if (nav && menuToggle && !nav.contains(e.target) && !menuToggle.contains(e.target)) setMenu(false);
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        if (dropdown && dropdown.classList.contains('is-open')) {
            setDropdown(false);
            dropdownToggle.focus();
        } else if (nav && nav.classList.contains('is-open')) {
            setMenu(false);
            menuToggle.focus();
        }
    });

    // Close the mobile menu after following an in-page link
    if (nav) {
        nav.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () {
                setMenu(false);
                setDropdown(false);
            });
        });
    }
})();
