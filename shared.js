/* ============================================================
   Still Heart Psychology — Shared JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ------- Announcement Banner ------- */
  (function () {
    var banner = document.getElementById('announcement-banner');
    var closeBtn = document.getElementById('banner-close');
    if (!banner) return;

    var closed = sessionStorage.getItem('announcement-banner-closed');
    if (closed) {
      banner.style.display = 'none';
      document.body.style.paddingTop = '0';
      updateNavTop(0);
    } else {
      banner.style.display = '';
      var h = banner.offsetHeight;
      document.body.style.paddingTop = h + 'px';
      updateNavTop(h);
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        sessionStorage.setItem('announcement-banner-closed', 'true');
        banner.style.display = 'none';
        document.body.style.paddingTop = '0';
        updateNavTop(0);
        // Reset mobile menu top if open
        var mm = document.getElementById('mobile-menu');
        if (mm) mm.style.marginTop = '0';
      });
    }
  })();

  function updateNavTop(h) {
    var nav = document.getElementById('main-nav');
    if (nav) nav.style.top = h + 'px';
  }

  /* ------- Navigation Scroll Shadow ------- */
  (function () {
    var nav = document.getElementById('main-nav');
    if (!nav) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 10) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });
  })();

  /* ------- Mobile Menu ------- */
  (function () {
    var btn = document.getElementById('mobile-menu-btn');
    var menu = document.getElementById('mobile-menu');
    var iconOpen = document.getElementById('menu-icon-open');
    var iconClose = document.getElementById('menu-icon-close');
    if (!btn || !menu) return;

    var isOpen = false;

    btn.addEventListener('click', function () {
      isOpen = !isOpen;
      if (isOpen) {
        menu.classList.add('open');
        document.body.style.overflow = 'hidden';
        if (iconOpen) iconOpen.style.display = 'none';
        if (iconClose) iconClose.style.display = 'block';
        btn.setAttribute('aria-expanded', 'true');

        // Account for banner height
        var banner = document.getElementById('announcement-banner');
        if (banner && banner.style.display !== 'none') {
          menu.style.marginTop = banner.offsetHeight + 'px';
        } else {
          menu.style.marginTop = '0';
        }
      } else {
        menu.classList.remove('open');
        document.body.style.overflow = '';
        if (iconOpen) iconOpen.style.display = 'block';
        if (iconClose) iconClose.style.display = 'none';
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    // Close on link click
    menu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menu.classList.remove('open');
        document.body.style.overflow = '';
        isOpen = false;
        if (iconOpen) iconOpen.style.display = 'block';
        if (iconClose) iconClose.style.display = 'none';
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  })();

  /* ------- Cookie Consent ------- */
  (function () {
    var consent = document.getElementById('cookie-consent');
    if (!consent) return;

    var stored = localStorage.getItem('cookie-consent');
    if (stored) {
      consent.style.display = 'none';
      return;
    }

    consent.style.display = '';

    var acceptBtn = document.getElementById('cookie-accept');
    var declineBtn = document.getElementById('cookie-decline');
    var closeBtn = document.getElementById('cookie-close');

    function accept() {
      localStorage.setItem('cookie-consent', 'accepted');
      consent.style.display = 'none';
      if (window.gtag) {
        window.gtag('consent', 'update', { 'analytics_storage': 'granted' });
      }
    }

    function decline() {
      localStorage.setItem('cookie-consent', 'declined');
      consent.style.display = 'none';
    }

    if (acceptBtn) acceptBtn.addEventListener('click', accept);
    if (declineBtn) declineBtn.addEventListener('click', decline);
    if (closeBtn) closeBtn.addEventListener('click', decline);
  })();

  /* ------- Fade-in Observer ------- */
  (function () {
    var selector = '.fade-in-section, .fade-in-element';

    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll(selector).forEach(function (el) {
        el.classList.add('fade-in-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -80px 0px' }
    );

    document.querySelectorAll(selector).forEach(function (section) {
      observer.observe(section);
    });
  })();

  /* ------- Quote Carousel (Approach page) ------- */
  (function () {
    var carousel = document.getElementById('quote-carousel');
    if (!carousel) return;

    var quotes = [];
    carousel.querySelectorAll('[data-quote]').forEach(function (el) {
      quotes.push({
        text: el.getAttribute('data-quote'),
        author: el.getAttribute('data-author') || ''
      });
    });

    if (quotes.length === 0) return;

    var index = 0;
    var isVisible = true;
    var textEl = document.getElementById('carousel-text');
    var authorEl = document.getElementById('carousel-author');
    var prevBtn = document.getElementById('carousel-prev');
    var nextBtn = document.getElementById('carousel-next');
    if (!textEl || !authorEl) return;

    function show(i) {
      textEl.textContent = '\u201C' + quotes[i].text + '\u201D';
      authorEl.textContent = '- ' + quotes[i].author;
    }

    function transition(newIndex) {
      textEl.parentElement.style.opacity = '0';
      setTimeout(function () {
        index = (newIndex + quotes.length) % quotes.length;
        show(index);
        textEl.parentElement.style.opacity = '1';
      }, 500);
    }

    show(0);

    if (prevBtn) prevBtn.addEventListener('click', function () { transition(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { transition(index + 1); });

    setInterval(function () { transition(index + 1); }, 12000);
  })();

  /* ------- Enquiry Form (Contact page) ------- */
  (function () {
    var form = document.getElementById('enquiry-form');
    if (!form) return;

    var slotContainer = document.getElementById('availability-slots');
    var addSlotBtn = document.getElementById('add-slot-btn');
    var slotCount = 1;

    if (addSlotBtn && slotContainer) {
      addSlotBtn.addEventListener('click', function () {
        slotCount++;
        var slot = document.createElement('div');
        slot.className = 'grid grid-cols-1 md:grid-cols-4 gap-3 bg-white p-4 rounded border border-[#A98786]/20';
        slot.innerHTML =
          '<select class="form-select slot-day" name="day-' + slotCount + '">' +
            '<option value="">Day</option>' +
            '<option>Monday</option><option>Tuesday</option><option>Wednesday</option>' +
            '<option>Thursday</option><option>Friday</option><option>Saturday</option><option>Sunday</option>' +
          '</select>' +
          '<input type="time" class="form-input slot-from" name="from-' + slotCount + '" />' +
          '<input type="time" class="form-input slot-to" name="to-' + slotCount + '" />' +
          '<button type="button" class="remove-slot-btn text-sm text-[#595643] hover:text-[#A98786] transition-colors py-2 px-3">Remove</button>';
        slotContainer.appendChild(slot);

        slot.querySelector('.remove-slot-btn').addEventListener('click', function () {
          slot.remove();
        });
      });

      // Handle remove on initial slot
      slotContainer.querySelectorAll('.remove-slot-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var parent = btn.closest('.grid');
          if (slotContainer.children.length > 1) {
            parent.remove();
          } else {
            parent.querySelectorAll('select, input[type="time"]').forEach(function (el) { el.value = ''; });
          }
        });
      });
    }

    // Timezone "Other" toggle
    var tzSelect = document.getElementById('timezone-select');
    var tzOther = document.getElementById('timezone-other');
    if (tzSelect && tzOther) {
      tzSelect.addEventListener('change', function () {
        tzOther.style.display = tzSelect.value === 'Other (please specify)' ? '' : 'none';
      });
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Honeypot check
      var hp = document.getElementById('hp-field');
      if (hp && hp.value) return;

      var firstName = form.querySelector('[name="firstName"]').value;
      var lastName = form.querySelector('[name="lastName"]').value;
      var email = form.querySelector('[name="email"]').value;
      var sessionType = form.querySelector('[name="sessionType"]').value;
      var message = form.querySelector('[name="message"]').value;

      var tz = tzSelect ? tzSelect.value : '';
      if (tz === 'Other (please specify)' && tzOther) tz = tzOther.querySelector('input') ? tzOther.querySelector('input').value : '';

      // Gather availability slots
      var slots = [];
      if (slotContainer) {
        slotContainer.querySelectorAll('.grid').forEach(function (row) {
          var day = row.querySelector('.slot-day');
          var from = row.querySelector('.slot-from');
          var to = row.querySelector('.slot-to');
          if (day && from && to && day.value && from.value && to.value) {
            slots.push('- ' + day.value + ': ' + from.value + ' \u2013 ' + to.value);
          }
        });
      }

      var availText = slots.length ? slots.join('\n') : 'Not specified';

      var body = 'Name: ' + firstName + ' ' + lastName + '\n' +
        'Email: ' + email + '\n' +
        'Session Type: ' + sessionType + '\n\n' +
        'Time zone: ' + tz + '\n\n' +
        'Availability (client local time):\n' + availText + '\n\n' +
        'Message:\n' + message;

      window.location.href = 'mailto:cara@stillheart.space?subject=' +
        encodeURIComponent('Session Enquiry from ' + firstName + ' ' + lastName) +
        '&body=' + encodeURIComponent(body);
    });
  })();

  /* ------- Scroll to top on page load ------- */
  window.scrollTo(0, 0);

});
