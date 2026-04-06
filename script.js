/* ================================================================
   IVORY BLISS SPA — script.js
   Complete JS. Nav styling left untouched — pure behaviour only.
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {


  /* ============================================================
     1. DYNAMIC YEAR in footer
     ============================================================ */
  document.getElementById('year')
  .textContent = new Date().getFullYear();


  /* ============================================================
     2. NAV — shrink on scroll + active link highlight
     ============================================================ */
  const nav = document.querySelector('nav');

  window.addEventListener('scroll', () => {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 60);
    highlightActiveLink();
  });

  const pageSections = document.querySelectorAll('section[id], article[id]');
  const navAnchors   = document.querySelectorAll('.nav-links a');

  function highlightActiveLink() {
    let current = '';
    pageSections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 160) current = s.id;
    });
    navAnchors.forEach(a => {
      a.classList.toggle('active-link', a.getAttribute('href') === '#' + current);
    });
  }


  /* ============================================================
     3. SMOOTH SCROLL — every anchor link on the page
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        closeMenu();
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 50);
      }
    });
  });


  /* ============================================================
     4. CTA BUTTONS — nav reserve, hero, about
     ============================================================ */
  function goTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  document.querySelector('.nav-cta')?.addEventListener('click',     () => goTo('booking'));
  document.querySelector('.btn-primary')?.addEventListener('click', () => goTo('booking'));
  document.querySelector('.btn-outline')?.addEventListener('click', () => goTo('services'));
  document.querySelector('.art .btn')?.addEventListener('click',    () => goTo('services'));


  /* ============================================================
     5. HAMBURGER — works with your exact HTML:
        .collab > #hamburger + #mobileOverlay  (inside <nav>)
     ============================================================ */
  const hamburger = document.getElementById('hamburger');
  const overlay   = document.getElementById('mobileOverlay');

  /* Build the slide-in drawer panel INSIDE mobileOverlay */
  if (overlay) {
    overlay.innerHTML = `
      <div class="mobile-menu" style="background:#000; border-radius:10px; padding:2rem 1.5rem; width:80%; max-width:320px;">
        <button class="mobile-close" id="mobileClose" aria-label="Close menu">✕</button>
        <div class="mobile-logo">Ivory<span>Bliss</span> Spa</div>
        <ul class="mobile-nav-links" style="list-style:none; margin:0; padding:0;">
          <li><a href="#services" style="color:#fff;">Services</a></li>
          <li><a href="#about" style="color:#fff;">About</a></li>
          <li><a href="#booking" style="color:#fff;">Book Now</a></li>
          <li><a href="#contact" style="color:#fff;">Contact</a></li>
          <li><a href="#reviews" style="color:#fff;">Reviews</a></li>
        </ul>
        <button class="mobile-reserve" id="mobileReserve">✦ Reserve a Treatment</button>
      </div>
    `;
  }

  function openMenu() {
    hamburger?.classList.add('open');
    overlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    hamburger?.classList.remove('open');
    overlay?.classList.remove('open');
    document.body.style.overflow = '';
  }

  /* Toggle on hamburger click */
  hamburger?.addEventListener('click', () =>
    overlay?.classList.contains('open') ? closeMenu() : openMenu()
  );

  /* Close on dark backdrop click */
  overlay?.addEventListener('click', e => {
    if (e.target === overlay) closeMenu();
  });

  /* Close button inside drawer */
  document.getElementById('mobileClose')?.addEventListener('click', closeMenu);

  /* Reserve button inside drawer */
  document.getElementById('mobileReserve')?.addEventListener('click', () => {
    closeMenu();
    setTimeout(() => goTo('booking'), 420);
  });

  /* Drawer nav links — smooth scroll + close */
  overlay?.querySelectorAll('.mobile-nav-links a').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        closeMenu();
        setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 420);
      }
    });
  });

  /* Escape key */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeMenu(); closeSuccessModal(); }
  });


  /* ============================================================
     6. MARQUEE STRIP — pause on hover
     ============================================================ */
  const strip = document.querySelector('.gold-strip');
  strip?.addEventListener('mouseenter', () => strip.style.animationPlayState = 'paused');
  strip?.addEventListener('mouseleave', () => strip.style.animationPlayState = 'running');


  /* ============================================================
     7. STATS COUNTER — count-up when scrolled into view
     ============================================================ */
  function animateCounter(el, end, isK, suffix) {
    let val = 0;
    const inc = end / (1800 / 16);
    const t = setInterval(() => {
      val += inc;
      if (val >= end) { val = end; clearInterval(t); }
      el.textContent = (isK ? Math.floor(val) + 'K' : Math.floor(val)) + suffix;
    }, 16);
  }

  const numSection = document.querySelector('.number-section');
  if (numSection) {
    let counted = false;
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !counted) {
        counted = true;
        [
          { sel: '.item:nth-child(1) .exp-num', end: 12, isK: true,  sfx: '+' },
          { sel: '.item:nth-child(2) .exp-num', end: 24, isK: false, sfx: ''  },
          { sel: '.item:nth-child(3) .exp-num', end: 6,  isK: false, sfx: ''  },
        ].forEach(({ sel, end, isK, sfx }) => {
          const el = document.querySelector(sel);
          if (el) animateCounter(el, end, isK, sfx);
        });
      }
    }, { threshold: 0.4 }).observe(numSection);
  }


  /* ============================================================
     8. PAYMENT METHOD TABS
     ============================================================ */
  window.selectPayMethod = (btn, method) => {
    document.querySelectorAll('.pay-method').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    ['pay-card', 'pay-bank', 'pay-paystack', 'pay-flutterwave'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
    const panel = document.getElementById('pay-' + method);
    if (panel) panel.style.display = 'block';
  };


  /* ============================================================
     9. LIVE BOOKING SUMMARY
     ============================================================ */
  function setText(id, val) {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  }

  window.updateSummary = () => {
    const treatEl = document.getElementById('treatment');
    const dateEl  = document.getElementById('date');
    const timeEl  = document.getElementById('time');
    const val     = treatEl?.value || '';

    if (val) {
      const [name, price] = val.split('|');
      const p   = parseInt(price, 10);
      const fee = Math.round(p * 0.1);
      setText('sum-treatment', name);
      setText('sum-fee',       '₦' + fee.toLocaleString());
      setText('sum-total',     '₦' + (p + fee).toLocaleString());
    } else {
      setText('sum-treatment', '— Select above');
      setText('sum-fee',   '—');
      setText('sum-total', '—');
    }

    const d = dateEl?.value;
    const t = timeEl?.value;
    if (d && t) {
      const dateObj = new Date(d);
      setText('sum-datetime',
        dateObj.toLocaleDateString('en-NG', { weekday: 'short', month: 'short', day: 'numeric' }) + ' · ' + t
      );
    } else {
      setText('sum-datetime', '— Not selected');
    }
  };

  /* Block past dates & wire up change events */
  const dateInput = document.getElementById('date');
  if (dateInput) {
    dateInput.min = new Date().toISOString().split('T')[0];
    dateInput.addEventListener('change', updateSummary);
  }
  document.getElementById('time')?.addEventListener('change', updateSummary);
  document.getElementById('treatment')?.addEventListener('change', updateSummary);


  /* ============================================================
     10. CARD NUMBER FORMATTER  →  1234  5678  9012  3456
     ============================================================ */
  window.formatCard = el => {
    let v = el.value.replace(/\D/g, '').slice(0, 16);
    el.value = v.match(/.{1,4}/g)?.join('  ') || v;
  };


  /* ============================================================
     11. EXPIRY FORMATTER  →  MM / YY
     ============================================================ */
  window.formatExpiry = el => {
    let v = el.value.replace(/\D/g, '').slice(0, 4);
    if (v.length >= 2) v = v.slice(0, 2) + ' / ' + v.slice(2);
    el.value = v;
  };


  /* ============================================================
     12. FORM VALIDATION + SUBMIT
     ============================================================ */
  window.submitBooking = () => {
    const ids = ['fname', 'lname', 'email', 'phone', 'treatment', 'date', 'time'];
    let valid    = true;
    let firstBad = null;

    /* Reset borders */
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.borderColor = '';
    });

    /* Required check */
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (!el || !el.value.trim()) {
        if (el) el.style.borderColor = '#ff0239';
        valid = false;
        if (!firstBad && el) firstBad = el;
      }
    });

    /* Email format */
    const emailEl = document.getElementById('email');
    if (emailEl?.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value)) {
      emailEl.style.borderColor = '#ff0239';
      valid = false;
      if (!firstBad) firstBad = emailEl;
    }

    /* Phone — at least 7 digits */
    const phoneEl = document.getElementById('phone');
    if (phoneEl?.value && phoneEl.value.replace(/\D/g, '').length < 7) {
      phoneEl.style.borderColor = '#ff0239';
      valid = false;
      if (!firstBad) firstBad = phoneEl;
    }

    if (!valid) {
      showToast('Please fill in all required fields correctly.', 'error');
      firstBad?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      firstBad?.focus();
      return;
    }

    openSuccessModal();
  };

  /* Clear red border as user types */
  document.querySelectorAll('.form-control').forEach(el =>
    el.addEventListener('input', () => el.style.borderColor = '')
  );


  /* ============================================================
     13. SUCCESS MODAL
     ============================================================ */
  function openSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) { modal.classList.add('show'); document.body.style.overflow = 'hidden'; }
  }

  function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal) { modal.classList.remove('show'); document.body.style.overflow = ''; }
  }

  /* Close on backdrop click */
  document.getElementById('successModal')?.addEventListener('click', e => {
    if (e.target.id === 'successModal') closeSuccessModal();
  });

  /* Close button inside modal */
  document.querySelector('.btn-close-modal')?.addEventListener('click', closeSuccessModal);


  /* ============================================================
     14. TOAST NOTIFICATION
     ============================================================ */
  function showToast(msg, type = 'info') {
    document.getElementById('ib-toast')?.remove();

    const toast = document.createElement('div');
    toast.id = 'ib-toast';
    toast.textContent = msg;
    Object.assign(toast.style, {
      position:      'fixed',
      bottom:        '2rem',
      left:          '50%',
      transform:     'translateX(-50%) translateY(12px)',
      background:    type === 'error' ? '#ff0239' : '#1A1612',
      color:         '#fff',
      padding:       '0.9rem 2rem',
      fontSize:      '0.76rem',
      letterSpacing: '0.08em',
      borderRadius:  '4px',
      zIndex:        '9999',
      opacity:       '0',
      transition:    'opacity 0.3s ease, transform 0.3s ease',
      whiteSpace:    'nowrap',
      fontFamily:    'sans-serif',
    });

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.opacity   = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    setTimeout(() => {
      toast.style.opacity   = '0';
      toast.style.transform = 'translateX(-50%) translateY(12px)';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }


  /* ============================================================
     15. SCROLL REVEAL — cards, reviews, stats fade up on scroll
     ============================================================ */
  const revealEls = document.querySelectorAll(
    '.card, .good, .item, .imgtag, .holder, .booking-form'
  );

  if ('IntersectionObserver' in window && revealEls.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity   = '1';
          entry.target.style.transform = 'translateY(0)';
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    revealEls.forEach((el, i) => {
      el.style.opacity    = '0';
      el.style.transform  = 'translateY(28px)';
      el.style.transition = `opacity 0.6s ease ${i * 0.06}s, transform 0.6s ease ${i * 0.06}s`;
      obs.observe(el);
    });
  }


}); // end DOMContentLoaded