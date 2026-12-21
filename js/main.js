AOS.init({
    duration: 680,
    once: true,
    offset: 55
});

/* NAVBAR SCROLL & ACTIVE LINK  */
window.addEventListener('scroll', function() {
    document.getElementById('nav').classList.toggle('scrolled', window.scrollY > 60);
    document.getElementById('btt').classList.toggle('show', window.scrollY > 300);
    var waBtn = document.getElementById('waBtn');
    var footer = document.querySelector('footer');
    if (waBtn && footer) {
        var nearEnd = window.scrollY + window.innerHeight >= footer.offsetTop + 80;
        waBtn.classList.toggle('wa-hide', nearEnd);
    }
    document.querySelectorAll('section[id]').forEach(function(sec) {
        var top = sec.offsetTop - 110,
            bot = top + sec.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bot) {
            document.querySelectorAll('.nav-link').forEach(function(l) {
                l.classList.remove('active');
            });
            var lnk = document.querySelector('.nav-link[href="#' + sec.id + '"]');
            if (lnk) lnk.classList.add('active');
        }
    });
});

/*  SMOOTH SCROLL + MOBILE NAV CLOSE  */
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
        var href = this.getAttribute('href');
        if (href === '#') return;
        var t = document.querySelector(href);
        if (t) {
            e.preventDefault();
            // Close Bootstrap mobile navbar if open
            var navCollapse = document.getElementById('navmenu');
            if (navCollapse && navCollapse.classList.contains('show')) {
                var bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
                if (bsCollapse) {
                    bsCollapse.hide();
                } else {
                    navCollapse.classList.remove('show');
                }
            }
            // Scroll after slight delay to let navbar close
            setTimeout(function() {
                window.scrollTo({
                    top: t.offsetTop - 78,
                    behavior: 'smooth'
                });
            }, 50);
        }
    });
});


var ctcForm = document.getElementById('ctcForm');








var ctcForm = document.getElementById('ctcForm');
if (ctcForm) {
    ctcForm.addEventListener('submit', function(e) {
        e.preventDefault();
        var btn = document.getElementById('ctcBtn');
        var ok = document.getElementById('ctcOk');
        var err = document.getElementById('ctcErr');
        var fields = {
            name: ctcForm.elements.name.value.trim(),
            email: ctcForm.elements.email.value.trim(),
            phone: ctcForm.elements.phone.value.trim(),
            subject: ctcForm.elements.subject.value,
            message: ctcForm.elements.message.value.trim(),
            _subject: 'New enquiry from the Z&C Technobros website'
        };
        if (!fields.name || !fields.email || !fields.message) return;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;
        ok.style.display = 'none';
        err.style.display = 'none';
        var done = false;
        var ctl = ('AbortController' in window) ? new AbortController() : null;
        var timer = setTimeout(function() {
            if (ctl) ctl.abort();
            if (!done) showMailFallback();
        }, 12000);
        function showMailFallback() {
            if (done) return;
            done = true;
            clearTimeout(timer);
            var body = 'Name: ' + fields.name + '\nEmail: ' + fields.email +
                       (fields.phone ? '\nPhone: ' + fields.phone : '') +
                       '\nSubject: ' + fields.subject + '\n\n' + fields.message;
            window.location.href = 'mailto:zctechnobros@gmail.com?subject=' +
                encodeURIComponent(fields.subject + ' - website enquiry') +
                '&body=' + encodeURIComponent(body);
            btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            btn.disabled = false;
            err.innerHTML = '<i class="fas fa-exclamation-circle"></i> The direct send timed out, so your mail app has opened with the message ready. Press Send there, or call us on +91 9654417650.';
            err.style.display = 'block';
        }
        fetch('https://formsubmit.co/ajax/zctechnobros@gmail.com', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(fields),
            signal: ctl ? ctl.signal : undefined
        }).then(function(res) {
            if (!res.ok) throw new Error('submit failed: ' + res.status);
            if (done) return;
            done = true;
            clearTimeout(timer);
            btn.innerHTML = '<i class="fas fa-check"></i> Message Sent';
            ok.style.display = 'block';
            ctcForm.reset();
        }).catch(showMailFallback).then(function() {
            btn.disabled = false;
            ok.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
    });
}




new Swiper('.tesSwiper', {
    slidesPerView: 1,
    spaceBetween: 22,
    loop: true,
    autoplay: {
        delay: 4000,
        disableOnInteraction: false
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true
    },
    breakpoints: {
        640: {
            slidesPerView: 2
        },
        1024: {
            slidesPerView: 3
        }
    }
});





/*  NUMBER COUNTER ANIMATION*/
var numAnimated = false;
window.addEventListener('scroll', function() {
    var hero = document.getElementById('hero');
    if (!numAnimated && hero && window.scrollY > hero.offsetHeight - 300) {
        numAnimated = true;
        document.querySelectorAll('.snum').forEach(function(el) {
            var txt = el.textContent;
            var num = parseInt(txt);
            var suf = txt.replace(/[0-9]/g, '');
            if (isNaN(num)) return;
            var start = 0;
            var step = Math.ceil(num / 55);
            var iv = setInterval(function() {
                start += step;
                if (start >= num) {
                    start = num;
                    clearInterval(iv);
                }
                el.textContent = start + suf;
            }, 1400 / 55);
        });
    }
});