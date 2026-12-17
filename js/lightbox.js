/**
 * lightbox.js — opens [data-lightbox] images full size.
 * Focus moves to the close button while open and returns afterwards.
 */
(function () {
    function initLightbox() {
        var lb = document.getElementById('lightbox');
        if (!lb) return;

        var lbImg   = lb.querySelector('.lightbox-img');
        var lbCap   = lb.querySelector('.lightbox-caption');
        var lbClose = lb.querySelector('.lightbox-close');
        var lbBack  = lb.querySelector('.lightbox-backdrop');
        var opener  = null;

        function open(el) {
            var img = el.querySelector('img');
            opener = el;
            lbImg.src = el.dataset.lightbox;
            lbImg.alt = img ? img.alt : (el.dataset.caption || '');
            lbCap.textContent = el.dataset.caption || '';
            lb.classList.add('open');
            document.body.style.overflow = 'hidden';
            requestAnimationFrame(function () { lbClose.focus(); });
        }

        function close() {
            if (!lb.classList.contains('open')) return;
            lb.classList.remove('open');
            document.body.style.overflow = '';
            if (opener) opener.focus();
            setTimeout(function () {
                if (!lb.classList.contains('open')) lbImg.src = '';
            }, 250);
        }

        document.querySelectorAll('[data-lightbox]').forEach(function (el) {
            el.addEventListener('click', function (e) {
                e.preventDefault();
                open(el);
            });
        });

        lbClose.addEventListener('click', close);
        lbBack.addEventListener('click', close);
        document.addEventListener('keydown', function (e) {
            if (!lb.classList.contains('open')) return;
            if (e.key === 'Escape') close();
            // Only one control inside: keep Tab on it
            if (e.key === 'Tab') { e.preventDefault(); lbClose.focus(); }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initLightbox);
    } else {
        initLightbox();
    }
})();
