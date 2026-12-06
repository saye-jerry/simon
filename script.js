document.addEventListener('DOMContentLoaded', function () {
    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    var toggle = document.getElementById('menuToggle');
    var nav = document.getElementById('mainNav');
    if (toggle && nav) {
        toggle.addEventListener('click', function () { nav.classList.toggle('open'); });
    }

    var form = document.getElementById('quoteForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var name = document.getElementById('customerName').value.trim();
            var phone = document.getElementById('customerPhone').value.trim();
            var product = document.getElementById('productType').value;
            var message = document.getElementById('message').value.trim();
            var text = 'Hello HIWUNET, my name is ' + name + '.\n' +
                (phone ? 'My phone: ' + phone + '\n' : '') +
                'I need: ' + product + '\n' +
                (message ? 'Details: ' + message : '');
            window.open('https://wa.me/250792827459?text=' + encodeURIComponent(text), '_blank');
        });
    }

    var items = Array.prototype.slice.call(document.querySelectorAll('.gallery-item'));
    var buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            buttons.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            var f = btn.getAttribute('data-filter');
            items.forEach(function (item) {
                var show = f === 'all' || item.getAttribute('data-kind') === f;
                item.classList.toggle('hidden', !show);
            });
        });
    });

    var box = document.getElementById('lightbox');
    if (box) {
        var img = document.getElementById('lightboxImage');
        var cap = document.getElementById('lightboxCaption');
        var current = 0;
        function visible() { return items.filter(function (i) { return !i.classList.contains('hidden'); }); }
        function show(index) {
            var list = visible();
            if (!list.length) return;
            current = (index + list.length) % list.length;
            var el = list[current];
            img.src = el.querySelector('img').src;
            cap.textContent = el.querySelector('span').textContent;
            box.classList.add('open');
        }
        items.forEach(function (item) {
            item.addEventListener('click', function () { show(visible().indexOf(item)); });
        });
        document.getElementById('lightboxClose').addEventListener('click', function () { box.classList.remove('open'); });
        document.getElementById('lightboxPrev').addEventListener('click', function () { show(current - 1); });
        document.getElementById('lightboxNext').addEventListener('click', function () { show(current + 1); });
        box.addEventListener('click', function (e) { if (e.target === box) box.classList.remove('open'); });
        document.addEventListener('keydown', function (e) {
            if (!box.classList.contains('open')) return;
            if (e.key === 'Escape') box.classList.remove('open');
            if (e.key === 'ArrowLeft') show(current - 1);
            if (e.key === 'ArrowRight') show(current + 1);
        });
    }
});