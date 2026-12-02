/* ============================================================
   PSO FREELANCE — Pardeep Singh Raghuvanshi
   Pure HTML5 + CSS3 + JS · No frameworks
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Site config (edit your details here) ---------- */
  var SITE = {
    name: "PSO FREELANCE",
    owner: "Pardeep Singh Raghuvanshi",
    email: "psofreelance2019@gmail.com",
    // WhatsApp: international format, digits only (India +91 7988717234)
    whatsappNumber: "917988717234",
    whatsappDisplay: "+91 79887 17234",
    since: 2018,
  };

  function waLink(msg) {
    return "https://wa.me/" + SITE.whatsappNumber + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }

  var WA_GREETING = "Hi " + SITE.owner + "! I found your PSO FREELANCE website and I'm interested in a project. Can we talk?";

  /* ---------- Data ---------- */
  var SERVICES = [
    { icon: "🌐", title: "Web Development", desc: "Custom, hand-coded websites and web apps built with modern stacks — fast loading, secure, pixel-perfect and scalable from day one.", features: ["Next.js / React builds", "CMS integration", "APIs & databases", "Performance tuned"] },
    { icon: "✏️", title: "UI/UX Design", desc: "Interfaces that feel effortless. Research-driven wireframes, prototypes and polished visual systems your users will love.", features: ["Wireframes & prototypes", "Design systems", "Mobile-first layouts", "Accessibility first"] },
    { icon: "🛒", title: "E-Commerce Solutions", desc: "Online stores engineered to sell — smooth checkout, payment gateways, inventory and everything your shop needs to grow.", features: ["Shopify / WooCommerce", "Payment integration", "Product management", "Conversion focused"] },
    { icon: "📈", title: "SEO & Performance", desc: "Get found on Google and load in a blink. Technical SEO, Core Web Vitals and analytics so traffic turns into revenue.", features: ["Technical SEO audit", "Core Web Vitals", "Speed optimisation", "Analytics setup"] },
    { icon: "🔧", title: "Maintenance & Support", desc: "Sleep easy — updates, backups, security monitoring and content edits handled for you, month after month.", features: ["Security updates", "Regular backups", "Content edits", "Priority support"] },
    { icon: "🎨", title: "Brand & Graphic Design", desc: "Logos, color systems and marketing visuals that make your business look as professional as it truly is.", features: ["Logo design", "Brand guidelines", "Social media kits", "Print & digital assets"] },
  ];

  var PLANS = [
    { icon: "⚡", name: "Starter", tagline: "Perfect for personal brands & small businesses", price: 299, unit: "one-time", featured: false, features: ["Up to 5 pages custom website", "Mobile-first responsive design", "Contact form integration", "Basic on-page SEO", "2 revision rounds", "1 month free support", "Delivery in 1–2 weeks"] },
    { icon: "👑", name: "Professional", tagline: "For growing businesses that need more muscle", price: 699, unit: "one-time", featured: true, features: ["Up to 12 pages / CMS-driven site", "Custom UI/UX design process", "Animations & interactions", "Blog / portfolio module", "Advanced SEO + Analytics", "Speed & performance tuning", "4 revision rounds", "3 months free support"] },
    { icon: "🏢", name: "Enterprise", tagline: "Full-scale web apps & e-commerce platforms", price: 1499, unit: "starting at", featured: false, features: ["Custom web application", "E-commerce / booking systems", "Database & API development", "Admin dashboard", "Payment gateway integration", "Security hardening", "Unlimited revisions (scoped)", "6 months priority support"] },
  ];

  var PROJECTS = [
    { title: "Lumina Studio", category: "Photography Portfolio", year: "2026", gradient: "linear-gradient(135deg, #6b4a1f, #a97c2e, #f0b429)", mock: "G A L L E R Y", summary: "A cinematic portfolio with full-bleed galleries, lazy-loaded imagery and buttery-smooth scroll transitions.", detail: "A photographer needed a portfolio that lets the imagery speak. I designed a minimal, dark gallery system with a masonry grid, keyboard navigation and sub-second page loads — image weight cut by 60% via next-gen formats.", deliverables: ["UI/UX design", "Custom Next.js build", "Image pipeline", "CMS for galleries"], tags: ["Next.js", "Design", "CMS"] },
    { title: "Cafe Aroma", category: "Restaurant & Online Orders", year: "2025", gradient: "linear-gradient(135deg, #5c3d20, #8a6a2a, #f5d576)", mock: "M E N U", summary: "A warm, appetite-driven website with an interactive menu and a table-booking flow that raised reservations by 40%.", detail: "A local cafe wanted online visibility and fewer phone calls. I delivered a mobile-first site with a filterable menu, WhatsApp/C2C ordering and an easy booking widget. PageSpeed mobile score went from 34 to 96.", deliverables: ["Brand refresh", "Menu system", "Booking widget", "Local SEO"], tags: ["React", "SEO", "Booking"] },
    { title: "FitForge Gym", category: "Membership Web App", year: "2025", gradient: "linear-gradient(135deg, #2e4a3a, #4a7a5c, #e8d577)", mock: "F I T N E S S", summary: "A membership platform with class scheduling, trainer profiles and Stripe-powered subscription payments.", detail: "FitForge needed to move sign-ups from the front desk to the web. I built a full membership flow — browse plans, book classes, pay online — plus an admin dashboard for staff to manage schedules and members.", deliverables: ["Web app development", "Stripe integration", "Admin dashboard", "Auth system"], tags: ["Next.js", "Stripe", "Dashboard"] },
    { title: "Verve Agency", category: "Corporate Website", year: "2024", gradient: "linear-gradient(135deg, #6b3520, #a85c2e, #f0b429)", mock: "A G E N C Y", summary: "A bold creative-agency site with scroll-driven storytelling, animated case studies and a 3x lift in inquiries.", detail: "A boutique marketing agency wanted to look bigger than they were. I designed an assertive visual language — oversized type, case-study reels and scroll-triggered reveals — and wired every CTA into their CRM.", deliverables: ["Brand identity", "Web design", "Framer animations", "CRM integration"], tags: ["Design", "Animation", "Corporate"] },
    { title: "NestFinder", category: "Real Estate Platform", year: "2024", gradient: "linear-gradient(135deg, #3a3d2e, #6a705c, #f0d576)", mock: "P R O P E R T Y", summary: "Property listings with map search, smart filters and virtual tours — built for speed across 5,000+ listings.", detail: "A real-estate startup needed a listings platform that stays fast at scale. I implemented faceted search, map integration, saved favorites and optimistic UI so browsing feels instant even on 3G.", deliverables: ["Full-stack build", "Search & filters", "Map integration", "Virtual tours"], tags: ["React", "Maps", "Full-stack"] },
    { title: "Bloom Boutique", category: "E-Commerce Store", year: "2023", gradient: "linear-gradient(135deg, #5c3548, #a8658a, #f0b4c8)", mock: "S H O P", summary: "A WooCommerce store rebuilt into a headless storefront — checkout time halved, repeat purchases up 25%.", detail: "A gift boutique was losing sales to a slow, cluttered theme. I rebuilt the storefront headless with one-page checkout, smart upsells and inventory sync. Conversion rate nearly doubled within two months.", deliverables: ["Headless commerce", "Checkout UX", "Payment gateways", "Inventory sync"], tags: ["E-commerce", "WooCommerce", "UX"] },
  ];

  var TESTIMONIALS = [
    { name: "Sarah Mitchell", role: "Owner, Bloom Boutique", initials: "SM", stars: 5, quote: "Pardeep rebuilt our store from scratch and our sales followed — conversion nearly doubled in two months. He explained everything in plain language and never once missed a deadline." },
    { name: "David Osei", role: "Founder, FitForge Gym", initials: "DO", stars: 5, quote: "We needed memberships, scheduling and payments in one place. PSO FREELANCE delivered a platform our staff actually enjoy using. Genuinely the best money we've spent on the business." },
    { name: "Priya Sharma", role: "Director, Verve Agency", initials: "PS", stars: 5, quote: "The website Pardeep designed gets compliments weekly and inquiries have tripled. He thinks like a partner, not a vendor — pushing back when an idea wouldn't serve us." },
    { name: "Marco Pellegrini", role: "Photographer, Lumina Studio", initials: "MP", stars: 5, quote: "My photos finally have a home worthy of them. Fast, elegant, and my clients book directly through the site now. Communication was flawless from start to finish." },
  ];

  var SKILLS = [
    { name: "HTML / CSS / Tailwind", level: 96 },
    { name: "JavaScript / TypeScript", level: 92 },
    { name: "React / Next.js", level: 90 },
    { name: "UI/UX Design (Figma)", level: 88 },
    { name: "Node.js / APIs / Databases", level: 84 },
    { name: "SEO & Performance", level: 86 },
  ];

  var TECH_MARQUEE = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Figma", "JavaScript", "Framer Motion", "Prisma", "PostgreSQL", "WordPress", "SEO"];

  var CODE_LINES = [
    "const developer = {",
    '  name: "Pardeep Singh Raghuvanshi",',
    '  brand: "PSO FREELANCE",',
    '  role: "Web Developer & Designer",',
    '  skills: ["React", "Next.js", "TypeScript",',
    '            "Tailwind", "Node.js", "UI/UX"],',
    '  passion: "pixel-perfect experiences",',
    '  experience: "8+ years since 2018",',
    "  hireable: true,",
    "};",
  ];

  var BUDGETS = ["Under $500", "$500 – $1,000", "$1,000 – $3,000", "$3,000+"];

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); };

  /* ---------- Navbar ---------- */
  var navbar = $("#navbar");
  var menuToggle = $("#menu-toggle");
  var mobileMenu = $("#mobile-menu");

  function onScroll() { navbar.classList.toggle("scrolled", window.scrollY > 24); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function closeMenu() {
    mobileMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }
  menuToggle.addEventListener("click", function () {
    var open = !mobileMenu.hidden;
    mobileMenu.hidden = open;
    menuToggle.setAttribute("aria-expanded", String(!open));
    menuToggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
  });
  mobileMenu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeMenu);
  });

  /* ---------- Typewriter code card ---------- */
  (function typewriter() {
    var pre = $("#code-body");
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var line = 0, ch = 0;

    function render() {
      var html = "";
      for (var i = 0; i < line; i++) html += '<span class="ln"><span class="ln-no">' + (i + 1) + '</span><span class="ln-code">' + esc(CODE_LINES[i]) + "</span></span>";
      if (line < CODE_LINES.length) {
        var partial = CODE_LINES[line].slice(0, ch);
        html += '<span class="ln"><span class="ln-no">' + (line + 1) + '</span><span class="ln-code">' + esc(partial) + '<span class="blink"></span></span></span>';
      }
      pre.innerHTML = html;
    }

    if (reduce) { line = CODE_LINES.length; render(); return; }

    function tick() {
      if (line >= CODE_LINES.length) return;
      if (ch < CODE_LINES[line].length) { ch++; render(); setTimeout(tick, 26); }
      else { line++; ch = 0; render(); setTimeout(tick, 240); }
    }
    tick();
  })();

  /* ---------- Tech marquee ---------- */
  (function marquee() {
    var track = $("#marquee-track");
    track.innerHTML = TECH_MARQUEE.concat(TECH_MARQUEE).map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
  })();

  /* ---------- Render sections from data ---------- */
  (function renderServices() {
    $("#services-grid").innerHTML = SERVICES.map(function (s) {
      return '<article class="svc-card" data-reveal>' +
        '<div class="svc-icon" aria-hidden="true">' + s.icon + "</div>" +
        "<h3>" + esc(s.title) + "</h3>" +
        "<p>" + esc(s.desc) + "</p>" +
        '<ul class="svc-features">' + s.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
        '<a href="#contact" class="svc-link">Request this service →</a>' +
        "</article>";
    }).join("");
  })();

  (function renderPricing() {
    $("#pricing-grid").innerHTML = PLANS.map(function (p) {
      return '<article class="price-card' + (p.featured ? " featured" : "") + '" data-reveal>' +
        (p.featured ? '<span class="pop-badge">👑 Most popular</span>' : "") +
        '<div class="price-head"><span class="icon" aria-hidden="true">' + p.icon + "</span>" +
        "<div><h3>" + esc(p.name) + "</h3><small>" + esc(p.tagline) + "</small></div></div>" +
        '<div class="price-value"><span class="currency">$</span>' + p.price + ' <span class="unit">' + esc(p.unit) + "</span></div>" +
        '<ul class="price-features">' + p.features.map(function (f) { return "<li>" + esc(f) + "</li>"; }).join("") + "</ul>" +
        '<a href="#contact" class="btn ' + (p.featured ? "btn-primary" : "btn-outline") + '">Get started →</a>' +
        "</article>";
    }).join("");
  })();

  (function renderWork() {
    $("#work-grid").innerHTML = PROJECTS.map(function (p, i) {
      return '<button type="button" class="proj-card" data-reveal data-project="' + i + '" aria-label="Open case study: ' + esc(p.title) + '">' +
        '<div class="proj-thumb" style="background:' + p.gradient + '">' +
        '<span class="mock">' + esc(p.mock) + "</span>" +
        '<span class="proj-year">' + esc(p.year) + "</span>" +
        "</div>" +
        '<div class="proj-body">' +
        '<span class="proj-tag">' + esc(p.category) + "</span>" +
        "<h3>" + esc(p.title) + "</h3>" +
        "<p>" + esc(p.summary) + "</p>" +
        '<div class="proj-tags">' + p.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div>" +
        "</div></button>";
    }).join("");
  })();

  (function renderTestimonials() {
    $("#testimonials-grid").innerHTML = TESTIMONIALS.map(function (t) {
      return '<article class="tst-card" data-reveal>' +
        '<span class="tst-quote-mark" aria-hidden="true">"</span>' +
        '<div class="tst-stars" aria-label="Rated ' + t.stars + ' out of 5 stars">' + "★".repeat(t.stars) + "</div>" +
        "<blockquote>" + esc(t.quote) + "</blockquote>" +
        '<div class="tst-person"><span class="tst-avatar" aria-hidden="true">' + esc(t.initials) + "</span>" +
        "<span><strong>" + esc(t.name) + "</strong><small>" + esc(t.role) + "</small></span></div>" +
        "</article>";
    }).join("");
  })();

  (function renderSkills() {
    $("#skills-list").innerHTML = SKILLS.map(function (s) {
      return '<div class="skill-row" data-reveal>' +
        '<div class="label-bar"><span class="skill-name">' + esc(s.name) + '</span><span class="skill-pct">' + s.level + "%</span></div>" +
        '<div class="skill-bar" role="progressbar" aria-label="' + esc(s.name) + ": " + s.level + '%" aria-valuenow="' + s.level + '" aria-valuemin="0" aria-valuemax="100">' +
        '<div class="skill-fill" data-level="' + s.level + '"></div></div></div>';
    }).join("");
  })();

  /* ---------- WhatsApp links ---------- */
  $("#whatsapp-float").href = waLink(WA_GREETING);
  $("#wa-info-card").href = waLink("Hi " + SITE.owner + "! I'd like to discuss a project with PSO FREELANCE.");
  $("#footer-wa").href = waLink("Hi " + SITE.owner + "! I'd like to discuss a project.");

  /* ---------- Budget selector ---------- */
  var selectedBudget = BUDGETS[1];
  (function renderBudgets() {
    var wrap = $("#budget-options");
    wrap.innerHTML = BUDGETS.map(function (b, i) {
      return '<button type="button" class="budget-opt' + (i === 1 ? " active" : "") + '" role="radio" aria-checked="' + (i === 1) + '">' + esc(b) + "</button>";
    }).join("");
    wrap.addEventListener("click", function (e) {
      var btn = e.target.closest(".budget-opt");
      if (!btn) return;
      wrap.querySelectorAll(".budget-opt").forEach(function (b) {
        b.classList.remove("active");
        b.setAttribute("aria-checked", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-checked", "true");
      selectedBudget = btn.textContent.trim();
    });
  })();

  /* ---------- Inquiry message builders ---------- */
  function buildMessage(p) {
    return [
      "New Project Inquiry — PSO FREELANCE",
      "--------------------------------",
      "Name: " + p.name,
      "Email: " + p.email,
      "Project: " + (p.subject || "—"),
      "Budget: " + p.budget,
      "Details: " + p.message,
      "--------------------------------",
      "Sent: " + new Date().toLocaleString(),
    ].join("\n");
  }
  function buildMailLink(p) {
    var subject = "New Project Inquiry — PSO FREELANCE (" + p.name + ")";
    var body = buildMessage(p) + "\n\n— Submitted from the PSO FREELANCE website contact form";
    return "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }

  /* ---------- Form handling ---------- */
  var form = $("#contact-form");
  var success = $("#form-success");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var payload = {
      name: form.name.value.trim(),
      email: form.email.value.trim(),
      subject: form.subject.value.trim(),
      budget: selectedBudget,
      message: form.message.value.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      alert("Please fill in your name, email and project description.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      alert("Please enter a valid email address.");
      return;
    }

    var btn = $("#submit-btn");
    btn.classList.add("loading");
    btn.textContent = "Sending…";

    setTimeout(function () {
      // 1) WhatsApp delivery — full client details
      window.open(waLink(buildMessage(payload)), "_blank", "noopener,noreferrer");

      // 2) Email delivery — full client details via visitor's mail app
      var a = document.createElement("a");
      a.href = buildMailLink(payload);
      a.style.display = "none";
      document.body.appendChild(a);
      a.click();
      a.remove();

      // Success state
      form.hidden = true;
      success.hidden = false;
      $("#success-wa").href = waLink(buildMessage(payload));
      $("#success-mail").href = buildMailLink(payload);

      btn.classList.remove("loading");
      btn.innerHTML = "Send via WhatsApp &amp; Email →";
      form.reset();
    }, 600);
  });

  $("#send-another").addEventListener("click", function () {
    success.hidden = true;
    form.hidden = false;
    form.name.focus();
  });

  /* ---------- Project modal ---------- */
  var overlay = $("#modal-overlay");
  function openModal(i) {
    var p = PROJECTS[i];
    $("#modal-thumb").style.background = p.gradient;
    $("#modal-thumb").innerHTML = '<span class="mock" style="font-family:var(--display);font-weight:700;letter-spacing:.35em;color:rgba(20,16,10,.7);position:relative;z-index:1">' + esc(p.mock) + "</span>";
    $("#modal-badges").innerHTML =
      '<span class="proj-tag">' + esc(p.category) + "</span>" +
      '<span class="proj-tag" style="border-color:var(--border);color:var(--text-muted)">' + esc(p.year) + "</span>" +
      p.tags.map(function (t) { return '<span class="proj-tag" style="background:rgba(255,255,255,.05)">' + esc(t) + "</span>"; }).join("");
    $("#modal-title").textContent = p.title;
    $("#modal-detail").textContent = p.detail;
    $("#modal-deliverables").innerHTML = p.deliverables.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("");
    overlay.hidden = false;
    requestAnimationFrame(function () { overlay.classList.add("open"); });
    document.body.style.overflow = "hidden";
    $("#modal-close").focus();
  }
  function closeModal() {
    overlay.classList.remove("open");
    document.body.style.overflow = "";
    setTimeout(function () { overlay.hidden = true; }, 250);
  }
  $("#work-grid").addEventListener("click", function (e) {
    var card = e.target.closest("[data-project]");
    if (card) openModal(parseInt(card.getAttribute("data-project"), 10));
  });
  $("#modal-close").addEventListener("click", closeModal);
  overlay.addEventListener("click", function (e) { if (e.target === overlay) closeModal(); });
  $("#modal-cta").addEventListener("click", closeModal);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !overlay.hidden) closeModal();
  });

  /* ---------- Live clocks (visitor's real local time) ---------- */
  (function liveClock() {
    var clockEls = [$("#live-clock"), $("#footer-live-clock")];
    var zoneEls = [$("#clock-zone"), $("#footer-clock-zone")];
    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { tz = ""; }

    function fmtTime(d) {
      return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false, timeZone: tz || undefined }).format(d);
    }
    function fmtZone() {
      if (!tz) return "Local time";
      var city = tz.indexOf("/") > -1 ? tz.split("/").pop().replace(/_/g, " ") : tz;
      return city + " · auto-detected from your device";
    }

    function update() {
      var now = new Date();
      var t = fmtTime(now);
      clockEls.forEach(function (el) { if (el) el.textContent = t; });
    }
    zoneEls.forEach(function (el) { if (el) el.textContent = tz || "Local time"; });
    var z = fmtZone();
    if (zoneEls[0]) zoneEls[0].textContent = z;
    if (zoneEls[1]) zoneEls[1].textContent = "· " + (tz || "Local time");
    update();
    setInterval(update, 1000);
  })();

  /* ---------- Footer year ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Scroll reveal + skill bars ---------- */
  (function reveals() {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var els = document.querySelectorAll("[data-reveal]");
    els.forEach(function (el, i) { el.style.transitionDelay = (i % 6) * 0.06 + "s"; });

    if (reduce) {
      els.forEach(function (el) { el.classList.add("revealed"); });
      document.querySelectorAll(".skill-fill").forEach(function (f) { f.style.width = f.getAttribute("data-level") + "%"; });
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          var fill = entry.target.querySelector ? entry.target.querySelector(".skill-fill") : null;
          if (fill) fill.style.width = fill.getAttribute("data-level") + "%";
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (el) { obs.observe(el); });
  })();
})();
