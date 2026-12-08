/* =========================================================
   PHOENIX GYM — Sector 22, Rohini
   Interactive Scripts (script.js)
   ========================================================= */

// Dynamic Copyright Year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// 1. Sticky Header Transparent-to-Solid Glass Transition
const header = document.getElementById('site-header');
window.addEventListener('scroll', () => {
  if (!header) return;
  if (window.scrollY > 40) {
    header.classList.add('bg-obsidian/90', 'backdrop-blur-md', 'border-white/10');
    header.classList.remove('border-transparent');
  } else {
    header.classList.remove('bg-obsidian/90', 'backdrop-blur-md', 'border-white/10');
    header.classList.add('border-transparent');
  }
});

// 2. Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
  });
}

// 3. Magnetic Custom Cursor Follower
const cursor = document.getElementById('custom-cursor');
if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.querySelectorAll('.cursor-target, a, button').forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-hover'));
  });
}

// 4. IntersectionObserver Scroll Reveals
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// 5. Weekly Schedule Category Filter Tabs
const tabs = document.querySelectorAll('.schedule-tab');
const rows = document.querySelectorAll('.schedule-row');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const filter = tab.dataset.filter;

    tabs.forEach((t) => {
      t.classList.remove('bg-ember', 'text-obsidian', 'font-semibold');
      t.classList.add('bg-graphite', 'text-ash', 'border', 'border-white/10');
    });
    tab.classList.add('bg-ember', 'text-obsidian', 'font-semibold');
    tab.classList.remove('bg-graphite', 'text-ash', 'border', 'border-white/10');

    rows.forEach((row) => {
      if (filter === 'all' || row.dataset.category === filter) {
        row.style.display = 'grid';
      } else {
        row.style.display = 'none';
      }
    });
  });
});

// 6. Trial Pass Modal & Form Handling
const modal = document.getElementById('trial-modal');
const interestSelect = document.getElementById('lead-interest');
const trialForm = document.getElementById('trial-form');
const toast = document.getElementById('toast');
const toastMsg = document.getElementById('toast-msg');

function openTrialModal(preset) {
  if (!modal) return;
  if (preset && interestSelect) {
    for (const opt of interestSelect.options) {
      if (opt.value.toLowerCase().includes(preset.toLowerCase().split(' ')[0])) {
        interestSelect.value = opt.value;
        break;
      }
    }
  }
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.style.overflow = 'hidden';
}

function closeTrialModal() {
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.body.style.overflow = '';
}

if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeTrialModal();
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
    closeTrialModal();
  }
});

if (trialForm) {
  trialForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('lead-name');
    const name = nameInput ? nameInput.value.trim() : 'Friend';
    const interest = interestSelect ? interestSelect.value : 'Free Trial Pass';
    closeTrialModal();
    trialForm.reset();

    if (toast && toastMsg) {
      toastMsg.textContent = `Thanks ${name}! Your ${interest} at Phoenix Gym (Sector 22, Rohini) is logged. Drop in anytime!`;
      toast.classList.remove('hidden');
      setTimeout(() => {
        toast.classList.add('hidden');
      }, 5000);
    }
  });
}
