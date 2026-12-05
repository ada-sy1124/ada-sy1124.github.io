(() => {
  "use strict";

  const root = document.documentElement;
  const profile = window.PERSONAL_SITE || {};
  const text = (value) => typeof value === "string" ? value : "";
  const list = (value) => Array.isArray(value) ? value : [];
  const create = (tag, className, content) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = text(content);
    return element;
  };

  // Personal text is always inserted as text, never interpreted as HTML.
  const safeUrl = (value) => {
    if (!text(value).trim()) return "";
    try {
      const url = new URL(value, document.baseURI);
      if (["http:", "https:"].includes(url.protocol)) return url.href;
      if (location.protocol === "file:" && url.protocol === "file:" && !/^[a-z][a-z\d+.-]*:|^\/\//i.test(value)) return url.href;
    } catch (_) { /* Invalid links stay hidden. */ }
    return "";
  };

  const makeExternalLink = (className, label, url) => {
    const link = create("a", className, label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
  };

  const setTheme = (theme) => {
    root.dataset.theme = theme;
    const label = theme === "dark" ? "切换为浅色主题" : "切换为深色主题";
    themeButton.setAttribute("aria-label", label);
    themeButton.title = label;
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#171c1b" : "#f8f9fc";
  };
  const themeButton = document.querySelector(".theme-toggle");
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let savedTheme = null;
  try { savedTheme = localStorage.getItem("personal-site-theme"); } catch (_) { /* Storage may be disabled. */ }
  if (!["light", "dark"].includes(savedTheme)) savedTheme = null;
  setTheme(savedTheme || (systemTheme.matches ? "dark" : "light"));
  themeButton.hidden = false;
  themeButton.addEventListener("click", () => {
    savedTheme = root.dataset.theme === "dark" ? "light" : "dark";
    setTheme(savedTheme);
    try { localStorage.setItem("personal-site-theme", savedTheme); } catch (_) { /* Theme still works without persistence. */ }
  });
  systemTheme.addEventListener("change", (event) => {
    if (!savedTheme) setTheme(event.matches ? "dark" : "light");
  });

  document.querySelectorAll("[data-field]").forEach((element) => {
    const value = profile[element.dataset.field];
    if (typeof value === "string") element.textContent = value;
  });
  if (text(profile.pageTitle)) {
    document.title = profile.pageTitle;
    document.querySelector('meta[property="og:title"]').content = profile.pageTitle;
  }
  if (text(profile.description)) {
    document.querySelector('meta[name="description"]').content = profile.description;
    document.querySelector('meta[property="og:description"]').content = profile.description;
  }
  document.querySelector("#year").textContent = String(new Date().getFullYear());

  const portrait = document.querySelector("#portrait-image");
  const portraitPlaceholder = document.querySelector("#portrait-placeholder");
  const portraitUrl = safeUrl(profile.portrait);
  if (portraitUrl) {
    portrait.addEventListener("load", () => {
      portrait.hidden = false;
      portraitPlaceholder.hidden = true;
      document.querySelector(".hero-art").setAttribute("aria-label", text(profile.portraitAlt) || "个人照片");
    });
    portrait.addEventListener("error", () => {
      portrait.hidden = true;
      portraitPlaceholder.hidden = false;
    });
    portrait.alt = text(profile.portraitAlt) || "个人照片";
    portrait.src = portraitUrl;
  }

  if (Array.isArray(profile.about)) {
    document.querySelector("#about-paragraphs").replaceChildren(...profile.about.map((paragraph) => create("p", "", paragraph)));
  }
  if (Array.isArray(profile.interests)) {
    document.querySelector("#interests").replaceChildren(...profile.interests.map((interest) => create("span", "", interest)));
  }
  if (Array.isArray(profile.facts)) {
    const facts = profile.facts.filter(Boolean).map((fact) => {
      const item = create("div", "fact");
      item.append(create("span", "fact-label", fact.label), create("p", "", fact.value));
      return item;
    });
    document.querySelector("#facts").replaceChildren(...facts);
    document.querySelector("#facts").hidden = facts.length === 0;
  }

  if (Array.isArray(profile.experience)) {
    const entries = profile.experience.filter(Boolean).map((experience) => {
      const item = create("article", "timeline-entry");
      const body = create("div");
      body.append(create("h3", "", experience.organization), create("p", "timeline-role", experience.role), create("p", "timeline-description", experience.description));
      item.append(create("p", "timeline-period", experience.period), body);
      return item;
    });
    document.querySelector("#timeline").replaceChildren(...(entries.length ? entries : [create("p", "empty-message", "在这里记录你的下一段经历。") ]));
  }

  const artwork = {};
  for (const style of ["lilac", "peach", "mint"]) {
    artwork[style] = document.querySelector(`.art-${style}`).cloneNode(true);
  }
  if (Array.isArray(profile.projects)) {
    const projects = profile.projects.filter(Boolean).map((project) => {
      const card = create("article", "project-card");
      const style = Object.prototype.hasOwnProperty.call(artwork, project.style) ? project.style : "lilac";
      const art = artwork[style].cloneNode(true);
      const imageUrl = safeUrl(project.image);
      if (imageUrl) {
        const image = create("img", "project-image");
        image.alt = text(project.imageAlt) || text(project.title);
        image.decoding = "async";
        image.addEventListener("load", () => {
          art.removeAttribute("aria-hidden");
          art.replaceChildren(image);
        });
        // The illustration remains visible if a custom image cannot load.
        image.src = imageUrl;
      }
      const body = create("div", "project-copy");
      const tags = create("div", "project-tags");
      tags.append(...list(project.tags).map((tag) => create("span", "", tag)));
      body.append(create("p", "project-category", project.category), create("h3", "", project.title), create("p", "project-description", project.description), tags);
      const url = safeUrl(project.url);
      if (url) {
        const link = makeExternalLink("project-link", "查看作品", url);
        link.setAttribute("aria-label", `查看作品：${text(project.title)}（在新标签页打开）`);
        body.append(link);
      }
      card.append(art, body);
      return card;
    });
    document.querySelector("#project-list").replaceChildren(...(projects.length ? projects : [create("p", "empty-message", "未来的作品，将在这里相遇。") ]));
  }

  const contactLinks = document.querySelector("#contact-links");
  const contacts = [];
  const email = text(profile.email).trim();
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (hasEmail) contacts.push({ label: "Email", text: email, url: `mailto:${encodeURIComponent(email)}`, copyValue: email });
  list(profile.socialLinks).filter(Boolean).forEach((social) => {
    const url = safeUrl(social.url);
    if (url) contacts.push({ label: text(social.label), text: text(social.text) || text(social.label), url, copyValue: url });
  });
  contactLinks.replaceChildren(...contacts.map((contact) => {
    const link = contact.url.startsWith("mailto:") ? create("a", "contact-link") : makeExternalLink("contact-link", "", contact.url);
    link.href = contact.url;
    link.append(create("span", "", contact.label), create("span", "contact-value", contact.text));
    return link;
  }));
  const contactPlaceholder = document.querySelector("#contact-placeholder");
  contactPlaceholder.textContent = text(profile.contactPlaceholder);
  contactPlaceholder.hidden = !text(profile.contactPlaceholder);
  const copyButton = document.querySelector("#copy-contact");
  if (contacts.length) {
    const contact = contacts[0];
    copyButton.hidden = false;
    copyButton.textContent = hasEmail ? "复制邮箱地址" : `复制 ${contact.label} 链接`;
    copyButton.addEventListener("click", async () => {
      const status = document.querySelector("#copy-status");
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(contact.copyValue);
        status.textContent = hasEmail ? "邮箱已复制，期待你的来信。" : "链接已复制。";
      } catch (_) {
        status.textContent = `请选中并手动复制：${contact.copyValue}`;
      }
    });
  }

  const menu = document.querySelector("#site-nav");
  const menuButton = document.querySelector(".menu-toggle");
  const setMenuOpen = (open) => {
    menu.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
  };
  menuButton.hidden = false;
  menuButton.addEventListener("click", () => setMenuOpen(menuButton.getAttribute("aria-expanded") !== "true"));
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));
  document.addEventListener("click", (event) => {
    if (!menu.contains(event.target) && !menuButton.contains(event.target)) setMenuOpen(false);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
  window.matchMedia("(min-width: 761px)").addEventListener("change", () => setMenuOpen(false));
  root.dataset.js = "true";

  if ("IntersectionObserver" in window) {
    const navLinks = [...menu.querySelectorAll("a")];
    const sections = [...document.querySelectorAll("main > section[id]")];
    const visible = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target));
      const active = sections.find((section) => visible.has(section));
      navLinks.forEach((link) => {
        if (active && link.hash === `#${active.id}`) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }, { rootMargin: "-15% 0px -45% 0px", threshold: 0 });
    sections.forEach((section) => observer.observe(section));
  }
})();
