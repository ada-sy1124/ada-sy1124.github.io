(() => {
  "use strict";

  const profile = window.PERSONAL_SITE;
  document.querySelector("#year").textContent = String(new Date().getFullYear());
  if (!profile || typeof profile !== "object") return;

  const text = (value) => typeof value === "string" ? value.trim() : "";
  const list = (value) => Array.isArray(value) ? value.filter((item) => item && typeof item === "object") : [];
  const create = (tag, className, content) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content !== undefined) element.textContent = text(content);
    return element;
  };
  const safeUrl = (value) => {
    const input = text(value);
    if (!input) return "";
    try {
      const url = new URL(input, document.baseURI);
      if (["https:", "http:"].includes(url.protocol)) return url.href;
      if (location.protocol === "file:" && url.protocol === "file:" && !/^[a-z][a-z\d+.-]*:|^\/\//i.test(input)) return url.href;
    } catch (_) { /* Invalid links are omitted. */ }
    return "";
  };
  const makeLink = (label, url) => {
    const link = create("a", "", label);
    link.href = url;
    if (!url.startsWith("mailto:")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    return link;
  };
  const appendText = (parent, tag, className, value) => {
    if (text(value)) parent.append(create(tag, className, value));
  };

  document.querySelectorAll("[data-field]").forEach((element) => {
    const value = profile[element.dataset.field];
    if (typeof value === "string") {
      element.textContent = value;
      element.hidden = !text(value);
    }
  });
  if (text(profile.pageTitle)) {
    document.title = profile.pageTitle;
    document.querySelector('meta[property="og:title"]').content = profile.pageTitle;
  }
  if (text(profile.description)) {
    document.querySelector('meta[name="description"]').content = profile.description;
    document.querySelector('meta[property="og:description"]').content = profile.description;
  }

  const portrait = document.querySelector("#portrait-image");
  const portraitPlaceholder = document.querySelector("#portrait-placeholder");
  document.querySelector("#portrait-container").hidden = profile.showPortrait === false;
  const portraitUrl = safeUrl(profile.portrait);
  if (portraitUrl && profile.showPortrait !== false) {
    portrait.onload = () => {
      portrait.hidden = false;
      portraitPlaceholder.hidden = true;
    };
    portrait.onerror = () => {
      portrait.hidden = true;
      portraitPlaceholder.hidden = false;
    };
    portrait.alt = text(profile.portraitAlt) || "个人照片";
    portrait.src = portraitUrl;
  }

  if (Array.isArray(profile.about)) {
    document.querySelector("#about-paragraphs").replaceChildren(...profile.about.filter(text).map((paragraph) => create("p", "", paragraph)));
  }
  if (Array.isArray(profile.interests)) {
    const interests = profile.interests.map(text).filter(Boolean);
    document.querySelector("#interests").textContent = interests.join("、") + (interests.length ? "。" : "");
    document.querySelector("#interests-section").hidden = interests.length === 0;
  }

  if (Array.isArray(profile.experience)) {
    const entries = list(profile.experience).filter((item) => text(item.organization)).map((experience) => {
      const entry = create("article", "entry");
      const heading = create("div", "entry-heading");
      heading.append(create("h3", "", experience.organization));
      appendText(heading, "p", "period", experience.period);
      entry.append(heading);
      appendText(entry, "p", "entry-detail", experience.role);
      appendText(entry, "p", "entry-description", experience.description);
      return entry;
    });
    document.querySelector("#experience-list").replaceChildren(...entries);
    document.querySelector("#experience").hidden = entries.length === 0;
  }

  if (Array.isArray(profile.projects)) {
    const projects = list(profile.projects).filter((item) => text(item.title)).map((project) => {
      const entry = create("article", "entry");
      entry.append(create("h3", "", project.title));
      appendText(entry, "p", "entry-metadata", project.metadata);
      appendText(entry, "p", "entry-description", project.description);
      const links = create("div", "entry-links");
      const sources = list(project.links);
      // Retain support for the previous single-link configuration.
      if (text(project.url)) sources.push({ label: "查看项目", url: project.url });
      sources.forEach((source) => {
        const url = safeUrl(source.url);
        if (url && text(source.label)) links.append(makeLink(source.label, url));
      });
      if (links.children.length) entry.append(links);
      return entry;
    });
    document.querySelector("#project-list").replaceChildren(...projects);
    document.querySelector("#projects").hidden = projects.length === 0;
  }

  const contacts = [];
  const email = text(profile.email);
  const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (hasEmail) contacts.push(makeLink(email, "mailto:" + encodeURIComponent(email)));
  list(profile.socialLinks).forEach((social) => {
    const url = safeUrl(social.url);
    if (url && text(social.label)) contacts.push(makeLink(social.label, url));
  });
  const contactLinks = document.querySelector("#contact-links");
  contactLinks.replaceChildren(...contacts);
  contactLinks.hidden = contacts.length === 0;
  const contactPlaceholder = document.querySelector("#contact-placeholder");
  contactPlaceholder.textContent = text(profile.contactPlaceholder);
  contactPlaceholder.hidden = hasEmail || !text(profile.contactPlaceholder);
})();
