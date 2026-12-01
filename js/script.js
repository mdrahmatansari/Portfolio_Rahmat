'use strict';

const PROJECTS_DATA = {
  mealcampus: {
    title: 'MealCampus',
    category: 'Student Platform',
    image: 'assets/projects/mealcampus.jpg',
    description:
      'MealCampus is an institutional campus dining platform built for engineering and polytechnic colleges across Bihar to organize hygienic, affordable daily hostel meals.',
    features: [
      'Institutional dining overview for 4 daily meal slots',
      'Standard campus thali breakdown with FSSAI hygiene standards',
      'Sample menu and special event catering inquiry pages',
      'College partnership onboarding sections',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Netlify', 'Responsive UI'],
    githubUrl: 'https://github.com/mdrahmatansari',
    liveUrl: 'https://mealcampus.netlify.app/',
  },
  sarkariresultwala: {
    title: 'SarkariResultWala',
    category: 'Web Portal',
    image: 'assets/projects/sarkariresultwala.jpg',
    description:
      'A centralized exam and job notification portal designed to help aspirants quickly find results, admit cards, job openings, answer keys, and syllabus updates.',
    features: [
      'Categorized columns for Results, Admit Cards, and Latest Jobs',
      'Real-time search across exam and job announcements',
      'Quick highlight cards for trending forms and exam dates',
      'Dedicated sections for Answer Key, Syllabus, Documents, and Admission',
    ],
    technologies: ['React', 'JavaScript', 'CSS', 'Render', 'Web APIs'],
    githubUrl: 'https://github.com/mdrahmatansari',
    liveUrl: 'https://sarkariresultwala.onrender.com/',
  },
  cricpro: {
    title: 'CricPro',
    category: 'Web Application',
    image: 'assets/projects/cricpro.jpg',
    description:
      'Live sports match and schedule web app covering Cricket, Football, and Racing with category filters, team search, and 24/7 channel listings.',
    features: [
      'Live and upcoming match listings for Cricket, Football, and Racing',
      'Instant team and event search with status filters',
      'Match schedules and language selection options',
      'Responsive interface tailored for live sports tracking',
    ],
    technologies: ['React', 'JavaScript', 'CSS', 'Web APIs', 'Responsive UI'],
    githubUrl: 'https://github.com/mdrahmatansari',
    liveUrl: 'https://cricpro.online/',
  },
  mompdf: {
    title: 'MomPDF',
    category: 'Productivity Tool',
    image: 'assets/projects/mompdf.png',
    description:
      'All-in-one browser PDF toolkit built for students and office workflows—covering file conversion, compression, OCR, security, and document summarization.',
    features: [
      'Split, merge, crop, and compress PDF files',
      'Convert between PDF and Word, Excel, PPT, and JPG',
      'OCR support for scanned documents',
      'Password protection, unlocking, watermarks, and AI summarization',
    ],
    technologies: ['React', 'JavaScript', 'Node.js', 'Cloudflare Workers', 'REST APIs'],
    githubUrl: 'https://github.com/mdrahmatansari/MomPDF',
    liveUrl: 'https://mompdf.rahmatansari4171.workers.dev/',
  },
  netspeedpro: {
    title: 'NetSpeedPro',
    category: 'Utility Web App',
    image: 'assets/projects/netspeedpro.png',
    description:
      'Clean internet speed testing web application measuring download speed, upload throughput, ping latency, and jitter in real time.',
    features: [
      'Real-time download and upload bandwidth testing',
      'Ping latency and jitter measurement',
      'Interactive speedometer gauge UI',
      'Lightweight mobile-friendly layout hosted on Cloudflare',
    ],
    technologies: ['JavaScript', 'Web APIs', 'CSS', 'Cloudflare Workers'],
    githubUrl: 'https://github.com/mdrahmatansari/NetSpeedPro',
    liveUrl: 'https://netspeedpro.rahmatansari4171.workers.dev/',
  },
  'apna-beu': {
    title: 'Apna BEU: Syllabus, PYQs & AI',
    category: 'Student App',
    image: 'assets/projects/apnabeu.png',
    description:
      'Academic resource application built for Bihar Engineering University (BEU) students, reaching 10,000+ downloads with syllabus, past papers, and semester tools.',
    features: [
      'Branch- and semester-wise BEU syllabus and previous year questions',
      'AI-assisted syllabus explanations and PYQ study help',
      'SGPA/CGPA calculator and student attendance tracker',
      'Official university result links, notice board, and GATE prep guide',
    ],
    technologies: ['Android', 'JavaScript', 'Firebase', 'Academic APIs'],
    githubUrl: 'https://github.com/mdrahmatansari/Apna-BEU',
    liveUrl: 'https://play.google.com/store/apps/details?id=app.biru.apnabeu',
  },
  'zarquin-lifestyle': {
    title: 'ZARQUIN Lifestyle',
    category: 'E-Commerce',
    image: 'assets/projects/zarquin.png',
    description:
      'E-commerce storefront concept for ZARQUIN®, a college lifestyle apparel brand featuring product collections, filters, and shopping bag interactions.',
    features: [
      'Curated apparel categories with product detail and size views',
      'Live search and collection filtering',
      'Persistent shopping bag and order preview flow',
      'Admin catalog management concept',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Cloudflare Pages'],
    githubUrl: 'https://github.com/mdrahmatansari/Zarquin-Lifestyle',
    liveUrl: 'https://zarquin.pages.dev/',
  },
  'learn-ajmat': {
    title: 'Learn Ajmat',
    category: 'Education',
    image: 'assets/projects/learnajmat.png',
    description:
      'Foreign-language learning web portal structured around German, French, Spanish, Japanese JLPT, and IELTS study tracks.',
    features: [
      'Structured language course catalog and syllabus previews',
      'Student onboarding and enrollment flow concept',
      'Progress tracking dashboard UI',
      'Responsive multi-page interface deployed on Netlify',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Netlify'],
    githubUrl: 'https://github.com/mdrahmatansari/Learn-Ajmat',
    liveUrl: 'https://learnajmat.netlify.app/learn-ajmat/index.html',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initScrollSpy();
  initNavbarCollapse();
  initProjectSlider();
  initProjectFilters();
  initProjectModal();
  initCopyEmail();
  initContactForm();
  updateFooterYear();
});

function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const updateScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  updateScroll();
  window.addEventListener('scroll', updateScroll, { passive: true });
}

function initScrollSpy() {
  const navLinks = document.querySelectorAll('#mainNavbar .nav-link');
  const sections = document.querySelectorAll('main section[id]');
  if (!navLinks.length || !sections.length || !('IntersectionObserver' in window)) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const target = link.getAttribute('href');
      link.classList.toggle('active', target === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActive(entry.target.id);
        }
      });
    },
    { rootMargin: '-30% 0px -55% 0px', threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function initNavbarCollapse() {
  const navCollapseEl = document.getElementById('mainNavbar');
  if (!navCollapseEl || typeof bootstrap === 'undefined') return;

  const navLinks = navCollapseEl.querySelectorAll('.nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const bsCollapse = bootstrap.Collapse.getInstance(navCollapseEl);
      if (bsCollapse && navCollapseEl.classList.contains('show')) {
        bsCollapse.hide();
      }
    });
  });
}

let refreshProjectSlider = () => {};

function initProjectSlider() {
  const section = document.getElementById('projects');
  const slider = document.getElementById('projectsGrid');
  const prevBtn = document.getElementById('projectsPrevBtn');
  const nextBtn = document.getElementById('projectsNextBtn');
  const dotsEl = document.getElementById('projectDots');
  const counterEl = document.getElementById('projectSlideCounter');
  if (!section || !slider || !prevBtn || !nextBtn || !dotsEl || !counterEl) return;

  let currentIndex = 0;
  let autoTimer = null;
  let scrollDebounce = null;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const getVisibleSlides = () =>
    Array.from(slider.querySelectorAll('.project-slide:not(.d-none)'));

  const updateIndicators = () => {
    const slides = getVisibleSlides();
    const total = slides.length;
    if (total === 0) {
      counterEl.textContent = '00 / 00';
      prevBtn.disabled = true;
      nextBtn.disabled = true;
      return;
    }

    const paddedCur = String(currentIndex + 1).padStart(2, '0');
    const paddedTot = String(total).padStart(2, '0');
    counterEl.textContent = `${paddedCur} / ${paddedTot}`;

    prevBtn.disabled = total <= 1;
    nextBtn.disabled = total <= 1;

    dotsEl.querySelectorAll('.project-dot').forEach((dot, idx) => {
      const isActive = idx === currentIndex;
      dot.classList.toggle('active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
    });
  };

  const goToSlide = (index, instant = false) => {
    const slides = getVisibleSlides();
    const total = slides.length;
    if (!total) return;

    currentIndex = ((index % total) + total) % total;
    const width = slider.clientWidth;
    slider.scrollTo({
      left: currentIndex * width,
      behavior: instant || prefersReducedMotion ? 'auto' : 'smooth',
    });
    updateIndicators();
  };

  const buildDots = () => {
    const slides = getVisibleSlides();
    dotsEl.replaceChildren();

    slides.forEach((slide, idx) => {
      const title = slide.querySelector('h3')?.textContent?.trim() || `Project ${idx + 1}`;
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `project-dot${idx === currentIndex ? ' active' : ''}`;
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Show ${title}`);
      dot.setAttribute('aria-selected', String(idx === currentIndex));
      dot.addEventListener('click', () => {
        goToSlide(idx);
        restartAutoSlide();
      });
      dotsEl.appendChild(dot);
    });
  };

  const stopAutoSlide = () => {
    clearInterval(autoTimer);
    autoTimer = null;
  };

  const startAutoSlide = () => {
    if (prefersReducedMotion) return;
    stopAutoSlide();
    if (getVisibleSlides().length <= 1) return;
    autoTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 5500);
  };

  const restartAutoSlide = () => {
    stopAutoSlide();
    startAutoSlide();
  };

  refreshProjectSlider = () => {
    currentIndex = 0;
    buildDots();
    goToSlide(0, true);
    restartAutoSlide();
  };

  prevBtn.addEventListener('click', () => {
    goToSlide(currentIndex - 1);
    restartAutoSlide();
  });

  nextBtn.addEventListener('click', () => {
    goToSlide(currentIndex + 1);
    restartAutoSlide();
  });

  slider.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToSlide(currentIndex + 1);
      restartAutoSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSlide(currentIndex - 1);
      restartAutoSlide();
    }
  });

  slider.addEventListener(
    'scroll',
    () => {
      clearTimeout(scrollDebounce);
      scrollDebounce = setTimeout(() => {
        const width = slider.clientWidth;
        if (width > 0) {
          const snappedIndex = Math.round(slider.scrollLeft / width);
          if (snappedIndex !== currentIndex && snappedIndex < getVisibleSlides().length) {
            currentIndex = snappedIndex;
            updateIndicators();
          }
        }
      }, 80);
    },
    { passive: true }
  );

  window.addEventListener(
    'resize',
    () => {
      goToSlide(currentIndex, true);
    },
    { passive: true }
  );

  section.addEventListener('mouseenter', stopAutoSlide);
  section.addEventListener('mouseleave', startAutoSlide);
  section.addEventListener('focusin', stopAutoSlide);
  section.addEventListener('focusout', (e) => {
    if (!section.contains(e.relatedTarget)) {
      startAutoSlide();
    }
  });

  refreshProjectSlider();
}

function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');
  const countLabel = document.getElementById('projectsCountLabel');
  if (!filterButtons.length || !projectItems.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.filter || 'all';

      filterButtons.forEach((other) => {
        const isActive = other === btn;
        other.setAttribute('aria-pressed', String(isActive));
        other.classList.toggle('btn-primary', isActive);
        other.classList.toggle('btn-outline-secondary', !isActive);
      });

      let visibleCount = 0;
      projectItems.forEach((item) => {
        const categories = (item.dataset.category || '').split(/\s+/);
        const matches = selected === 'all' || categories.includes(selected);
        item.classList.toggle('d-none', !matches);
        if (matches) visibleCount += 1;
      });

      if (countLabel) {
        countLabel.textContent = `(${visibleCount})`;
      }

      refreshProjectSlider();
    });
  });
}

function initProjectModal() {
  const modalEl = document.getElementById('projectModal');
  if (!modalEl || typeof bootstrap === 'undefined') return;

  const modal = new bootstrap.Modal(modalEl);
  const titleEl = document.getElementById('projectModalLabel');
  const categoryEl = document.getElementById('modalProjectCategory');
  const imgEl = document.getElementById('modalProjectImage');
  const descEl = document.getElementById('modalProjectDescription');
  const featuresEl = document.getElementById('modalProjectFeatures');
  const techEl = document.getElementById('modalProjectTech');
  const githubEl = document.getElementById('modalProjectGithub');
  const liveEl = document.getElementById('modalProjectLive');

  document.querySelectorAll('.project-details-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.projectId;
      const data = PROJECTS_DATA[id];
      if (!data) return;

      titleEl.textContent = data.title;
      categoryEl.textContent = data.category;
      imgEl.src = data.image;
      imgEl.alt = `${data.title} preview`;
      imgEl.style.objectFit = 'contain';
      imgEl.style.maxHeight = id === 'apna-beu' ? '260px' : '360px';
      imgEl.style.padding = id === 'apna-beu' ? '1rem' : '0';
      descEl.textContent = data.description;

      featuresEl.replaceChildren();
      data.features.forEach((feat) => {
        const li = document.createElement('li');
        li.textContent = feat;
        featuresEl.appendChild(li);
      });

      techEl.replaceChildren();
      data.technologies.forEach((tech) => {
        const span = document.createElement('span');
        span.className = 'tech-chip';
        span.textContent = tech;
        techEl.appendChild(span);
      });

      githubEl.href = data.githubUrl;

      if (data.liveUrl) {
        liveEl.href = data.liveUrl;
        liveEl.classList.remove('d-none');
      } else {
        liveEl.classList.add('d-none');
      }

      modal.show();
    });
  });
}

function initCopyEmail() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const statusEl = document.getElementById('copyStatus');
  if (!copyBtn || !statusEl) return;

  const email = 'rahmatansari4171@gmail.com';
  let resetTimer = null;

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(email);
      statusEl.textContent = 'Email copied to clipboard.';
    } catch {
      statusEl.textContent = `Email: ${email}`;
    }

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      statusEl.textContent = '';
    }, 3000);
  });
}

function initContactForm() {
  const form = document.getElementById('contactForm');
  const feedbackEl = document.getElementById('formFeedback');
  if (!form || !feedbackEl) return;

  const targetEmail = 'rahmatansari4171@gmail.com';

  const nameInput = document.getElementById('contactName');
  const emailInput = document.getElementById('contactEmail');
  const subjectInput = document.getElementById('contactSubject');
  const messageInput = document.getElementById('contactMessage');

  const requiredFields = [nameInput, emailInput, messageInput];

  const validateField = (field) => {
    const trimmed = field.value.trim();
    let valid = trimmed.length > 0;
    if (valid && field.type === 'email') {
      valid = field.checkValidity();
    }

    field.classList.toggle('is-invalid', !valid);
    field.setAttribute('aria-invalid', String(!valid));
    return valid;
  };

  requiredFields.forEach((field) => {
    field.addEventListener('blur', () => {
      if (field.value.trim() !== '' || field.classList.contains('is-invalid')) {
        validateField(field);
      }
    });

    field.addEventListener('input', () => {
      if (field.classList.contains('is-invalid')) {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    feedbackEl.classList.add('d-none');

    let firstInvalid = null;
    requiredFields.forEach((field) => {
      const ok = validateField(field);
      if (!ok && !firstInvalid) {
        firstInvalid = field;
      }
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const subject = subjectInput.value.trim() || `Portfolio message from ${name}`;
    const message = messageInput.value.trim();

    const bodyText = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(targetEmail)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;

    feedbackEl.className = 'alert alert-success mt-3 mb-0';
    feedbackEl.replaceChildren();
    feedbackEl.appendChild(
      document.createTextNode(`Opening Gmail with your message to ${targetEmail} prefilled. `)
    );
    const gmailLink = document.createElement('a');
    gmailLink.href = gmailUrl;
    gmailLink.target = '_blank';
    gmailLink.rel = 'noopener noreferrer';
    gmailLink.className = 'alert-link';
    gmailLink.textContent = 'Open Gmail again';
    feedbackEl.appendChild(gmailLink);
    feedbackEl.classList.remove('d-none');

    const popup = window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    if (!popup) {
      window.location.href = gmailUrl;
    }
  });
}

function updateFooterYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
