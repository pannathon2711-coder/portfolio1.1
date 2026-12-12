/**
 * Dark Cyber Red/Pink Portfolio Controller
 * Pannathon Phetthong (Mr. Pannathon Phetthong)
 * Student ID: 68105308 | GPA: 3.50 | ICT, Sripatum University
 */

// ==========================================
// 1. MULTI-LANGUAGE DICTIONARY (TH | EN)
// ==========================================

const i18n = {
  th: {
    page_title: "นายปัณณธร เพชรทอง (Mr. Pannathon Phetthong) | Portfolio - ICT มหาวิทยาลัยศรีปทุม",
    nav: {
      spu_badge: "ICT ศรีปทุม (ปี 2)",
      home: "หน้าแรก",
      about: "เกี่ยวกับ & การศึกษา",
      skills: "ทักษะ & ความเชี่ยวชาญ",
      contact: "ติดต่อฉัน"
    },
    hero: {
      change_photo: "เปลี่ยนรูปโปรไฟล์",
      badge: "นักศึกษาชั้นปีที่ 2 ภาคเรียนที่ 1 • สาขา ICT มหาวิทยาลัยศรีปทุม",
      name: "นายปัณณธร เพชรทอง",
      name_sub: "Mr. Pannathon Phetthong",
      title: "นักพัฒนาเว็บ Full-Stack และนักออกแบบ UI/UX • สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)",
      bio: "นักศึกษาชั้นปีที่ 2 ภาคเรียนที่ 1 คณะเทคโนโลยีสารสนเทศ สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) มหาวิทยาลัยศรีปทุม รหัสนักศึกษา 68105308 มีความตั้งใจในการพัฒนาเว็บแอปพลิเคชัน การออกแบบส่วนติดต่อผู้ใช้ (UI/UX) ที่ทันสมัยใช้งานง่าย และระบบฐานข้อมูล เพื่อต่อยอดสู่การเป็นนักพัฒนาซอฟต์แวร์มืออาชีพ",
      stat_id_label: "รหัสนักศึกษา",
      stat_id_sub: "มหาวิทยาลัยศรีปทุม",
      stat_gpa_label: "เกรดเฉลี่ยสะสม (GPA)",
      stat_gpa_sub: "ผลการเรียนดีเยี่ยม",
      stat_year_label: "ระดับชั้นปี",
      stat_year_val: "2 / 1",
      stat_year_sub: "ชั้นปีที่ 2 เทอม 1",
      btn_view_skills: "ดูทักษะ & ความเชี่ยวชาญ",
      btn_contact: "ติดต่อฉัน",
      card_major: "สาขา ICT"
    },
    about: {
      title: "เกี่ยวกับ & การศึกษา",
      subtitle: "ข้อมูลส่วนตัวและประวัติการศึกษาตั้งแต่ระดับประถมศึกษาจนถึงระดับปริญญาตรี",
      who_title: "ข้อมูลส่วนตัวโดยสังเขป",
      who_desc1: "ผมชื่อ นายปัณณธร เพชรทอง (Mr. Pannathon Phetthong) ปัจจุบันกำลังศึกษาระดับปริญญาตรี ชั้นปีที่ 2 ภาคเรียนที่ 1 คณะเทคโนโลยีสารสนเทศ สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) มหาวิทยาลัยศรีปทุม รหัสนักศึกษา 68105308 ด้วยเกรดเฉลี่ยสะสม (GPA) 3.50",
      who_desc2: "มีความสนใจเป็นพิเศษด้านการพัฒนาเว็บไซต์สมัยใหม่ทั้งฝั่งหน้าบ้าน (Frontend) และหลังบ้าน (Backend) การออกแบบ UI/UX ให้ใช้งานง่าย อ่านสบายตา ตลอดจนการจัดการฐานข้อมูลและเทคโนโลยีคลาวด์",
      info_fullname_label: "ชื่อ-นามสกุล",
      info_fullname_val: "นายปัณณธร เพชรทอง",
      info_id_label: "รหัสนักศึกษา",
      info_gpa_label: "เกรดเฉลี่ยสะสม (GPA)",
      info_location_label: "ที่ตั้ง",
      info_location_val: "กรุงเทพมหานคร, ประเทศไทย"
    },
    education: {
      uni_badge: "กำลังศึกษาอยู่ • ชั้นปีที่ 2 ภาคเรียนที่ 1",
      university: "มหาวิทยาลัยศรีปทุม (Sripatum University)",
      major: "คณะเทคโนโลยีสารสนเทศ • สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT)",
      degree: "หลักสูตรวิทยาศาสตรบัณฑิต (วท.บ.) ระดับปริญญาตรี • รหัสนักศึกษา 68105308",
      gpa_label: "เกรดเฉลี่ยสะสม (GPA)",
      gpax_badge: "ชั้นปีที่ 2 เทอม 1 • SPU",
      timeline_title: "ประวัติการศึกษาทุกระดับชั้น",
      level4_tag: "ระดับปริญญาตรี (ปี 2 เทอม 1)",
      level4_school: "มหาวิทยาลัยศรีปทุม (Sripatum University)",
      level4_desc: "สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) • รหัสนักศึกษา 68105308 • GPA 3.50",
      level3_tag: "ระดับมัธยมศึกษาตอนปลาย (ม.4 - ม.6)",
      level3_school: "โรงเรียนสุรศักดิ์มนตรี",
      level3_desc: "สำเร็จการศึกษาระดับชั้นมัธยมศึกษาปีที่ 4 - 6 (Surasakmontree School)",
      level2_tag: "ระดับมัธยมศึกษาตอนต้น (ม.1 - ม.3)",
      level2_school: "โรงเรียนเทศบาล ๑ (แตงอ่อนเผดิมวิทยา)",
      level2_desc: "สำเร็จการศึกษาระดับชั้นมัธยมศึกษาปีที่ 1 - 3 (เทศบาลนครสุราษฎร์ธานี)",
      level1_tag: "ระดับประถมศึกษา (ป.1 - ป.6)",
      level1_school: "โรงเรียนเทศบาลเมืองท่าข้าม ๓",
      level1_desc: "สำเร็จการศึกษาระดับชั้นประถมศึกษาปีที่ 1 - 6 (เทศบาลเมืองท่าข้าม จ.สุราษฎร์ธานี)"
    },
    skills: {
      title: "ทักษะ & ความเชี่ยวชาญ",
      subtitle: "ความสามารถด้านภาษาการเขียนโปรแกรม เฟรมเวิร์ก การออกแบบ และเครื่องมือพัฒนาซอฟต์แวร์",
      cat_languages: "ภาษาการเขียนโปรแกรม",
      cat_languages_desc: "พื้นฐานการเขียนโค้ดเชิงโครงสร้าง เชิงวัตถุ และการจัดการข้อมูล",
      cat_frontend: "การพัฒนาฝั่งหน้าบ้าน & UI/UX",
      cat_frontend_desc: "ออกแบบและพัฒนาหน้าเว็บไซต์ให้สวยงาม รองรับทุกขนาดหน้าจอ",
      cat_backend: "การพัฒนาฝั่งหลังบ้าน & ฐานข้อมูล",
      cat_backend_desc: "สร้าง API ระบบยืนยันตัวตน และการออกแบบโครงสร้างฐานข้อมูล",
      cat_tools: "เครื่องมือ คลาวด์ & การทำงานร่วมกัน",
      cat_tools_desc: "จัดการโค้ด การทดสอบระบบ และการนำเว็บไซต์ขึ้นใช้งานจริง"
    },
    contact: {
      title: "ติดต่อฉัน",
      subtitle: "ช่องทางการติดต่อสอบถาม แลกเปลี่ยนความรู้ หรือร่วมพัฒนาโครงงานด้านไอที",
      phone_label: "เบอร์โทรศัพท์",
      click_copy: "คลิกเพื่อคัดลอกเบอร์โทร",
      email_label: "อีเมล",
      click_copy_email: "คลิกเพื่อคัดลอกอีเมล",
      uni_label: "สถาบันการศึกษา",
      uni_val: "มหาวิทยาลัยศรีปทุม (สาขา ICT)",
      web_label: "เว็บไซต์ / GitHub",
      form_title: "ส่งข้อความถึงผม",
      form_subtitle: "กรอกข้อมูลด้านล่างเพื่อส่งข้อความหรือติดต่อพูดคุยได้โดยตรง",
      label_name: "ชื่อผู้ติดต่อ *",
      placeholder_name: "ระบุชื่อของคุณ",
      label_email: "อีเมลสำหรับตอบกลับ *",
      placeholder_email: "example@email.com",
      label_message: "ข้อความ *",
      placeholder_message: "พิมพ์ข้อความที่ต้องการติดต่อ...",
      btn_send: "ส่งข้อความ",
      btn_call_now: "โทร 080-085-5329"
    },
    footer: {
      copy: "© 2026 นายปัณณธร เพชรทอง (Mr. Pannathon Phetthong) • รหัสนักศึกษา 68105308",
      designed_by: "สาขาเทคโนโลยีสารสนเทศและการสื่อสาร (ICT) มหาวิทยาลัยศรีปทุม",
      back_top: "กลับขึ้นด้านบน"
    },
    toasts: {
      photo_updated: "อัปเดตรูปโปรไฟล์เรียบร้อยแล้ว!",
      copied_phone: "คัดลอกเบอร์โทรศัพท์ 080-085-5329 แล้ว!",
      copied_email: "คัดลอกอีเมล pannathon.phetthong@spu.ac.th แล้ว!",
      copied_default: "คัดลอกข้อมูลเรียบร้อยแล้ว!",
      message_sent: "ส่งข้อความเรียบร้อยแล้ว ขอบคุณที่ติดต่อครับ!"
    }
  },
  en: {
    page_title: "Mr. Pannathon Phetthong | Portfolio - ICT, Sripatum University",
    nav: {
      spu_badge: "ICT @ SPU (Year 2)",
      home: "Home",
      about: "About & Education",
      skills: "Skills & Expertise",
      contact: "Contact Me"
    },
    hero: {
      change_photo: "Change Avatar",
      badge: "Year 2, Semester 1 Student • ICT, Sripatum University",
      name: "Mr. Pannathon Phetthong",
      name_sub: "นายปัณณธร เพชรทอง",
      title: "Full-Stack Web Developer & UI/UX Designer • Information and Communication Technology (ICT)",
      bio: "Second-year, first-semester Information and Communication Technology (ICT) student at Sripatum University (Student ID: 68105308). Passionate about building modern web applications, clean and user-friendly UI/UX designs, and reliable database systems toward becoming a professional software developer.",
      stat_id_label: "Student ID",
      stat_id_sub: "Sripatum University",
      stat_gpa_label: "Cumulative GPA",
      stat_gpa_sub: "Strong Academic Standing",
      stat_year_label: "Academic Year",
      stat_year_val: "Y2 / S1",
      stat_year_sub: "Year 2, Semester 1",
      btn_view_skills: "View Skills & Expertise",
      btn_contact: "Contact Me",
      card_major: "B.Sc. in ICT"
    },
    about: {
      title: "About & Education",
      subtitle: "Personal background and complete educational history from primary school to university",
      who_title: "Personal Profile",
      who_desc1: "My name is Mr. Pannathon Phetthong, currently pursuing a Bachelor of Science degree (Year 2, Semester 1) in Information and Communication Technology (ICT) at the Faculty of Information Technology, Sripatum University (Student ID: 68105308) with a GPA of 3.50.",
      who_desc2: "I have a strong passion for modern full-stack web development, clean and readable UI/UX design, relational database architecture, and cloud deployment technologies.",
      info_fullname_label: "Full Name",
      info_fullname_val: "Mr. Pannathon Phetthong",
      info_id_label: "Student ID",
      info_gpa_label: "Cumulative GPA",
      info_location_label: "Location",
      info_location_val: "Bangkok, Thailand"
    },
    education: {
      uni_badge: "Currently Studying • Year 2, Semester 1",
      university: "Sripatum University (SPU)",
      major: "Faculty of Information Technology • Information and Communication Technology (ICT)",
      degree: "Bachelor of Science (B.Sc.) Undergraduate Program • Student ID: 68105308",
      gpa_label: "Cumulative GPA",
      gpax_badge: "Year 2, Semester 1 • SPU",
      timeline_title: "Education History Timeline",
      level4_tag: "Bachelor's Degree (Year 2, Sem 1)",
      level4_school: "Sripatum University (SPU)",
      level4_desc: "Information and Communication Technology (ICT) • Student ID: 68105308 • GPA 3.50",
      level3_tag: "Upper Secondary (Grades 10 - 12)",
      level3_school: "Surasakmontree School",
      level3_desc: "Completed Upper Secondary Education (M.4 - M.6) at Surasakmontree School",
      level2_tag: "Lower Secondary (Grades 7 - 9)",
      level2_school: "Tessaban 1 (Tang-on Phaderm Wittaya) School",
      level2_desc: "Completed Lower Secondary Education (M.1 - M.3) in Surat Thani",
      level1_tag: "Primary Education (Grades 1 - 6)",
      level1_school: "Tessaban Muang Thakham 3 School",
      level1_desc: "Completed Primary Education (P.1 - P.6) in Phunphin, Surat Thani"
    },
    skills: {
      title: "Skills & Expertise",
      subtitle: "Core programming languages, web frameworks, UI/UX design, and development tools",
      cat_languages: "Programming Languages",
      cat_languages_desc: "Structured programming, OOP fundamentals, and database querying",
      cat_frontend: "Frontend & UI/UX Design",
      cat_frontend_desc: "Building clean, modern, and fully responsive web interfaces",
      cat_backend: "Backend & Databases",
      cat_backend_desc: "RESTful API development, authentication, and database modeling",
      cat_tools: "Tools, Cloud & Collaboration",
      cat_tools_desc: "Version control, API testing, and modern web deployment workflows"
    },
    contact: {
      title: "Contact Me",
      subtitle: "Feel free to reach out for collaboration, technical discussions, or inquiries",
      phone_label: "Phone Number",
      click_copy: "Click to copy phone number",
      email_label: "Email Address",
      click_copy_email: "Click to copy email address",
      uni_label: "University",
      uni_val: "Sripatum University (ICT)",
      web_label: "Website / GitHub",
      form_title: "Send Me a Message",
      form_subtitle: "Fill out the form below to get in touch directly",
      label_name: "Your Name *",
      placeholder_name: "Enter your full name",
      label_email: "Reply Email *",
      placeholder_email: "example@email.com",
      label_message: "Message *",
      placeholder_message: "Write your message here...",
      btn_send: "Send Message",
      btn_call_now: "Call 080-085-5329"
    },
    footer: {
      copy: "© 2026 Mr. Pannathon Phetthong • Student ID: 68105308",
      designed_by: "Information and Communication Technology (ICT), Sripatum University",
      back_top: "Back to Top"
    },
    toasts: {
      photo_updated: "Profile avatar updated successfully!",
      copied_phone: "Phone number 080-085-5329 copied!",
      copied_email: "Email pannathon.phetthong@spu.ac.th copied!",
      copied_default: "Copied to clipboard!",
      message_sent: "Your message has been sent. Thank you for reaching out!"
    }
  }
};

// ==========================================
// 2. STATE MANAGEMENT
// ==========================================

const DEFAULT_AVATAR = "assets/profile.jpg";

const State = {
  lang: localStorage.getItem("portfolio_lang") || "th",
  theme: localStorage.getItem("portfolio_cyber_theme") || "dark",
  avatar: localStorage.getItem("portfolio_user_avatar_v2") || DEFAULT_AVATAR
};

function saveState() {
  localStorage.setItem("portfolio_lang", State.lang);
  localStorage.setItem("portfolio_cyber_theme", State.theme);
  localStorage.setItem("portfolio_user_avatar_v2", State.avatar);
}

// ==========================================
// 3. TOAST NOTIFICATIONS
// ==========================================

function showToast(message) {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const toast = document.createElement("div");
  toast.className =
    "px-4 py-3 rounded-2xl cyber-card border border-rose-500/50 text-sm font-medium theme-text-main flex items-center gap-2.5 shadow-lg transition-all duration-300";
  toast.innerHTML = `<span class="text-rose-400">●</span><span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-2");
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// ==========================================
// 4. LANGUAGE SWITCHER (TH | EN)
// ==========================================

function getNestedValue(obj, path) {
  return path.split(".").reduce((acc, part) => (acc ? acc[part] : undefined), obj);
}

function updateLanguageUI() {
  const dict = i18n[State.lang] || i18n.th;
  document.documentElement.lang = State.lang;
  document.title = dict.page_title;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = getNestedValue(dict, key);
    if (typeof val === "string") {
      el.textContent = val;
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    const val = getNestedValue(dict, key);
    if (typeof val === "string") {
      el.setAttribute("placeholder", val);
    }
  });

  const btnTh = document.getElementById("btn-lang-th");
  const btnEn = document.getElementById("btn-lang-en");

  if (btnTh && btnEn) {
    if (State.lang === "th") {
      btnTh.className =
        "px-2.5 py-1 text-xs sm:text-sm font-mono font-semibold rounded-lg bg-rose-600 text-white transition-all";
      btnEn.className =
        "px-2.5 py-1 text-xs sm:text-sm font-mono font-semibold rounded-lg theme-text-sec hover:text-rose-400 transition-all";
    } else {
      btnEn.className =
        "px-2.5 py-1 text-xs sm:text-sm font-mono font-semibold rounded-lg bg-rose-600 text-white transition-all";
      btnTh.className =
        "px-2.5 py-1 text-xs sm:text-sm font-mono font-semibold rounded-lg theme-text-sec hover:text-rose-400 transition-all";
    }
  }
}

// ==========================================
// 5. THEME SWITCHER (DARK CYBER / LIGHT)
// ==========================================

function updateThemeUI() {
  const isLight = State.theme === "light";
  document.body.classList.toggle("light-mode", isLight);

  const icon = document.getElementById("theme-icon");
  const label = document.getElementById("theme-label");
  if (icon && label) {
    icon.textContent = isLight ? "☀️" : "🌙";
    label.textContent = isLight ? "LIGHT" : "DARK";
  }
}

// ==========================================
// 6. PROFILE AVATAR MANAGER
// ==========================================

function updateAvatarUI() {
  document.querySelectorAll(".user-avatar-img").forEach((img) => {
    img.src = State.avatar || DEFAULT_AVATAR;
    img.onerror = () => {
      img.src = DEFAULT_AVATAR;
    };
  });
}

function initAvatarUploader() {
  const input = document.getElementById("profile-avatar-input");
  if (!input) return;

  input.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      State.avatar = event.target.result;
      saveState();
      updateAvatarUI();
      showToast(i18n[State.lang].toasts.photo_updated);
    };
    reader.readAsDataURL(file);
    input.value = "";
  });
}

// ==========================================
// 7. NAVIGATION SCROLL SPY & MOBILE DRAWER
// ==========================================

function initNavigation() {
  const sections = Array.from(document.querySelectorAll("section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".sidebar-nav-link"));

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active-nav", isMatch);
    });
  };

  const handleScroll = () => {
    const scrollPos = window.scrollY + 140;
    let activeId = sections[0]?.id || "section-home";

    for (const section of sections) {
      if (scrollPos >= section.offsetTop) {
        activeId = section.id;
      }
    }

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      activeId = sections[sections.length - 1]?.id || activeId;
    }

    setActiveLink(activeId);
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile Drawer Controls
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const closeBtn = document.getElementById("mobile-menu-close");
  const sidebar = document.getElementById("main-sidebar");
  const backdrop = document.getElementById("mobile-sidebar-backdrop");

  const openDrawer = () => {
    if (!sidebar || !backdrop) return;
    sidebar.classList.remove("-translate-x-full");
    backdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    if (!sidebar || !backdrop) return;
    sidebar.classList.add("-translate-x-full");
    backdrop.classList.add("hidden");
    document.body.style.overflow = "";
  };

  toggleBtn?.addEventListener("click", () => {
    if (sidebar?.classList.contains("-translate-x-full")) {
      openDrawer();
    } else {
      closeDrawer();
    }
  });

  closeBtn?.addEventListener("click", closeDrawer);
  backdrop?.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      const targetId = link.getAttribute("href")?.replace("#", "");
      if (targetId) setActiveLink(targetId);
      if (window.innerWidth < 1024) {
        closeDrawer();
      }
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024) {
      backdrop?.classList.add("hidden");
      document.body.style.overflow = "";
    }
  });
}

// ==========================================
// 8. CLIPBOARD & CONTACT FORM
// ==========================================

function copyTextToClipboard(text, type = "default") {
  const toasts = i18n[State.lang].toasts;
  const msg =
    type === "phone"
      ? toasts.copied_phone
      : type === "email"
      ? toasts.copied_email
      : toasts.copied_default;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast(msg))
      .catch(() => showToast(msg));
  } else {
    showToast(msg);
  }
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.reset();
    showToast(i18n[State.lang].toasts.message_sent);
  });
}

// ==========================================
// 9. INITIALIZATION
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btn-lang-th")?.addEventListener("click", () => {
    State.lang = "th";
    saveState();
    updateLanguageUI();
  });

  document.getElementById("btn-lang-en")?.addEventListener("click", () => {
    State.lang = "en";
    saveState();
    updateLanguageUI();
  });

  document.getElementById("btn-theme-toggle")?.addEventListener("click", () => {
    State.theme = State.theme === "dark" ? "light" : "dark";
    saveState();
    updateThemeUI();
  });

  updateThemeUI();
  updateAvatarUI();
  updateLanguageUI();
  initAvatarUploader();
  initNavigation();
  initContactForm();
});
