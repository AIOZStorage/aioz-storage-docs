/* ================================================================
   PORTFOLIO TEMPLATE — main.js
   Minimal, monochrome personal portfolio.
   ================================================================
   HOW TO CUSTOMIZE:
   1. Edit the CONFIG object below — all content lives here.
   2. Change colors in assets/style.css :root variables.
   3. Upload the folder to any static hosting bucket.
   ================================================================ */

const CONFIG = {

  /* ── Personal info ───────────────────────────────────────────── */
  personal: {
    firstName: "Alex",
    lastName:  "Morgan",
    title:     "A full-stack developer with 5+ years of experience building web applications, mobile apps, and scalable systems for startups and enterprises.",
    location:  { city: "San Francisco", country: "United States" },
    email:     "hello@alexmorgan.dev",
  },

  /* ── About ───────────────────────────────────────────────────── */
  about: {
    subtitle: "I design and build digital products that are simple, functional, and delightful to use. My focus is on crafting clean interfaces backed by solid engineering.",
    bio: [
      "I started my career as a front-end developer at a small agency in New York, where I learned to ship fast and iterate often. Over the years I've worked across the full stack — from pixel-perfect UI to distributed backend services.",
      "Today I specialize in building product-focused web applications using modern JavaScript, React, Node.js, and cloud infrastructure. I care deeply about performance, accessibility, and developer experience.",
      "When I'm not coding, you'll find me hiking in the Bay Area, reading about design systems, or experimenting with generative art.",
    ],
    focusAreas: [
      "Full-Stack Development",
      "UI/UX Design",
      "Mobile Apps",
      "Cloud Infrastructure",
      "Design Systems",
    ],
  },

  /* ── Experience ──────────────────────────────────────────────── */
  experience: [
    {
      company:         "Vercel",
      tagline:         "Develop. Preview. Ship.",
      period:          "2023 — Present",
      description:     "Leading front-end architecture for the dashboard team. Shipped a redesigned deployment pipeline that reduced build times by 40% and improved developer onboarding experience.",
      longDescription: "Working closely with design and product to define the next generation of developer tooling interfaces. Contributing to the open-source Next.js ecosystem.",
      position:        "Senior Software Engineer",
      location:        "San Francisco, US",
      industry:        "Developer Tools",
      website:         { label: "vercel.com", url: "https://vercel.com" },
    },
    {
      company:         "Stripe",
      tagline:         "Financial infrastructure for the internet.",
      period:          "2020 — 2023",
      description:     "Built and maintained key components of the Stripe Dashboard used by millions of businesses. Led the migration of the payments UI from legacy React class components to a modern hooks-based architecture.",
      longDescription: null,
      position:        "Software Engineer",
      location:        "San Francisco, US",
      industry:        "Fintech",
      website:         { label: "stripe.com", url: "https://stripe.com" },
    },
    {
      company:         "Freelance",
      tagline:         "Independent web development and consulting.",
      period:          "2018 — 2020",
      description:     "Designed and developed websites, web apps, and mobile prototypes for over 20 clients across e-commerce, education, and media. Focused on responsive design, performance optimization, and CMS integration.",
      longDescription: null,
      position:        "Freelance Developer",
      location:        "New York, US",
      industry:        "Various",
      website:         null,
    },
  ],

  /* ── Projects ────────────────────────────────────────────────── */
  projects: [
    {
      title:       "Codefolio",
      tags:        ["Web Development", "Design", "Open Source"],
      year:        "2024",
      images:      ["./assets/images/project-1.svg"],
      description: "A portfolio generator for developers that turns a JSON config file into a beautiful, responsive website. Built with vanilla JS, no frameworks required.",
      techNote:    "Built with HTML, CSS, and vanilla JavaScript. Hosted on Cloudflare Pages.",
      link:        { label: "View Project", url: "#" },
    },
    {
      title:       "Momentum",
      tags:        ["iOS", "Mobile", "Productivity"],
      year:        "2024",
      images:      [
        "./assets/images/project-2-1.svg",
        "./assets/images/project-2-2.svg",
        "./assets/images/project-2-3.svg",
      ],
      description: "A habit-tracking app for iOS that uses gentle nudges and streaks to help people build better routines. Designed with a focus on calm technology and minimal distraction.",
      techNote:    "Swift, SwiftUI, Core Data, CloudKit sync.",
      link:        { label: "View on App Store", url: "#" },
    },
    {
      title:       "Terrace",
      tags:        ["Web Development", "SaaS"],
      year:        "2023",
      images:      ["./assets/images/project-3.svg"],
      description: "A collaborative workspace for remote teams that combines documents, tasks, and real-time chat in one clean interface. Reduced context-switching for distributed teams by 30%.",
      techNote:    "Next.js, TypeScript, PostgreSQL, WebSockets.",
      link:        { label: "terrace.app", url: "#" },
    },
  ],

  /* ── Social links ────────────────────────────────────────────── */
  social: [
    { platform: "GitHub",   url: "https://github.com" },
    { platform: "LinkedIn", url: "https://linkedin.com" },
    { platform: "Twitter",  url: "https://twitter.com" },
  ],

  /* ── Footer ──────────────────────────────────────────────────── */
  footer: {
    cta:       "Let's Collaborate",
    copyright: null,   // null = auto-generate "© FIRSTNAME LASTNAME YEAR"
  },

  /* ── Theme ───────────────────────────────────────────────────── */
  theme: {
    defaultMode: "light",   // "light" | "dark" | "auto"
    showToggle:  true,
  },

  /* ── Section visibility ──────────────────────────────────────── */
  sections: {
    showAbout:      true,
    showExperience: true,
    showProjects:   true,
    showFocusAreas: true,
  },

  /* ── SEO / Meta ──────────────────────────────────────────────── */
  meta: {
    title:       null,   // null = auto-generate "[FirstName] [LastName] — [title snippet]"
    description: null,   // null = auto-generate from personal.title
    ogImage:     "./assets/images/og.svg",
  },
};


/* ================================================================
   HELPERS
   ================================================================ */
function esc(str) {
  const d = document.createElement("div");
  d.textContent = str;
  return d.innerHTML;
}


/* ================================================================
   THEME
   ================================================================ */
function initTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  let mode;
  if (saved) {
    mode = saved;
  } else if (CONFIG.theme.defaultMode === "auto") {
    mode = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } else {
    mode = CONFIG.theme.defaultMode || "light";
  }
  applyTheme(mode);
}

function applyTheme(mode) {
  document.documentElement.setAttribute("data-theme", mode);
  localStorage.setItem("portfolio-theme", mode);
  updateToggleLabel();
}

function toggleTheme() {
  const cur = document.documentElement.getAttribute("data-theme");
  applyTheme(cur === "dark" ? "light" : "dark");
}

function updateToggleLabel() {
  document.querySelectorAll("[data-theme-label]").forEach(el => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    el.textContent = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";
  });
}


/* ================================================================
   META / SEO
   ================================================================ */
function applyMeta() {
  const p = CONFIG.personal;
  const m = CONFIG.meta;

  const autoTitle = `${p.firstName} ${p.lastName} — ${p.title.split(".")[0]}`;
  const title = m.title || autoTitle;
  const desc  = m.description || p.title;

  document.title = title;

  function setMeta(key, val, prop) {
    const attr = prop ? "property" : "name";
    let tag = document.querySelector(`meta[${attr}="${key}"]`);
    if (!tag) {
      tag = document.createElement("meta");
      tag.setAttribute(attr, key);
      document.head.appendChild(tag);
    }
    tag.setAttribute("content", val);
  }

  setMeta("description", desc);
  setMeta("og:title",       title, true);
  setMeta("og:description", desc,  true);
  setMeta("og:image",       m.ogImage, true);
  setMeta("og:type",        "website", true);
  setMeta("twitter:card",        "summary_large_image");
  setMeta("twitter:title",       title);
  setMeta("twitter:description", desc);
}


/* ================================================================
   HEADER
   ================================================================ */
function buildHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const p = CONFIG.personal;
  const loc = `Based in ${esc(p.location.city)}, ${esc(p.location.country)}`;

  const navLinks = [
    CONFIG.sections.showAbout      ? { label: "About",      href: "#about" }      : null,
    CONFIG.sections.showExperience ? { label: "Experience", href: "#experience" } : null,
    CONFIG.sections.showProjects   ? { label: "Projects",   href: "#projects" }   : null,
    { label: "Contact", href: "#contact" },
  ].filter(Boolean);

  const linksHtml = navLinks.map(l =>
    `<a href="${l.href}">${l.label.toUpperCase()}</a>`
  ).join("");

  const toggleHtml = CONFIG.theme.showToggle
    ? `<button class="header__theme-toggle" data-theme-label aria-label="Toggle theme">Switch to Dark Mode</button>`
    : "";

  el.innerHTML = `
    <div class="container">
      <div class="header__inner">
        <span class="header__location">${loc}</span>
        <a href="mailto:${esc(p.email)}" class="header__email">Say hello → ${esc(p.email)}</a>
        ${toggleHtml}
        <nav class="header__nav" aria-label="Primary navigation">
          ${linksHtml}
        </nav>
        <button
          class="header__hamburger"
          id="hamburger"
          aria-expanded="false"
          aria-label="Open navigation menu"
          aria-controls="mobileMenu"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  `;

  /* Mobile menu */
  const mobileEl = document.getElementById("mobileMenu");
  if (mobileEl) {
    const mobileToggle = CONFIG.theme.showToggle
      ? `<button data-theme-label class="mobile-theme-toggle" aria-label="Toggle theme">Switch to Dark Mode</button>`
      : "";

    mobileEl.innerHTML = `
      <div class="mobile-menu__links">
        ${navLinks.map(l => `<a href="${l.href}">${l.label.toUpperCase()}</a>`).join("")}
      </div>
      <div class="mobile-menu__meta">
        <a href="mailto:${esc(p.email)}">${esc(p.email)}</a>
        ${mobileToggle}
      </div>
    `;
  }

  /* Theme toggle listeners */
  el.querySelectorAll("[data-theme-label]").forEach(btn => {
    btn.addEventListener("click", toggleTheme);
  });
  if (mobileEl) {
    mobileEl.querySelectorAll("[data-theme-label]").forEach(btn => {
      btn.addEventListener("click", toggleTheme);
    });
  }

  /* Hamburger */
  const hamburger = document.getElementById("hamburger");
  hamburger.addEventListener("click", () => {
    const open = mobileEl.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });
  mobileEl.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      mobileEl.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
}


/* ================================================================
   HERO
   ================================================================ */
function buildHero() {
  const el = document.getElementById("hero");
  if (!el) return;
  const p = CONFIG.personal;

  el.innerHTML = `
    <div class="container">
      <div class="hero__name reveal">
        ${esc(p.lastName)}<br>${esc(p.firstName)}
      </div>
      <p class="hero__title reveal reveal-d1">${esc(p.title)}</p>
    </div>
  `;
}


/* ================================================================
   ABOUT
   ================================================================ */
function buildAbout() {
  if (!CONFIG.sections.showAbout) return;
  const el = document.getElementById("about");
  if (!el) return;
  const a = CONFIG.about;
  const p = CONFIG.personal;

  const bioHtml = a.bio.map(para => `<p>${esc(para)}</p>`).join("");

  const focusHtml = CONFIG.sections.showFocusAreas && a.focusAreas.length
    ? `<div class="about__focus-areas reveal">${a.focusAreas.map(f => `<span class="tag">${esc(f)}</span>`).join("")}</div>`
    : "";

  const linkedIn = CONFIG.social.find(s => s.platform.toLowerCase() === "linkedin");

  el.innerHTML = `
    <div class="container">
      <div class="section-header reveal">
        <h2 class="section-header__title">About</h2>
        <div class="section-header__line" aria-hidden="true"></div>
      </div>
      <div class="about__subtitle reveal">${esc(a.subtitle)}</div>
      <div class="about__bio reveal">${bioHtml}</div>
      ${focusHtml}
      <div class="about__ctas reveal">
        <a href="mailto:${esc(p.email)}" class="about__cta">
          Say hello → ${esc(p.email)} <span class="arrow" aria-hidden="true"></span>
        </a>
        ${linkedIn ? `
          <a href="${linkedIn.url}" target="_blank" rel="noopener noreferrer" class="about__cta">
            Explore LinkedIn <span class="arrow" aria-hidden="true">→</span>
          </a>
        ` : ""}
      </div>
    </div>
  `;
}


/* ================================================================
   EXPERIENCE
   ================================================================ */
function buildExperience() {
  if (!CONFIG.sections.showExperience) return;
  const el = document.getElementById("experience");
  if (!el) return;

  const cardsHtml = CONFIG.experience.map((exp, i) => {
    const websiteHtml = exp.website
      ? `<div class="exp-meta-item">
           <div class="exp-meta-item__label">Website</div>
           <div class="exp-meta-item__value">
             <a href="${exp.website.url}" target="_blank" rel="noopener noreferrer">${esc(exp.website.label)} →</a>
           </div>
         </div>`
      : "";

    const longDescHtml = exp.longDescription
      ? `<p class="exp-card__long-desc">${esc(exp.longDescription)}</p>`
      : "";

    return `
      <article class="exp-card reveal">
        <div class="exp-card__header">
          <div>
            <h3 class="exp-card__company">${esc(exp.company)}</h3>
            <div class="exp-card__tagline">${esc(exp.tagline)}</div>
          </div>
          <div class="exp-card__period">${esc(exp.period)}</div>
        </div>
        <p class="exp-card__desc">${esc(exp.description)}</p>
        ${longDescHtml}
        <div class="exp-card__meta">
          <div class="exp-meta-item">
            <div class="exp-meta-item__label">Position</div>
            <div class="exp-meta-item__value">${esc(exp.position)}</div>
          </div>
          <div class="exp-meta-item">
            <div class="exp-meta-item__label">Location</div>
            <div class="exp-meta-item__value">${esc(exp.location)}</div>
          </div>
          <div class="exp-meta-item">
            <div class="exp-meta-item__label">Industry</div>
            <div class="exp-meta-item__value">${esc(exp.industry)}</div>
          </div>
          ${websiteHtml}
        </div>
      </article>
    `;
  }).join("");

  el.innerHTML = `
    <div class="container">
      <div class="section-header reveal">
        <h2 class="section-header__title">Experience</h2>
        <div class="section-header__line" aria-hidden="true"></div>
      </div>
      <div class="experience-list">${cardsHtml}</div>
    </div>
  `;
}


/* ================================================================
   PROJECTS
   ================================================================ */
function buildProjects() {
  if (!CONFIG.sections.showProjects) return;
  const el = document.getElementById("projects");
  if (!el) return;

  const cardsHtml = CONFIG.projects.map((proj, pIdx) => {
    const tagsHtml = proj.tags.map(t => `<span class="tag">${esc(t)}</span>`).join("");

    const hasMultiple = proj.images.length > 1;
    const slidesHtml = proj.images.map((src, sIdx) => `
      <div class="carousel__slide ${sIdx === 0 ? "active" : ""}" data-index="${sIdx}">
        <img src="${src}" alt="${esc(proj.title)} screenshot ${sIdx + 1}" loading="lazy">
      </div>
    `).join("");

    const carouselHtml = `
      <div class="carousel" data-carousel data-project="${pIdx}">
        <div class="carousel__track">${slidesHtml}</div>
        ${hasMultiple ? `
          <div class="carousel__indicator" data-carousel-indicator>1 / ${proj.images.length}</div>
          <div class="carousel__nav" aria-hidden="true">
            <button class="carousel__prev" data-carousel-prev aria-label="Previous image">‹</button>
            <button class="carousel__next" data-carousel-next aria-label="Next image">›</button>
          </div>
        ` : ""}
      </div>
    `;

    const linkHtml = proj.link
      ? `<a href="${proj.link.url}" target="_blank" rel="noopener noreferrer" class="project-card__link">${esc(proj.link.label)} <span class="arrow" aria-hidden="true">→</span></a>`
      : "";

    const techHtml = proj.techNote
      ? `<p class="project-card__tech">${esc(proj.techNote)}</p>`
      : "";

    return `
      <article class="project-card reveal">
        <div class="project-card__top">
          <div>
            <h3 class="project-card__title">${esc(proj.title)}</h3>
            <div class="project-card__tags">${tagsHtml}</div>
          </div>
          <div class="project-card__year">${esc(proj.year)}</div>
        </div>
        ${carouselHtml}
        <p class="project-card__desc">${esc(proj.description)}</p>
        ${techHtml}
        ${linkHtml}
      </article>
    `;
  }).join("");

  el.innerHTML = `
    <div class="container">
      <div class="section-header reveal">
        <h2 class="section-header__title">Projects</h2>
        <div class="section-header__line" aria-hidden="true"></div>
      </div>
      <div class="projects-list">${cardsHtml}</div>
    </div>
  `;

  initCarousels();
}


/* ================================================================
   CAROUSEL LOGIC
   ================================================================ */
function initCarousels() {
  document.querySelectorAll("[data-carousel]").forEach(carousel => {
    const slides    = carousel.querySelectorAll(".carousel__slide");
    const indicator = carousel.querySelector("[data-carousel-indicator]");
    const prevBtn   = carousel.querySelector("[data-carousel-prev]");
    const nextBtn   = carousel.querySelector("[data-carousel-next]");
    if (slides.length < 2) return;

    let current = 0;
    const total = slides.length;

    function goTo(idx) {
      slides[current].classList.remove("active");
      current = (idx + total) % total;
      slides[current].classList.add("active");
      if (indicator) indicator.textContent = `${current + 1} / ${total}`;
    }

    if (prevBtn) prevBtn.addEventListener("click", (e) => { e.stopPropagation(); goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener("click", (e) => { e.stopPropagation(); goTo(current + 1); });

    /* Swipe support */
    let startX = 0;
    carousel.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener("touchend", (e) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        goTo(diff > 0 ? current + 1 : current - 1);
      }
    }, { passive: true });
  });
}


/* ================================================================
   FOOTER / CONTACT
   ================================================================ */
function buildFooter() {
  const el = document.getElementById("contact");
  if (!el) return;
  const p = CONFIG.personal;
  const f = CONFIG.footer;

  const copyright = f.copyright || `© ${p.firstName.toUpperCase()} ${p.lastName.toUpperCase()} ${new Date().getFullYear()}`;

  const socialsHtml = CONFIG.social.map(s =>
    `<a href="${s.url}" target="_blank" rel="noopener noreferrer">${esc(s.platform)}</a>`
  ).join("");

  el.innerHTML = `
    <div class="container">
      <div class="footer__divider" aria-hidden="true"></div>
      <h2 class="footer__cta reveal">${esc(f.cta)}</h2>
      <a href="mailto:${esc(p.email)}" class="footer__email reveal reveal-d1">
        ${esc(p.email)} <span class="arrow" aria-hidden="true">→</span>
      </a>
      <div class="footer__socials reveal reveal-d2">${socialsHtml}</div>
      <p class="footer__copy reveal reveal-d3">${esc(copyright)}</p>
    </div>
  `;
}


/* ================================================================
   SCROLL REVEAL (IntersectionObserver)
   ================================================================ */
function initReveal() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });

  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}


/* ================================================================
   SMOOTH SCROLL
   ================================================================ */
function initSmoothScroll() {
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href^='#']");
    if (!a) return;
    const id = a.getAttribute("href").slice(1);
    if (!id) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}


/* ================================================================
   BOOT
   ================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  applyMeta();
  buildHeader();
  buildHero();
  buildAbout();
  buildExperience();
  buildProjects();
  buildFooter();

  requestAnimationFrame(() => {
    initReveal();
  });
  initSmoothScroll();
});
