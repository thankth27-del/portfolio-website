(() => {
  "use strict";

  const data = window.portfolioData;
  if (!data) {
    console.error("ไม่พบข้อมูลใน data/portfolio-data.js — ตรวจสอบเครื่องหมายจุลภาคหรือวงเล็บในไฟล์");
    return;
  }

  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const clean = (value) => String(value ?? "").trim();
  const esc = (value) => clean(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const pad = (number) => String(number).padStart(2, "0");

  /* ---------- ข้อความบนหน้าเว็บ (สองภาษา) ---------- */
  const copy = {
    th: {
      skip: "ข้ามไปยังเนื้อหาหลัก", navLabel: "เมนูหลัก", dockLabel: "เมนูสำหรับมือถือ", navHome: "หน้าแรก",
      navAbout: "เกี่ยวกับฉัน", navEducation: "การศึกษา", navSkills: "ทักษะ", navProjects: "ผลงาน", navHonors: "เกียรติบัตร", navContact: "ติดต่อ",
      shortAbout: "ประวัติ", shortEducation: "การศึกษา", shortSkills: "ทักษะ", shortProjects: "ผลงาน", shortHonors: "เกียรติบัตร", shortContact: "ติดต่อ",
      greeting: "สวัสดีครับ ผมชื่อ", nicknameShort: "ชื่อเล่น", viewProjects: "ดูผลงาน", contactMe: "ติดต่อฉัน", learningNote: "เรียนรู้ผ่านการลงมือทำ",
      statGpa: "เกรดเฉลี่ยสะสม", statLevel: "ระดับชั้น", statProjects: "ผลงาน", statCertificates: "เกียรติบัตร",
      aboutKicker: "ตัวตนและแนวคิด", aboutTitle: "เกี่ยวกับฉัน", interestTitle: "ความสนใจ", studyGoalTitle: "เป้าหมายในการเรียน", futureGoalTitle: "เป้าหมายในอนาคต",
      nicknameLabel: "ชื่อเล่น", englishNameLabel: "ชื่อภาษาอังกฤษ", thaiNameLabel: "ชื่อภาษาไทย", birthLabel: "วันเกิด",
      educationKicker: "เส้นทางการศึกษา", educationTitle: "ประวัติการศึกษา", currentStudy: "กำลังศึกษา", levelLabel: "ระดับการศึกษา", yearLabel: "ปีการศึกษา",
      gpaLabel: "เกรดเฉลี่ยสะสม", viewGrades: "ดูผลการเรียน", gradeTitle: "ผลการเรียน", gradeAlt: "ภาพสรุปผลการเรียน",
      skillsKicker: "สิ่งที่กำลังเรียนรู้", skillsTitle: "ความสามารถและทักษะ", skillsCount: "ทักษะ",
      projectsKicker: "สิ่งที่ได้ลงมือทำ", projectsTitle: "ผลงานของฉัน", featured: "ผลงานเด่น",
      openProject: "เปิดดูผลงาน", sourceCode: "ซอร์สโค้ด", enlarge: "ดูภาพขยาย",
      honorsKicker: "การเข้าร่วมและการรับรอง", honorsTitle: "เกียรติบัตรและกิจกรรม", activitiesTitle: "กิจกรรมอื่น ๆ", certificateAlt: "ภาพเกียรติบัตร",
      contactKicker: "พูดคุยและติดต่อ", contactTitle: "ติดต่อฉัน", contactIntro: "ยินดีพูดคุยเกี่ยวกับการเรียนต่อ โอกาสฝึกงาน และการทำโครงงานร่วมกัน",
      emailLabel: "อีเมล", schoolEmailLabel: "อีเมลสถานศึกษา", githubLabel: "GitHub", facebookLabel: "Facebook", openFacebook: "เปิดหน้า Facebook", locationLabel: "พื้นที่",
      copy: "คัดลอก", copied: "คัดลอกแล้ว", copyAria: "คัดลอกอีเมล",
      footerText: "แฟ้มสะสมผลงานด้านเทคโนโลยีสารสนเทศ", backTop: "กลับสู่ด้านบน ↑", backTopAria: "กลับสู่ด้านบน",
      prevImage: "ภาพก่อนหน้า", nextImage: "ภาพถัดไป", close: "ปิด",
      toEnglish: "Switch to English", toLight: "เปลี่ยนเป็นโหมดสว่าง", toDark: "เปลี่ยนเป็นโหมดมืด",
      pageTitle: "แฟ้มสะสมผลงาน",
      marqueeLabel: "เครื่องมือและเทคโนโลยีที่ใช้", filterLabel: "กรองผลงาน", filterAll: "ทั้งหมด",
      catSoftware: "ซอฟต์แวร์และเกม", catHardware: "ฮาร์ดแวร์และ IoT", catActivity: "กิจกรรม",
      projectsLead: "เลือกประเภทผลงาน หรือแตะที่รูปเพื่อดูภาพขนาดใหญ่", savePdf: "บันทึกแฟ้มสะสมผลงานเป็น PDF"
    },
    en: {
      skip: "Skip to main content", navLabel: "Main menu", dockLabel: "Mobile menu", navHome: "Home",
      navAbout: "About", navEducation: "Education", navSkills: "Skills", navProjects: "Projects", navHonors: "Certificates", navContact: "Contact",
      shortAbout: "About", shortEducation: "Study", shortSkills: "Skills", shortProjects: "Work", shortHonors: "Awards", shortContact: "Contact",
      greeting: "Hello, I’m", nicknameShort: "aka", viewProjects: "View projects", contactMe: "Contact me", learningNote: "Learning by doing",
      statGpa: "Cumulative GPA", statLevel: "Level", statProjects: "Projects", statCertificates: "Certificates",
      aboutKicker: "Profile & approach", aboutTitle: "About me", interestTitle: "Interests", studyGoalTitle: "Learning goals", futureGoalTitle: "Future goals",
      nicknameLabel: "Nickname", englishNameLabel: "Name in English", thaiNameLabel: "Name in Thai", birthLabel: "Birthday",
      educationKicker: "Academic path", educationTitle: "Education", currentStudy: "Currently studying", levelLabel: "Level", yearLabel: "Academic year",
      gpaLabel: "Cumulative GPA", viewGrades: "View transcript", gradeTitle: "Academic record", gradeAlt: "Academic record summary",
      skillsKicker: "Areas of learning", skillsTitle: "Skills & knowledge", skillsCount: "skills",
      projectsKicker: "Hands-on work", projectsTitle: "My work", featured: "Featured",
      openProject: "Open project", sourceCode: "Source code", enlarge: "View larger image",
      honorsKicker: "Participation & recognition", honorsTitle: "Certificates & activities", activitiesTitle: "Other activities", certificateAlt: "Certificate",
      contactKicker: "Get in touch", contactTitle: "Contact", contactIntro: "Happy to talk about further study, internships and project collaboration.",
      emailLabel: "Email", schoolEmailLabel: "School email", githubLabel: "GitHub", facebookLabel: "Facebook", openFacebook: "Open Facebook profile", locationLabel: "Location",
      copy: "Copy", copied: "Copied", copyAria: "Copy email",
      footerText: "Information Technology portfolio", backTop: "Back to top ↑", backTopAria: "Back to top",
      prevImage: "Previous image", nextImage: "Next image", close: "Close",
      toEnglish: "เปลี่ยนเป็นภาษาไทย", toLight: "Switch to light theme", toDark: "Switch to dark theme",
      pageTitle: "Portfolio",
      marqueeLabel: "Tools and technologies", filterLabel: "Filter projects", filterAll: "All",
      catSoftware: "Software & games", catHardware: "Hardware & IoT", catActivity: "Activities",
      projectsLead: "Pick a category, or tap a photo to view it larger", savePdf: "Save portfolio as PDF"
    }
  };

  let language = root.lang === "en" ? "en" : "th";
  const t = (key) => copy[language][key] ?? copy.th[key] ?? key;
  /** เลือกข้อความตามภาษา: ใช้ช่อง ...En เมื่อเป็นภาษาอังกฤษและมีข้อความ */
  const pick = (object, key) => {
    if (!object) return "";
    if (language === "en" && clean(object[`${key}En`])) return clean(object[`${key}En`]);
    return clean(object[key]);
  };

  const setText = (selector, value, hideEmpty = true) => $$(selector).forEach((element) => {
    const text = clean(value);
    element.textContent = text;
    if (hideEmpty) element.hidden = !text;
  });

  /* ---------- ไอคอน ---------- */
  const svg = (path) => `<svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
  const skillIcons = [
    '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-13-4 16"/>',
    '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
    '<circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M4.9 4.9l2.1 2.1m10 10 2.1 2.1M2 12h3m14 0h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    '<circle cx="6" cy="12" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="18" cy="18" r="2.2"/><path d="m8 11 8-4m-8 6 8 4"/>',
    '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>',
    '<rect x="3" y="3" width="18" height="7" rx="1.5"/><rect x="3" y="14" width="18" height="7" rx="1.5"/><path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6"/>',
    '<path d="M5 12.5a10 10 0 0 1 14 0M8 15.5a6 6 0 0 1 8 0"/><circle cx="12" cy="19" r="1.2"/><path d="M2 9a14 14 0 0 1 20 0"/>',
    '<path d="M2 12h5l2-5 4 10 2-5h7"/>',
    '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
    '<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6" rx="1"/><path d="M9 1v4m6-4v4M9 19v4m6-4v4M1 9h4m-4 6h4m14-6h4m-4 6h4"/>',
    '<path d="M14 14.8V4.5a2.5 2.5 0 0 0-5 0v10.3a4.5 4.5 0 1 0 5 0Z"/><path d="M11.5 9v7"/>',
    '<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8Z"/>'
  ];
  const icons = {
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    school: '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',
    github: '<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>',
    facebook: '<path d="M15 3h-2.5A4.5 4.5 0 0 0 8 7.5V10H5.5v4H8v7h4v-7h3l.5-4H12V7.8c0-.6.4-.8 1-.8h2V3Z"/>',
    location: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    external: '<path d="M7 17 17 7M8 7h9v9"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    check: '<path d="m5 12 5 5L20 7"/>',
    zoom: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4M11 8v6M8 11h6"/>',
    play: '<path d="M7 4v16l13-8L7 4Z"/>'
  };

  /* ---------- แกลเลอรีสำหรับดูภาพขยาย ---------- */
  let gallery = [];
  const addToGallery = (src, title, description) => {
    gallery.push({ src, title, description });
    return gallery.length - 1;
  };
  const isUsableLink = (value) => /^(https?:|mailto:)/i.test(clean(value));

  /* ---------- สร้างเนื้อหาจากข้อมูล ---------- */
  const education = data.education || {};
  const about = data.about || {};
  const contacts = data.contacts || {};
  const projects = (data.projects || []).filter((item) => clean(item?.title));
  const certificates = (data.certificates || []).filter((item) => clean(item?.title));
  const activities = (data.activities || []).filter((item) => clean(item?.title));
  const skillGroups = (data.skills || []).map((group) => ({ ...group, items: (group.items || []).filter((item) => clean(typeof item === "string" ? item : item?.title)) })).filter((group) => group.items.length);
  const allTags = [...new Set(skillGroups.flatMap((group) => group.items.flatMap((item) => (item.tags || []).map(clean))).filter(Boolean))];
  const categories = ["software", "hardware", "activity"].filter((key) => projects.some((project) => project.category === key));
  const categoryLabel = { software: "catSoftware", hardware: "catHardware", activity: "catActivity" };
  let activeFilter = "all";

  function renderHero() {
    const nameParts = clean(data.name).split(/\s+/);
    setText("[data-name]", data.name);
    setText("[data-name-first]", nameParts[0] || "");
    setText("[data-name-last]", nameParts.slice(1).join(" "));
    setText("[data-name-en]", data.nameEn);
    setText("[data-display-name]", language === "en" ? clean(data.nameEn) || clean(data.name) : clean(data.name));
    setText("[data-role]", pick(data, "role"));
    setText("[data-intro]", pick(data, "introduction"));
    setText("[data-nickname]", pick(data, "nickname"));
    $("[data-nickname-wrap]").hidden = !clean(data.nickname);
    setText("[data-school-short]", pick(education, "institution"));

    const portrait = $("[data-portrait]");
    if (clean(data.portrait)) {
      if (!portrait.getAttribute("src")) {
        portrait.src = data.portrait;
        portrait.addEventListener("error", () => $(".hero-visual").setAttribute("hidden", ""), { once: true });
      }
      portrait.alt = language === "en" ? `Portrait of ${clean(data.nameEn) || clean(data.name)}` : `รูปประจำตัวของ${clean(data.name)}`;
    } else {
      $(".hero-visual").hidden = true;
    }

    const stats = [
      [t("statGpa"), clean(education.gpa)],
      [t("statLevel"), pick(education, "level").replace(/^Vocational Certificate,\s*/i, "Voc. Cert. ")],
      [t("statProjects"), projects.length ? String(projects.length) : ""],
      [t("statCertificates"), certificates.length ? String(certificates.length) : ""]
    ].filter(([, value]) => value);
    $("[data-stats]").innerHTML = stats.map(([label, value]) => {
      const countable = /^\d+(\.\d+)?$/.test(value) ? ` data-count="${esc(value)}"` : "";
      return `<div class="stat"><dt>${esc(label)}</dt><dd${countable}>${esc(value)}</dd></div>`;
    }).join("");

    // ป้ายเทคโนโลยีที่ลอยอยู่รอบรูป
    const preferred = ["Flutter", "Python", "C#", "Arduino", "Node.js", "SQLite"];
    const orbitTags = preferred.filter((tag) => allTags.includes(tag)).slice(0, 4);
    $("[data-orbit]").innerHTML = orbitTags.map((tag, index) => `<span class="orbit-chip orbit-chip-${index + 1}">${esc(tag)}</span>`).join("");

    startTypewriter();
  }

  /* ---------- ข้อความพิมพ์อัตโนมัติในหน้าแรก ---------- */
  let typeTimer = 0;
  function startTypewriter() {
    clearTimeout(typeTimer);
    const target = $("[data-typed]");
    const lines = (language === "en" && Array.isArray(data.taglinesEn) && data.taglinesEn.length ? data.taglinesEn : data.taglines || []).map(clean).filter(Boolean);
    if (!lines.length) lines.push(pick(data, "role"));
    if (lines.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { target.textContent = lines[0]; return; }
    const split = (text) => (typeof Intl !== "undefined" && Intl.Segmenter ? [...new Intl.Segmenter(language, { granularity: "grapheme" }).segment(text)].map((part) => part.segment) : [...text]);
    let line = 0, chars = split(lines[0]), shown = chars.length, deleting = false;
    target.textContent = lines[0];
    const tick = () => {
      if (!deleting && shown === chars.length) { deleting = true; typeTimer = setTimeout(tick, 2600); return; }
      if (deleting && shown === 0) { deleting = false; line = (line + 1) % lines.length; chars = split(lines[line]); typeTimer = setTimeout(tick, 280); return; }
      shown += deleting ? -1 : 1;
      target.textContent = chars.slice(0, shown).join("");
      typeTimer = setTimeout(tick, deleting ? 28 : 62);
    };
    typeTimer = setTimeout(tick, 2600);
  }

  /* ---------- แถบเทคโนโลยีเลื่อนอัตโนมัติ ---------- */
  function renderMarquee() {
    const track = $("[data-marquee]");
    if (!allTags.length) { track.closest(".tech-marquee").hidden = true; return; }
    const items = allTags.map((tag) => `<li>${esc(tag)}</li>`).join("");
    // ทำซ้ำสองชุดเพื่อให้เลื่อนวนได้ต่อเนื่อง ชุดที่สองซ่อนจากโปรแกรมอ่านหน้าจอ
    track.innerHTML = `<ul>${items}</ul><ul aria-hidden="true">${items}</ul>`;
  }

  function renderAbout() {
    const intro = pick(about, "introduction");
    setText("[data-about-intro]", intro);
    $(".about-lead").hidden = !intro;
    const cards = [["interests", "interestTitle"], ["studyGoal", "studyGoalTitle"], ["futureGoal", "futureGoalTitle"]].filter(([key]) => clean(about[key]));
    $("[data-about-cards]").innerHTML = cards.map(([key, titleKey], index) => `
      <article class="about-card reveal">
        <span class="card-index">${pad(index + 1)}</span>
        <h3>${esc(t(titleKey))}</h3>
        <p>${esc(pick(about, key))}</p>
      </article>`).join("");
    const facts = [
      ["nicknameLabel", pick(data, "nickname")],
      [language === "en" ? "thaiNameLabel" : "englishNameLabel", language === "en" ? clean(data.name) : clean(data.nameEn)],
      ["birthLabel", pick(data, "birthDate")]
    ].filter(([, value]) => value);
    $("[data-facts]").innerHTML = facts.map(([labelKey, value]) => `<div class="fact"><dt>${esc(t(labelKey))}</dt><dd>${esc(value)}</dd></div>`).join("");
    $("[data-facts]").hidden = !facts.length;
    $("#about").hidden = !intro && !cards.length && !facts.length;
  }

  function renderEducation() {
    setText("[data-school]", pick(education, "institution"));
    setText("[data-field]", pick(education, "field"));
    setText("[data-level]", pick(education, "level"));
    setText("[data-year]", pick(education, "year"));
    setText("[data-gpa]", education.gpa);
    $("[data-level-wrap]").hidden = !clean(education.level);
    $("[data-year-wrap]").hidden = !clean(education.year);
    $("[data-gpa-wrap]").hidden = !clean(education.gpa);

    const gradeButton = $("[data-grade-button]");
    const gradeImage = $("[data-grade-image]");
    if (clean(education.gradeImage)) {
      if (!gradeImage.getAttribute("src")) {
        gradeImage.src = education.gradeImage;
        gradeImage.addEventListener("error", () => { gradeButton.hidden = true; }, { once: true });
      }
      gradeImage.alt = t("gradeAlt");
      gradeButton.dataset.galleryIndex = addToGallery(education.gradeImage, t("gradeTitle"), clean(education.gpa) ? `${t("gpaLabel")} ${clean(education.gpa)}` : "");
      gradeButton.setAttribute("aria-label", t("viewGrades"));
    } else {
      gradeButton.hidden = true;
    }
    $("[data-grade-wrap]").hidden = !clean(education.gpa) && !clean(education.gradeImage);
    $("#education").hidden = !["institution", "level", "field", "gpa", "year", "gradeImage"].some((key) => clean(education[key]));
  }

  function renderSkills() {
    let iconIndex = 0;
    $("[data-skills]").innerHTML = skillGroups.map((group, groupIndex) => {
      const items = group.items.map((item) => {
        const skill = typeof item === "string" ? { title: item } : item;
        const icon = skillIcons[iconIndex++ % skillIcons.length];
        const description = pick(skill, "description");
        const tags = (skill.tags || []).map(clean).filter(Boolean);
        return `
          <article class="skill-card reveal">
            <span class="skill-icon">${svg(icon)}</span>
            <div class="skill-copy">
              <h4>${esc(pick(skill, "title"))}</h4>
              ${description ? `<p>${esc(description)}</p>` : ""}
              ${tags.length ? `<ul class="tag-list" aria-label="${language === "en" ? "Tools" : "เครื่องมือ"}">${tags.map((tag) => `<li>${esc(tag)}</li>`).join("")}</ul>` : ""}
            </div>
          </article>`;
      }).join("");
      const category = pick(group, "category");
      return `
        <div class="skill-group">
          ${category ? `<h3 class="skill-group-title reveal"><span class="kicker-num">${String.fromCharCode(65 + groupIndex)}</span>${esc(category)}<span class="skill-group-count">${group.items.length} ${esc(t("skillsCount"))}</span></h3>` : ""}
          <div class="skills-grid">${items}</div>
        </div>`;
    }).join("");
    $("#skills").hidden = !skillGroups.length;
  }

  function renderProjects() {
    const filters = $("[data-filters]");
    if (categories.length > 1) {
      const count = (key) => (key === "all" ? projects.length : projects.filter((project) => project.category === key).length);
      filters.innerHTML = ["all", ...categories].map((key) => `
        <button class="filter-chip" type="button" data-filter="${key}" aria-pressed="${activeFilter === key}">
          <span>${esc(key === "all" ? t("filterAll") : t(categoryLabel[key]))}</span><span class="filter-count">${count(key)}</span>
        </button>`).join("");
    } else {
      filters.hidden = true;
    }
    $("[data-projects]").innerHTML = projects.map((project, index) => {
      const title = pick(project, "title");
      const description = pick(project, "description");
      const shortName = clean(title.split(/\s+[—–-]\s+/)[0]) || title;
      const media = clean(project.image)
        ? `<button class="project-media" type="button" data-gallery-index="${addToGallery(project.image, title, description)}" aria-label="${esc(`${t("enlarge")}: ${title}`)}">
             <img src="${esc(project.image)}" alt="${esc(title)}" loading="lazy">
             <span class="zoom-badge">${svg(icons.zoom)}</span>
           </button>`
        : `<div class="project-media project-cover" aria-hidden="true">
             <span class="cover-dots"><i></i><i></i><i></i></span>
             <span class="cover-code">&lt;/&gt;</span>
             <strong class="cover-title">${esc(shortName)}</strong>
             ${clean(project.tag) ? `<span class="cover-tag">${esc(project.tag)}</span>` : ""}
           </div>`;
      const links = [
        isUsableLink(project.link) ? `<a class="link-pill link-pill-primary" href="${esc(project.link)}" target="_blank" rel="noopener noreferrer">${svg(icons.external)}<span>${esc(t("openProject"))}</span></a>` : "",
        isUsableLink(project.repo) ? `<a class="link-pill" href="${esc(project.repo)}" target="_blank" rel="noopener noreferrer">${svg(icons.github)}<span>${esc(t("sourceCode"))}</span></a>` : ""
      ].join("");
      const featured = project.featured ? " is-featured" : "";
      return `
        <article class="project-card reveal spot${featured}" data-category="${esc(project.category || "")}"${activeFilter !== "all" && project.category !== activeFilter ? " hidden" : ""}>
          ${media}
          <div class="project-body">
            <div class="project-meta">
              <span class="project-number">${pad(index + 1)}</span>
              ${project.featured ? `<span class="badge">${esc(t("featured"))}</span>` : ""}
              ${clean(project.tag) ? `<span class="project-tag">${esc(project.tag)}</span>` : ""}
            </div>
            <h3>${esc(title)}</h3>
            ${description ? `<p>${esc(description)}</p>` : ""}
            ${links ? `<div class="project-links">${links}</div>` : ""}
          </div>
        </article>`;
    }).join("");
    $("#projects").hidden = !projects.length;
  }

  function renderHonors() {
    $("[data-certificates]").innerHTML = certificates.map((item, index) => {
      const title = pick(item, "title");
      const description = pick(item, "description");
      const media = clean(item.image)
        ? `<button class="certificate-media" type="button" data-gallery-index="${addToGallery(item.image, title, description)}" aria-label="${esc(`${t("enlarge")}: ${title}`)}">
             <img src="${esc(item.image)}" alt="${esc(`${t("certificateAlt")}: ${title}`)}" loading="lazy">
             <span class="zoom-badge">${svg(icons.zoom)}</span>
           </button>`
        : "";
      return `
        <article class="certificate-card reveal">
          ${media}
          <div class="certificate-body">
            <span class="card-index">${pad(index + 1)} / ${pad(certificates.length)}</span>
            <h3>${esc(title)}</h3>
            ${description ? `<p>${esc(description)}</p>` : ""}
          </div>
        </article>`;
    }).join("");
    $("[data-activities]").innerHTML = activities.map((item) => `
      <article class="activity-card reveal"><h4>${esc(pick(item, "title"))}</h4>${pick(item, "description") ? `<p>${esc(pick(item, "description"))}</p>` : ""}</article>`).join("");
    $("#activities").hidden = !activities.length;
    $("[data-certificates]").hidden = !certificates.length;
    $("#honors").hidden = !certificates.length && !activities.length;
  }

  function renderContacts() {
    const shortUrl = (url) => clean(url).replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
    const entries = [
      { key: "emailLabel", icon: icons.email, value: clean(contacts.email), href: clean(contacts.email) ? `mailto:${clean(contacts.email)}` : "", copyable: true },
      { key: "schoolEmailLabel", icon: icons.school, value: clean(contacts.schoolEmail), href: clean(contacts.schoolEmail) ? `mailto:${clean(contacts.schoolEmail)}` : "", copyable: true },
      { key: "githubLabel", icon: icons.github, value: shortUrl(contacts.github), href: clean(contacts.github) },
      { key: "facebookLabel", icon: icons.facebook, value: clean(contacts.facebook) ? t("openFacebook") : "", href: clean(contacts.facebook) },
      { key: "locationLabel", icon: icons.location, value: pick(contacts, "location"), href: "" }
    ].filter((entry) => entry.value);

    $("[data-contacts]").innerHTML = entries.map((entry) => {
      const external = entry.href && !entry.href.startsWith("mailto:");
      const linkAttrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
      const main = `
        <span class="contact-icon">${svg(entry.icon)}</span>
        <span class="contact-text"><span class="contact-label">${esc(t(entry.key))}</span><strong>${esc(entry.value)}</strong></span>`;
      const body = entry.href
        ? `<a class="contact-link" href="${esc(entry.href)}"${linkAttrs}>${main}<span class="contact-arrow">${svg(external ? icons.external : icons.arrow)}</span></a>`
        : `<div class="contact-link">${main}</div>`;
      const copyButton = entry.copyable
        ? `<button class="copy-button" type="button" data-copy="${esc(entry.value)}" aria-label="${esc(`${t("copyAria")} ${entry.value}`)}">${svg(icons.copy)}<span>${esc(t("copy"))}</span></button>`
        : "";
      return `<div class="contact-card reveal${entry.copyable ? " has-copy" : ""}">${body}${copyButton}</div>`;
    }).join("");
    $("#contact").hidden = !entries.length;
  }

  function renderStaticText() {
    root.lang = language;
    $$("[data-i18n]").forEach((element) => {
      const value = copy[language][element.dataset.i18n];
      if (value != null) element.textContent = value;
    });
    $$("[data-i18n-aria]").forEach((element) => element.setAttribute("aria-label", t(element.dataset.i18nAria)));
    const name = language === "en" ? clean(data.nameEn) || clean(data.name) : clean(data.name);
    document.title = `${name} | ${t("pageTitle")}`;
    setText("[data-year-now]", new Date().getFullYear() + (language === "th" ? 543 : 0));
    $$(".language-toggle").forEach((button) => {
      button.textContent = language === "th" ? "EN" : "TH";
      button.setAttribute("aria-label", t("toEnglish"));
      button.title = t("toEnglish");
      button.lang = language === "th" ? "en" : "th";
    });
  }

  let firstRender = true;
  function render() {
    gallery = [];
    renderStaticText();
    renderHero();
    renderAbout();
    renderEducation();
    renderSkills();
    renderProjects();
    renderHonors();
    renderContacts();
    renderMarquee();
    updateThemeButtons();
    $$(".skill-card, .certificate-card, .contact-card, .about-card, .education-panel").forEach((element) => element.classList.add("spot"));
    if (firstRender) {
      firstRender = false;
      setupReveal();
    } else {
      $$(".reveal").forEach((element) => element.classList.add("is-visible"));
    }
  }

  /* ---------- กรองผลงาน ---------- */
  document.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-filter]");
    if (!chip) return;
    activeFilter = chip.dataset.filter;
    $$("[data-filter]").forEach((button) => button.setAttribute("aria-pressed", String(button === chip)));
    $$(".project-card").forEach((card) => {
      const show = activeFilter === "all" || card.dataset.category === activeFilter;
      if (show && card.hidden) {
        card.hidden = false;
        card.classList.add("is-visible");
        card.animate?.([{ opacity: 0, transform: "translateY(12px) scale(.98)" }, { opacity: 1, transform: "none" }], { duration: 380, easing: "cubic-bezier(.2,.75,.25,1)" });
      } else if (!show) {
        card.hidden = true;
      }
    });
  });

  /* ---------- ภาษา ---------- */
  function setLanguage(next) {
    language = next === "en" ? "en" : "th";
    try { localStorage.setItem("portfolio-language", language); } catch (_) { /* เปลี่ยนภาษาได้แม้บันทึกไม่ได้ */ }
    // จำตำแหน่งส่วนที่กำลังอ่านอยู่ เพื่อไม่ให้หน้าเลื่อนไปที่อื่นหลังเปลี่ยนภาษา
    const anchor = $$("main section[id]").find((section) => !section.hidden && section.getBoundingClientRect().bottom > 120);
    const before = anchor ? anchor.getBoundingClientRect().top : 0;
    render();
    $$("[data-count]").forEach((element) => { element.textContent = element.dataset.count; });
    if (anchor) {
      const shift = anchor.getBoundingClientRect().top - before;
      if (Math.abs(shift) > 1) window.scrollTo({ top: window.scrollY + shift, behavior: "instant" });
    }
  }
  $$(".language-toggle").forEach((button) => button.addEventListener("click", () => setLanguage(language === "th" ? "en" : "th")));

  /* ---------- ธีม ---------- */
  function updateThemeButtons() {
    const dark = root.dataset.theme !== "light";
    const meta = $("meta[name='theme-color']");
    if (meta) meta.content = dark ? "#121016" : "#f7f5fa";
    $$(".theme-toggle").forEach((button) => {
      const label = dark ? t("toLight") : t("toDark");
      button.setAttribute("aria-label", label);
      button.title = label;
    });
  }
  $$(".theme-toggle").forEach((button) => button.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("portfolio-theme", root.dataset.theme); } catch (_) { /* ธีมยังเปลี่ยนได้ในหน้านี้ */ }
    updateThemeButtons();
  }));

  /* ---------- ปุ่มคัดลอกอีเมล ---------- */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (_) {
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.cssText = "position:fixed;opacity:0;pointer-events:none";
      document.body.appendChild(field);
      field.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch (_) { ok = false; }
      field.remove();
      return ok;
    }
  }
  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;
    const ok = await copyText(button.dataset.copy);
    if (!ok) return;
    const label = button.querySelector("span");
    button.classList.add("is-copied");
    button.querySelector("svg").innerHTML = icons.check;
    label.textContent = t("copied");
    clearTimeout(button._timer);
    button._timer = setTimeout(() => {
      button.classList.remove("is-copied");
      button.querySelector("svg").innerHTML = icons.copy;
      label.textContent = t("copy");
    }, 1800);
  });

  /* ---------- หน้าต่างดูภาพขยาย ---------- */
  const lightbox = $(".lightbox");
  const lightboxImage = $(".lightbox-image", lightbox);
  let currentIndex = 0;
  let lastTrigger = null;
  function showImage(index) {
    if (!gallery.length) return;
    currentIndex = (index + gallery.length) % gallery.length;
    const item = gallery[currentIndex];
    lightboxImage.src = item.src;
    lightboxImage.alt = item.title;
    $(".lightbox-title", lightbox).textContent = item.title;
    $(".lightbox-desc", lightbox).textContent = item.description || "";
    $(".lightbox-desc", lightbox).hidden = !item.description;
    $(".lightbox-count", lightbox).textContent = `${pad(currentIndex + 1)} / ${pad(gallery.length)}`;
    const single = gallery.length < 2;
    $$("[data-lightbox='prev'], [data-lightbox='next']", lightbox).forEach((button) => { button.hidden = single; });
  }
  let savedScroll = 0;
  function openLightbox(index, trigger) {
    lastTrigger = trigger || null;
    savedScroll = window.scrollY;
    showImage(index);
    if (typeof lightbox.showModal === "function") lightbox.showModal();
    else lightbox.setAttribute("open", "");
    root.classList.add("has-lightbox");
  }
  function closeLightbox() {
    if (lightbox.open && typeof lightbox.close === "function") lightbox.close();
    else lightbox.removeAttribute("open");
  }
  lightbox.addEventListener("close", () => {
    root.classList.remove("has-lightbox");
    // กันหน้าเว็บเด้งกลับขึ้นด้านบนหลังปิดภาพ (เกิดได้ในเบราว์เซอร์บางตัว)
    if (Math.abs(window.scrollY - savedScroll) > 2) window.scrollTo({ top: savedScroll, behavior: "instant" });
    lastTrigger?.focus({ preventScroll: true });
  });
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-gallery-index]");
    if (trigger) {
      openLightbox(Number(trigger.dataset.galleryIndex), trigger);
      return;
    }
    const action = event.target.closest("[data-lightbox]")?.dataset.lightbox;
    if (action === "prev") showImage(currentIndex - 1);
    else if (action === "next") showImage(currentIndex + 1);
    else if (action === "close") closeLightbox();
    else if (lightbox.open && (event.target === lightbox || event.target.classList.contains("lightbox-stage"))) closeLightbox();
  });
  lightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showImage(currentIndex - 1);
    if (event.key === "ArrowRight") showImage(currentIndex + 1);
  });
  let touchStartX = null;
  lightbox.addEventListener("touchstart", (event) => { touchStartX = event.touches[0].clientX; }, { passive: true });
  lightbox.addEventListener("touchend", (event) => {
    if (touchStartX == null) return;
    const deltaX = event.changedTouches[0].clientX - touchStartX;
    touchStartX = null;
    if (Math.abs(deltaX) > 50) showImage(currentIndex + (deltaX < 0 ? 1 : -1));
  });

  /* ---------- แอนิเมชันเมื่อเลื่อนถึง ---------- */
  function setupReveal() {
    root.classList.add("js-reveal");
    const items = $$(".reveal");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      items.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    [".about-card", ".skill-card", ".project-card", ".certificate-card", ".contact-card"].forEach((selector) => {
      $$(selector).forEach((element, index) => element.style.setProperty("--reveal-delay", `${(index % 3) * 70}ms`));
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.06, rootMargin: "0px 0px -30px 0px" });
    items.forEach((element) => observer.observe(element));
  }

  render();

  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- ตัวเลขนับขึ้นเมื่อเลื่อนถึง ---------- */
  function countUp(element) {
    const target = element.dataset.count;
    const decimals = (target.split(".")[1] || "").length;
    const end = parseFloat(target);
    const duration = 1400;
    const startTime = performance.now();
    const frame = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 4);
      element.textContent = (end * eased).toFixed(decimals);
      if (progress < 1) requestAnimationFrame(frame);
      else element.textContent = target;
    };
    requestAnimationFrame(frame);
  }
  if (clean(education.gpa)) $("[data-gpa]").dataset.count = clean(education.gpa);
  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        counterObserver.unobserve(entry.target);
        if (/^\d+(\.\d+)?$/.test(entry.target.dataset.count || "")) countUp(entry.target);
      });
    }, { threshold: 0.6 });
    $$("[data-count]").forEach((element) => {
      const decimals = (element.dataset.count.split(".")[1] || "").length;
      element.textContent = (0).toFixed(decimals);
      counterObserver.observe(element);
    });
  }

  /* ---------- แสงตามเมาส์บนการ์ด และรูปเอียงตามเมาส์ ---------- */
  if (finePointer.matches && !reducedMotion.matches) {
    document.addEventListener("pointermove", (event) => {
      const card = event.target.closest?.(".spot");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    }, { passive: true });

    const tilt = $("[data-tilt]");
    const visual = $(".hero-visual");
    if (tilt && visual) {
      let raf = 0;
      visual.addEventListener("pointermove", (event) => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          const rect = visual.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          tilt.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`;
          tilt.style.setProperty("--shine-x", `${(x + 0.5) * 100}%`);
          tilt.style.setProperty("--shine-y", `${(y + 0.5) * 100}%`);
        });
      });
      visual.addEventListener("pointerleave", () => {
        cancelAnimationFrame(raf);
        tilt.style.transform = "";
      });
    }
  }

  /* ---------- บันทึกเป็น PDF ---------- */
  window.addEventListener("beforeprint", () => {
    $$("img[loading='lazy']").forEach((image) => { image.loading = "eager"; });
    $$(".reveal").forEach((element) => element.classList.add("is-visible"));
    $$(".project-card").forEach((card) => { card.hidden = false; });
    $$("[data-count]").forEach((element) => { element.textContent = element.dataset.count; });
  });
  window.addEventListener("afterprint", () => {
    $$(".project-card").forEach((card) => { card.hidden = activeFilter !== "all" && card.dataset.category !== activeFilter; });
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest("[data-print]")) return;
    // ให้รูปที่ยังไม่โหลดโหลดให้ครบก่อนเปิดหน้าพิมพ์
    $$("img[loading='lazy']").forEach((image) => { image.loading = "eager"; });
    const pending = $$("main img").filter((image) => image.getAttribute("src") && !image.complete);
    Promise.race([
      Promise.all(pending.map((image) => new Promise((resolve) => {
        image.addEventListener("load", resolve, { once: true });
        image.addEventListener("error", resolve, { once: true });
      }))),
      new Promise((resolve) => setTimeout(resolve, 2500))
    ]).then(() => window.print());
  });

  /* ---------- เมนูที่กำลังดูอยู่ ---------- */
  const navLinks = $$(".desktop-nav a, .mobile-dock a");
  const setActive = (id) => navLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").filter((section) => !section.hidden).forEach((section) => sectionObserver.observe(section));
  }

  /* ---------- แถบความคืบหน้า ส่วนหัว และปุ่มกลับด้านบน ---------- */
  const progress = $(".scroll-progress span");
  const backToTop = $(".back-to-top");
  const header = $(".site-header");
  let lastY = window.scrollY;
  let ticking = false;
  const onScroll = () => {
    const y = window.scrollY;
    const range = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${range > 0 ? Math.min(1, Math.max(0, y / range)) : 0})`;
    backToTop.classList.toggle("is-visible", y > 600);
    if (y < 80 || header.contains(document.activeElement)) header.classList.remove("is-hidden");
    else if (y > lastY + 8) header.classList.add("is-hidden");
    else if (y < lastY - 6) header.classList.remove("is-hidden");
    lastY = y;
    ticking = false;
  };
  header.addEventListener("focusin", () => header.classList.remove("is-hidden"));
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onScroll);
  }, { passive: true });
  onScroll();
})();
