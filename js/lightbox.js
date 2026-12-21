/**
 * lightbox.js — opens [data-lightbox] images full size with keyboard
 * Left/Right navigation, image counter, and focus restoration.
 * Tab stays on the viewer's own buttons while it is open.
 */
(function () {
    function initLightbox() {
        var lb = document.getElementById('lightbox');
        if (!lb) return;
        // Mount at body root so position: fixed always fills the viewport
        if (lb.parentElement !== document.body) document.body.appendChild(lb);

        var items   = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
        var lbImg   = lb.querySelector('.lightbox-img');
        var lbCap   = lb.querySelector('.lightbox-caption');
        var lbCount = lb.querySelector('.lightbox-counter');
        var lbClose = lb.querySelector('.lightbox-close');
        var lbPrev  = lb.querySelector('.lightbox-nav--prev');
        var lbNext  = lb.querySelector('.lightbox-nav--next');
        var lbBack  = lb.querySelector('.lightbox-backdrop');
        // The viewer's buttons, in Tab order
        var lbFocus = [lbPrev, lbNext, lbClose].filter(Boolean);
        var index   = 0;
        var opener  = null;
        var request = 0;

        function preload(idx) {
            var el = items[(idx + items.length) % items.length];
            if (el) new Image().src = el.dataset.lightbox;
        }

        function show(idx) {
            index = (idx + items.length) % items.length;
            var el    = items[index];
            var img   = el.querySelector('img');
            var src   = el.dataset.lightbox;
            var token = ++request;

            function apply() {
                if (token !== request) return; // a later photo was asked for
                lbImg.src = src;
                lbImg.alt = img ? img.alt : (el.dataset.caption || '');
                lbCap.textContent = el.dataset.caption || '';
                if (lbCount) lbCount.textContent = (index + 1) + ' / ' + items.length;
                lb.classList.remove('is-loading');
            }

            if (!lbImg.getAttribute('src')) {
                // Nothing showing yet: let the first photo load in place
                apply();
            } else {
                // Swap photo, caption and counter together once the photo has
                // loaded, so the caption never describes a photo not yet shown
                lb.classList.add('is-loading');
                var next = new Image();
                next.onload = next.onerror = apply;
                next.src = src;
            }

            preload(index + 1);
            preload(index - 1);
        }

        function open(el) {
            opener = el;
            show(items.indexOf(el));
            lb.classList.add('open');
            document.body.style.overflow = 'hidden';
            requestAnimationFrame(function () { lbClose.focus(); });
        }

        function close() {
            if (!lb.classList.contains('open')) return;
            request++; // drop any photo still loading
            lb.classList.remove('open', 'is-loading');
            document.body.style.overflow = '';
            if (opener) opener.focus();
            setTimeout(function () {
                if (!lb.classList.contains('open')) lbImg.src = '';
            }, 250);
        }

        function trapTab(e) {
            var first = lbFocus[0];
            var last  = lbFocus[lbFocus.length - 1];
            var at    = lbFocus.indexOf(document.activeElement);
            if (e.shiftKey && at <= 0) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && (at === -1 || at === lbFocus.length - 1)) {
                e.preventDefault();
                first.focus();
            }
        }

        items.forEach(function (el) {
            el.addEventListener('click', function (e) {
                e.preventDefault();
                open(el);
            });
        });

        if (lbPrev) lbPrev.addEventListener('click', function () { show(index - 1); });
        if (lbNext) lbNext.addEventListener('click', function () { show(index + 1); });
        lbClose.addEventListener('click', close);
        lbBack.addEventListener('click', close);

        document.addEventListener('keydown', function (e) {
            if (!lb.classList.contains('open')) return;
            if (e.key === 'Escape') close();
            else if (e.key === 'ArrowLeft') show(index - 1);
            else if (e.key === 'ArrowRight') show(index + 1);
            else if (e.key === 'Tab') trapTab(e);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initLightbox);
    } else {
        initLightbox();
    }
})();
