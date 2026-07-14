/* ==========================================================================
   Abdulrehman Khan — Portfolio — Interactivity
   ========================================================================== */

/* ---------------- WhatsApp helpers ---------------- */
function waLink(message) {
  return `https://wa.me/${SITE.whatsappDial}?text=${encodeURIComponent(message)}`;
}

function emptyState(message, icon = "sparkles") {
  return `
    <div class="empty-state glass reveal in-view">
      <i data-lucide="${icon}" style="width:28px;height:28px"></i>
      <p>${message}</p>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {

  /* ---------------- Loading screen ---------------- */
  const loadingScreen = document.getElementById("loading-screen");
  setTimeout(() => loadingScreen.classList.add("hide"), 900);

  /* ---------------- Theme toggle ---------------- */
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const root = document.documentElement;

  function applyTheme(theme) {
    root.classList.toggle("light", theme === "light");
    themeIcon.setAttribute("data-lucide", theme === "light" ? "moon" : "sun");
    if (window.lucide) lucide.createIcons();
    localStorage.setItem("theme", theme);
  }

  const storedTheme = localStorage.getItem("theme");
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  applyTheme(storedTheme || (prefersLight ? "light" : "dark"));

  themeToggle.addEventListener("click", () => {
    const next = root.classList.contains("light") ? "dark" : "light";
    applyTheme(next);
  });

  /* ---------------- Navbar scroll state + mobile menu ---------------- */
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  });

  const menuToggle = document.getElementById("menu-toggle");
  const menuIcon = document.getElementById("menu-icon");
  const mobileMenu = document.getElementById("mobile-menu");
  menuToggle.addEventListener("click", () => {
    const open = mobileMenu.classList.toggle("open");
    menuIcon.setAttribute("data-lucide", open ? "x" : "menu");
    if (window.lucide) lucide.createIcons();
  });
  mobileMenu.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuIcon.setAttribute("data-lucide", "menu");
      if (window.lucide) lucide.createIcons();
    })
  );

  /* ---------------- Custom cursor ---------------- */
  const cursorDot = document.getElementById("cursor-dot");
  const cursorRing = document.getElementById("cursor-ring");
  const noHover = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  function bindCursorHovers() {
    document.querySelectorAll("a, button, [data-hover]").forEach((el) => {
      el.addEventListener("mouseenter", () => cursorRing.classList.add("hover"));
      el.addEventListener("mouseleave", () => cursorRing.classList.remove("hover"));
    });
  }

  if (!noHover) {
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX - 3}px, ${mouseY - 3}px)`;
    });
    (function animate() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;
      requestAnimationFrame(animate);
    })();
  } else {
    cursorDot.style.display = "none";
    cursorRing.style.display = "none";
  }

  /* ---------------- Hero mouse-follow glow ---------------- */
  const heroGlow = document.getElementById("hero-glow");
  const hero = document.getElementById("hero");
  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    heroGlow.style.background = `radial-gradient(600px circle at ${x}% ${y}%, var(--glow), transparent 70%)`;
  });

  /* ---------------- Hero automation graph (SVG) ---------------- */
  (function buildHeroGraph() {
    const NODES = [
      { x: 8, y: 20 }, { x: 22, y: 55 }, { x: 15, y: 85 },
      { x: 40, y: 12 }, { x: 45, y: 68 },
      { x: 62, y: 30 }, { x: 70, y: 78 },
      { x: 88, y: 15 }, { x: 92, y: 55 }, { x: 80, y: 90 },
    ];
    const EDGES = [
      [0,1],[1,2],[0,3],[1,4],[3,5],[4,5],
      [5,6],[5,7],[6,8],[7,8],[6,9],[4,6],
    ];
    const svg = document.getElementById("hero-graph");
    const ns = "http://www.w3.org/2000/svg";
    const defs = document.createElementNS(ns, "defs");
    defs.innerHTML = `<linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#3B82F6" stop-opacity="0.5"/>
      <stop offset="100%" stop-color="#22D3EE" stop-opacity="0.1"/>
    </linearGradient>`;
    svg.appendChild(defs);

    EDGES.forEach(([a, b]) => {
      const line = document.createElementNS(ns, "line");
      line.setAttribute("x1", NODES[a].x); line.setAttribute("y1", NODES[a].y);
      line.setAttribute("x2", NODES[b].x); line.setAttribute("y2", NODES[b].y);
      line.setAttribute("stroke", "url(#edgeGrad)"); line.setAttribute("stroke-width", "0.15");
      svg.appendChild(line);
    });
    EDGES.forEach(([a, b], i) => {
      const dur = 4 + (i % 5);
      const circle = document.createElementNS(ns, "circle");
      circle.setAttribute("r", "0.5"); circle.setAttribute("fill", "#22D3EE");
      const anim = document.createElementNS(ns, "animateMotion");
      anim.setAttribute("dur", `${dur}s`); anim.setAttribute("repeatCount", "indefinite");
      anim.setAttribute("path", `M${NODES[a].x},${NODES[a].y} L${NODES[b].x},${NODES[b].y}`);
      const animOpacity = document.createElementNS(ns, "animate");
      animOpacity.setAttribute("attributeName", "opacity");
      animOpacity.setAttribute("values", "0;1;1;0");
      animOpacity.setAttribute("dur", `${dur}s`);
      animOpacity.setAttribute("repeatCount", "indefinite");
      circle.appendChild(anim); circle.appendChild(animOpacity);
      svg.appendChild(circle);
    });
    NODES.forEach((n) => {
      const circle = document.createElementNS(ns, "circle");
      circle.setAttribute("cx", n.x); circle.setAttribute("cy", n.y);
      circle.setAttribute("r", "0.7"); circle.setAttribute("fill", "#3B82F6"); circle.setAttribute("opacity", "0.8");
      svg.appendChild(circle);
    });
  })();

  /* ---------------- Hero: dynamic resume + consultation links ---------------- */
  document.querySelectorAll("[data-resume-link]").forEach((el) => {
    el.setAttribute("href", SITE.resumeUrl);
  });
  document.querySelectorAll("[data-consultation-link]").forEach((el) => {
    el.setAttribute("href", waLink(WHATSAPP_MESSAGES.consultation));
  });

  /* ---------------- Render: About tags ---------------- */
  const aboutTags = document.getElementById("about-tags");
  aboutTags.innerHTML = FOCUS_AREAS.map((t) => `<span class="tag-chip glass">${t}</span>`).join("");

  /* ---------------- Render: Services ---------------- */
  const servicesGrid = document.getElementById("services-grid");
  servicesGrid.innerHTML = SERVICES.length ? SERVICES.map((s, i) => `
    <div class="card glow-border glass reveal" data-hover>
      <div class="card-top">
        <span class="card-index">${String(i + 1).padStart(2, "0")}</span>
        <i data-lucide="arrow-up-right" class="card-arrow" style="width:16px;height:16px"></i>
      </div>
      <h3>${s.title}</h3>
      <p>${s.desc}</p>
      <div class="card-tags">${s.tags.map((t) => `<span>${t}</span>`).join("")}</div>
    </div>
  `).join("") : emptyState("Services are being finalized. Check back soon.", "briefcase");

  /* ---------------- Render: Skills ---------------- */
  const skillsGrid = document.getElementById("skills-grid");
  skillsGrid.innerHTML = Object.entries(SKILLS).map(([cat, items]) => `
    <div class="skill-col reveal">
      <h3>${cat}</h3>
      <ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>
    </div>
  `).join("");

  /* ---------------- Render: Portfolio (dynamic, empty-state aware) ---------------- */
  const portfolioGrid = document.getElementById("portfolio-grid");

  function statusBadgeClass(status) {
    return status === "In Progress" ? "status-progress" : "status-complete";
  }

  function formatCompletionDate(str) {
    if (!str) return "";
    const [y, m] = str.split("-");
    if (!m) return str;
    const d = new Date(Number(y), Number(m) - 1, 1);
    return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  }

  if (!PROJECTS.length) {
    portfolioGrid.innerHTML = emptyState("New projects and case studies are being added. Check back soon.", "folder-clock");
    portfolioGrid.style.gridTemplateColumns = "1fr";
  } else {
    portfolioGrid.innerHTML = PROJECTS.map((p, i) => {
      const hue = 210 + i * 12;
      const thumb = p.thumbnail
        ? `<img src="${p.thumbnail}" alt="${p.title}" loading="lazy" style="width:100%;height:176px;object-fit:cover;border-radius:12px;">`
        : `<div class="mockup" style="background:linear-gradient(135deg, hsla(${hue},80%,55%,0.25), hsla(${hue+40},85%,60%,0.08));">
            <div class="mockup-inner">
              <div class="mockup-dots"><span></span><span></span><span></span></div>
              <div class="mockup-body"><div class="bar"></div><div class="bar short"></div><div class="block"></div></div>
            </div>
          </div>`;
      return `
      <button class="card glow-border glass reveal" data-project="${i}" data-hover>
        ${thumb}
        <div class="card-top" style="margin-top:16px;">
          <span class="portfolio-cat" style="margin-top:0;">${p.category || ""}</span>
          <span class="status-chip ${statusBadgeClass(p.status)}">${p.status || "Completed"}</span>
        </div>
        <h3>${p.title}</h3>
        ${p.client ? `<p class="project-client mono">Client: ${p.client}</p>` : ""}
        <p>${p.description || ""}</p>
        <div class="card-tags">${(p.technologies || []).map((t) => `<span>${t}</span>`).join("")}</div>
      </button>`;
    }).join("");
  }

  /* ---------------- Portfolio modal ---------------- */
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  portfolioGrid.querySelectorAll("[data-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = PROJECTS[Number(btn.dataset.project)];
      document.getElementById("modal-category").textContent = p.category || "";
      document.getElementById("modal-title").textContent = p.title;
      document.getElementById("modal-summary").textContent = p.description || "";
      document.getElementById("modal-client").textContent = p.client ? `Client: ${p.client}` : "";
      document.getElementById("modal-client").style.display = p.client ? "block" : "none";
      document.getElementById("modal-date").textContent = formatCompletionDate(p.completionDate);
      document.getElementById("modal-status").textContent = p.status || "Completed";
      document.getElementById("modal-status").className = `status-chip ${statusBadgeClass(p.status)}`;

      const featuresEl = document.getElementById("modal-features");
      if (p.features && p.features.length) {
        featuresEl.innerHTML = p.features.map((f) => `<li>${f}</li>`).join("");
        featuresEl.parentElement.style.display = "block";
      } else {
        featuresEl.parentElement.style.display = "none";
      }

      document.getElementById("modal-tags").innerHTML = (p.technologies || []).map((t) => `<span>${t}</span>`).join("");

      const demoBtn = document.getElementById("modal-demo");
      const githubBtn = document.getElementById("modal-github");
      const caseStudyBtn = document.getElementById("modal-case-study");
      demoBtn.style.display = p.liveUrl ? "flex" : "none";
      if (p.liveUrl) demoBtn.href = p.liveUrl;
      githubBtn.style.display = p.githubUrl ? "flex" : "none";
      if (p.githubUrl) githubBtn.href = p.githubUrl;
      caseStudyBtn.style.display = p.caseStudyUrl ? "flex" : "none";
      if (p.caseStudyUrl) caseStudyBtn.href = p.caseStudyUrl;

      modal.classList.add("open");
    });
  });
  modalClose.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

  /* ---------------- Render: Why Work With Me (qualitative cards) ---------------- */
  const whyGrid = document.getElementById("why-grid");
  whyGrid.innerHTML = WHY.map((w) => `
    <div class="why-card glass reveal">
      <i data-lucide="${w.icon}" class="icon" style="width:22px;height:22px"></i>
      <h3>${w.label}</h3>
      <p>${w.desc}</p>
    </div>
  `).join("");

  /* ---------------- Render: Process timeline ---------------- */
  const processList = document.getElementById("process-list");
  processList.innerHTML = PROCESS.map((p, i) => `
    <div class="timeline-item reveal">
      <span class="timeline-num">${i + 1}</span>
      <div class="timeline-card glass">
        <h3><span class="num-mobile">${String(i + 1).padStart(2, "0")}</span>${p.step}</h3>
        <p>${p.desc}</p>
      </div>
    </div>
  `).join("");

  /* ---------------- Testimonials (dynamic, empty-state aware) ---------------- */
  const testiSection = document.getElementById("testimonials");
  const testiCard = document.getElementById("testi-card");
  const testiDots = document.getElementById("testi-dots");
  const testiNav = document.querySelector(".testi-nav");
  let testiIndex = 0;

  function renderTesti() {
    if (!TESTIMONIALS.length) {
      testiCard.innerHTML = emptyState("Client testimonials will be added here as projects are completed.", "message-square-quote");
      testiNav.style.display = "none";
      return;
    }
    const t = TESTIMONIALS[testiIndex];
    const stars = t.rating
      ? `<div class="testi-stars">${Array.from({ length: 5 }, (_, i) =>
          `<i data-lucide="star" style="width:14px;height:14px" class="${i < t.rating ? "star-filled" : "star-empty"}"></i>`
        ).join("")}</div>`
      : "";
    const initials = t.name.replace(/[^A-Za-z ]/g, "").trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    testiCard.innerHTML = `
      <i data-lucide="quote" style="width:28px;height:28px"></i>
      ${stars}
      <p class="testi-quote">${t.quote}</p>
      <div class="testi-person">
        <span class="testi-avatar">${initials}</span>
        <span>
          <p class="testi-name">${t.name}</p>
          <p class="testi-role mono">${t.role}</p>
        </span>
      </div>
    `;
    testiDots.innerHTML = TESTIMONIALS.map((_, i) =>
      `<button class="${i === testiIndex ? "active" : ""}" data-i="${i}" aria-label="Go to testimonial ${i + 1}"></button>`
    ).join("");
    testiDots.querySelectorAll("button").forEach((b) =>
      b.addEventListener("click", () => { testiIndex = Number(b.dataset.i); renderTesti(); if (window.lucide) lucide.createIcons(); })
    );
    if (window.lucide) lucide.createIcons();
  }
  renderTesti();
  document.getElementById("testi-prev").addEventListener("click", () => {
    if (!TESTIMONIALS.length) return;
    testiIndex = (testiIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length; renderTesti();
  });
  document.getElementById("testi-next").addEventListener("click", () => {
    if (!TESTIMONIALS.length) return;
    testiIndex = (testiIndex + 1) % TESTIMONIALS.length; renderTesti();
  });

  /* ---------------- Render: Blog (dynamic, empty-state aware) ---------------- */
  const blogGrid = document.getElementById("blog-grid");
  if (!BLOG_POSTS.length) {
    blogGrid.innerHTML = emptyState("New articles on SEO, AI, and automation are on the way. Check back soon.", "notebook-pen");
    blogGrid.style.gridTemplateColumns = "1fr";
  } else {
    blogGrid.innerHTML = BLOG_POSTS.map((post) => {
      const d = new Date(post.date);
      const dateStr = d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      const thumb = post.thumbnail
        ? `<img src="${post.thumbnail}" alt="${post.title}" loading="lazy" style="width:100%;height:160px;object-fit:cover;border-radius:10px;margin-bottom:16px;">`
        : "";
      return `
      <a href="${post.url || '#contact'}" class="card glow-border glass blog-card reveal" data-hover>
        ${thumb}
        <div class="blog-meta">
          <span><i data-lucide="calendar" style="width:12px;height:12px"></i> ${dateStr}</span>
          <span><i data-lucide="clock" style="width:12px;height:12px"></i> ${post.readTime || ""}</span>
        </div>
        <h3>${post.title}</h3>
        <p>${post.excerpt}</p>
        <span class="blog-read">Read article <i data-lucide="arrow-up-right" style="width:14px;height:14px"></i></span>
      </a>`;
    }).join("");
  }

  /* ---------------- Render: FAQ ---------------- */
  const faqList = document.getElementById("faq-list");
  faqList.innerHTML = FAQS.map((f, i) => `
    <div class="faq-item glass reveal ${i === 0 ? "open" : ""}" data-i="${i}">
      <button class="faq-q" data-hover>
        <span>${f.q}</span>
        <i data-lucide="plus" style="width:18px;height:18px"></i>
      </button>
      <div class="faq-a"><p>${f.a}</p></div>
    </div>
  `).join("");
  faqList.querySelectorAll(".faq-item").forEach((item) => {
    item.querySelector(".faq-q").addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      faqList.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
      if (!wasOpen) item.classList.add("open");
    });
  });

  /* ---------------- Render: Social links (footer) ---------------- */
  const footerSocials = document.getElementById("footer-socials");
  footerSocials.innerHTML = SOCIAL_LINKS.map((s) => {
    let url = s.url;
    if (s.label === "WhatsApp") url = waLink(WHATSAPP_MESSAGES.default);
    if (s.label === "Email") url = `mailto:${SITE.email}`;
    const external = s.label !== "Email";
    return `<a href="${url}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ""} class="btn-icon" aria-label="${s.label}" data-hover><i data-lucide="${s.icon}" style="width:17px;height:17px"></i></a>`;
  }).join("");

  /* ---------------- Render: Quick contact cards ---------------- */
  const quickContact = document.getElementById("quick-contact");
  quickContact.innerHTML = `
    <a href="mailto:${SITE.email}" class="contact-quick-card glass" data-hover>
      <span class="icon-circle"><i data-lucide="mail" style="width:18px;height:18px"></i></span>
      <div>
        <p class="quick-label mono">Email</p>
        <p class="quick-value">${SITE.email}</p>
      </div>
    </a>
    <a href="${waLink(WHATSAPP_MESSAGES.default)}" target="_blank" rel="noopener noreferrer" class="contact-quick-card glass" data-hover>
      <span class="icon-circle"><i data-lucide="message-circle" style="width:18px;height:18px"></i></span>
      <div>
        <p class="quick-label mono">WhatsApp</p>
        <p class="quick-value">${SITE.whatsapp}</p>
      </div>
    </a>
  `;

  /* ---------------- Footer year + email ---------------- */
  document.getElementById("footer-year").textContent = `© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.`;
  document.getElementById("footer-email").textContent = SITE.email;
  document.getElementById("footer-email").setAttribute("href", `mailto:${SITE.email}`);

  /* ---------------- Re-init icons + bind cursor hovers after dynamic render ---------------- */
  if (window.lucide) lucide.createIcons();
  bindCursorHovers();

  /* ---------------- Scroll reveal (IntersectionObserver) ---------------- */
  function observeReveals() {
    const revealEls = document.querySelectorAll(".reveal:not(.in-view)");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
    revealEls.forEach((el) => io.observe(el));
  }
  observeReveals();

  /* ---------------- Floating buttons visibility ---------------- */
  const floatingWhatsapp = document.getElementById("floating-whatsapp");
  setTimeout(() => floatingWhatsapp.classList.add("show"), 1200);
  floatingWhatsapp.href = waLink(WHATSAPP_MESSAGES.default);

  /* ---------------- Contact form: dual submit (Email via EmailJS / WhatsApp) ---------------- */
  const form = document.getElementById("contact-form");
  const emailBtn = document.getElementById("submit-email-btn");
  const whatsappBtn = document.getElementById("submit-whatsapp-btn");
  const formMsg = document.getElementById("form-msg");

  // Initialize EmailJS with your Public Key (https://emailjs.com)
  if (window.emailjs) {
    emailjs.init({ publicKey: "YOUR_EMAILJS_PUBLIC_KEY" });
  }

  function getFormData() {
    const fd = new FormData(form);
    return {
      name: (fd.get("from_name") || "").toString().trim(),
      company: (fd.get("company") || "").toString().trim(),
      email: (fd.get("reply_to") || "").toString().trim(),
      phone: (fd.get("phone") || "").toString().trim(),
      service: (fd.get("service") || "").toString().trim(),
      budget: (fd.get("budget") || "").toString().trim(),
      message: (fd.get("message") || "").toString().trim(),
    };
  }

  function buildWhatsappMessage(data) {
    let msg = `Hi Abdulrehman, I'd like to discuss a project.\n\n`;
    msg += `Name: ${data.name}\n`;
    if (data.company) msg += `Company: ${data.company}\n`;
    msg += `Email: ${data.email}\n`;
    if (data.phone) msg += `Phone: ${data.phone}\n`;
    msg += `Service Needed: ${data.service}\n`;
    if (data.budget) msg += `Budget: ${data.budget}\n`;
    msg += `\nProject Details:\n${data.message}`;
    return msg;
  }

  function showFormMsg(type, html) {
    formMsg.className = `form-msg ${type}`;
    formMsg.innerHTML = html;
    formMsg.style.display = "flex";
  }

  // Send via Email (EmailJS)
  emailBtn.addEventListener("click", async () => {
    if (!form.reportValidity()) return;
    emailBtn.disabled = true;
    const originalHtml = emailBtn.innerHTML;
    emailBtn.innerHTML = `<i data-lucide="loader-2" class="spin" style="width:16px;height:16px"></i> Sending...`;
    if (window.lucide) lucide.createIcons();
    formMsg.style.display = "none";

    try {
      // Replace these with your own EmailJS Service ID and Template ID.
      // Every submission is routed to abdulrehmankhan.expert@gmail.com via the EmailJS template's "To Email" field.
      await emailjs.sendForm("YOUR_EMAILJS_SERVICE_ID", "YOUR_EMAILJS_TEMPLATE_ID", form);
      showFormMsg("success", `<i data-lucide="check-circle-2" style="width:16px;height:16px"></i> Thank you! Your message has been sent successfully. I'll get back to you within 24 hours.`);
      form.reset();
    } catch (err) {
      console.error(err);
      showFormMsg("error", `Something went wrong. Please email me directly at ${SITE.email}.`);
    } finally {
      emailBtn.disabled = false;
      emailBtn.innerHTML = originalHtml;
      if (window.lucide) lucide.createIcons();
    }
  });

  // Send via WhatsApp
  whatsappBtn.addEventListener("click", () => {
    if (!form.reportValidity()) return;
    const data = getFormData();
    const message = buildWhatsappMessage(data);
    window.open(waLink(message), "_blank", "noopener,noreferrer");
    showFormMsg("success", `<i data-lucide="check-circle-2" style="width:16px;height:16px"></i> Opening WhatsApp with your project details ready to send.`);
    if (window.lucide) lucide.createIcons();
  });

  // Prevent native form submission (buttons handle it explicitly)
  form.addEventListener("submit", (e) => e.preventDefault());

});
