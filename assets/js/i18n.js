/**
 * Bilingual (ID / EN) Localization Engine
 * Lionel Jevon's Portfolio
 * Strictly supports Indonesian (id) and English (en)
 */

const I18N_DICTIONARY = {
  id: {
    // Navigation
    "nav.home": "Beranda",
    "nav.projects": "Proyek",
    "nav.experience": "Pengalaman",
    "nav.credentials": "Prestasi & Sertifikat",
    "nav.contact": "Kontak",
    "nav.talk": "Hubungi Saya",
    "nav.download_cv": "Unduh CV",

    // Hero Section
    "hero.badge": "Terbuka untuk Magang & Kolaborasi",
    "hero.greeting": "Halo, saya Lionel Jevon",
    "hero.iam": "Saya seorang",
    "hero.subgreeting": "Software Developer & Concept Innovator",
    "hero.description": "Saya fokus mengembangkan aplikasi mobile (Flutter & Android native), didukung sistem web dan backend yang rapi dan siap dipakai.",
    "hero.cta_projects": "Lihat Proyek",
    "hero.cta_cv": "Unduh CV",
    "hero.cta_contact": "Hubungi Saya",
    "hero.stat_gpa": "IPK",
    "hero.stat_projects": "Proyek",
    "hero.stat_awards": "Prestasi & Lomba",
    "hero.stat_certs": "Sertifikat",

    // Featured Projects
    "featured.tag": "Proyek Pilihan",
    "featured.title": "Beberapa Karya Pilihan",
    "featured.subtitle": "Dari aplikasi mobile native dan Flutter berbasis AI, sampai kompetisi internasional, magang industri, dan IoT.",
    "featured.view_all": "Lihat Semua 21 Proyek",
    "featured.card_details": "Lihat Detail",
    "featured.github": "Kode Sumber",
    "featured.live_demo": "Buka Demo",
    "featured.live_site": "Buka Situs",
    "featured.banner_title": "Semua 21 Proyek",
    "featured.banner_desc": "Mulai dari aplikasi kasir, reservasi salon, game mobile Godot, tool CLI, sampai visualisasi struktur data.",
    "featured.banner_btn": "Buka Katalog Proyek",
    "featured.bn_badge": "Finalis Gayatama 5 Internasional",
    "featured.bn_desc": "Platform KKN yang mencocokkan kebutuhan desa dengan keahlian mahasiswa, memakai algoritma Haversine dan AI.",
    "featured.gd_desc": "Sistem pergudangan dengan chatbot AI untuk cek stok, kasir (POS), dan pencatatan mutasi barang secara real-time.",
    "featured.pd_desc": "Dispenser air minum pintar dengan mikrokontroler ESP32, sensor kejernihan TDS, dan aplikasi Flutter.",
    "featured.tl_badge": "Android Native • AI",
    "featured.tl_desc": "Aplikasi Android offline-first untuk mendiagnosis penyebab HP lemot dengan Fuzzy Sugeno, Certainty Factor, dan panel Trace.",
    "featured.pl_badge": "Flutter • Gemini AI",
    "featured.pl_desc": "Asisten pilah sampah berbasis Flutter dan Gemini AI untuk mengenali kategori, langkah buang, dan perkiraan nilai jual sampah.",
    "featured.mk_badge": "Offline-First Android",
    "featured.mk_desc": "Aplikasi resep Indonesia offline untuk Android: masukkan bahan di kulkas, langsung dapat rekomendasi resep yang cocok.",

    // Core Tech Stack
    "stack.tag": "Keahlian & Teknologi",
    "stack.title": "Teknologi yang Saya Pakai",
    "stack.subtitle": "Bahasa pemrograman, framework, dan tool yang saya pakai sehari-hari.",
    "stack.languages": "Bahasa Pemrograman",
    "stack.frameworks": "Framework & Library",
    "stack.database_tools": "Database & Cloud",
    "stack.devops": "Tools & Workflow",

    // Quick Experience & Leadership
    "journey.tag": "Rekam Jejak",
    "journey.title": "Pengalaman & Organisasi",
    "journey.subtitle": "Pengalaman mengerjakan software, ditambah keaktifan di organisasi kampus.",
    "journey.view_full": "Lihat Selengkapnya",
    "journey.academic_tag": "Pendidikan",
    "journey.academic_major": "D4 Manajemen Informatika (2025–2029)",
    "journey.gpa_label": "IPK",
    "journey.gpa_value": "3,87",
    "journey.awards_title": "Prestasi & Lomba Pilihan:",
    "journey.view_credentials": "Lihat Semua Prestasi & Sertifikat (11+)",
    "journey.hexa_desc": "Mengerjakan sistem pergudangan Goodang dengan Vue.js, Laravel, Flutter, dan modul chatbot Python.",
    "journey.gdgoc_desc": "Google Developer Group on Campus • Ikut merancang ide dan program untuk komunitas developer.",
    "journey.bem_title": "Staf Risnovtek & Kepanitiaan Kampus — BEM Vokasi UNESA",
    "journey.bem_desc": "Membantu program riset dan inovasi fakultas, serta mengoordinasi kepanitiaan dan workshop vokasi.",
    "journey.aw1_rank": "Finalis",
    "journey.aw2_rank": "Juara Favorit",
    "journey.aw2_name": "— Inosains, Lomba Karya Tulis Ilmiah (2026)",
    "journey.aw3_rank": "Medali Emas",
    "journey.aw3_name": "— SEO Bidang Informatika (2025)",
    "journey.aw4_rank": "Juara 2",
    "journey.aw4_name": "— LKS Kab. Sidoarjo, IT Software Solutions for Business (2024)",

    // Contact
    "contact.tag": "Mari Terhubung",
    "contact.title": "Punya Ide? Ayo Berkolaborasi",
    "contact.subtitle": "Saya terbuka untuk magang, proyek kolaborasi, atau sekadar ngobrol soal teknologi.",
    "contact.location": "Lokasi",
    "contact.location_val": "Surabaya & Sidoarjo, Jawa Timur, Indonesia",
    "contact.email": "Email",
    "contact.whatsapp": "WhatsApp",
    "contact.social": "Media Sosial:",
    "contact.form_name": "Nama",
    "contact.form_email": "Email",
    "contact.form_subject": "Subjek",
    "contact.form_message": "Pesan",
    "contact.form_send": "Kirim Pesan via WhatsApp",
    "contact.wa_direct": "Chat via WhatsApp",

    // Projects Page
    "projects.header_tag": "Katalog Lengkap",
    "projects.header_title": "21 Proyek Saya",
    "projects.header_subtitle": "Kumpulan karya saya: aplikasi web, aplikasi mobile, software desktop, tool CLI, dan proyek IoT.",
    "projects.search_placeholder": "Cari berdasarkan nama, teknologi (Laravel, Flutter, Python...), atau fitur...",
    "projects.filter_all": "Semua Kategori",
    "projects.filter_web": "Aplikasi Web",
    "projects.filter_mobile": "Aplikasi Mobile",
    "projects.filter_desktop": "Desktop & CLI",
    "projects.counter_showing": "Menampilkan",
    "projects.counter_of": "dari",
    "projects.counter_projects": "proyek",
    "projects.empty": "Tidak ada proyek yang cocok dengan pencarianmu.",
    "projects.empty_sub": "Coba kata kunci lain (misalnya 'Flutter', 'Laravel', atau 'Python') atau reset filter.",
    "projects.empty_reset": "Reset Filter",
    "projects.page_nav": "Navigasi halaman proyek",
    "projects.page_prev": "Halaman sebelumnya",
    "projects.page_next": "Halaman berikutnya",
    "projects.page_label": "Halaman",

    // Modal Details
    "modal.key_features": "Fitur Utama",
    "modal.tech_stack": "Teknologi",
    "modal.view_github": "Lihat di GitHub",
    "modal.view_live": "Buka Demo",
    "modal.close": "Tutup",

    // Experience Page
    "exp.header_tag": "Perjalanan",
    "exp.header_title": "Pengalaman & Organisasi",
    "exp.header_subtitle": "Riwayat kerja, organisasi, dan pendidikan saya.",
    "exp.tab_tech": "Teknologi & Industri",
    "exp.tab_leadership": "Organisasi & Kepanitiaan",
    "exp.tab_education": "Pendidikan",

    // Credentials Page
    "cred.header_tag": "Bukti Kompetensi",
    "cred.header_title": "Prestasi & Sertifikasi",
    "cred.header_subtitle": "Lomba teknologi tingkat nasional dan internasional, serta sertifikasi resmi di bidang industri.",
    "cred.awards_title": "Prestasi & Lomba",
    "cred.awards_subtitle": "Hasil dari lomba pemrograman dan karya tulis ilmiah.",
    "cred.certs_title": "Sertifikat & Pelatihan",
    "cred.certs_subtitle": "11+ sertifikasi industri, sertifikat kompetensi dari pemerintah, dan coding camp.",
    "cred.filter_all": "Semua",
    "cred.filter_competency": "Kompetensi Profesi",
    "cred.filter_dev": "Web & Mobile",
    "cred.filter_core": "Bahasa & Algoritma",

    // Footer
    "footer.rights": "Hak cipta dilindungi undang-undang."
  },

  en: {
    // Navigation
    "nav.home": "Home",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.credentials": "Credentials",
    "nav.contact": "Contact",
    "nav.talk": "Let's Talk",
    "nav.download_cv": "Download CV",

    // Hero Section
    "hero.badge": "Open to Internships & Collaboration",
    "hero.greeting": "Hi, I'm Lionel Jevon",
    "hero.iam": "I am a",
    "hero.subgreeting": "Software Developer & Concept Innovator",
    "hero.description": "I focus on building mobile apps (Flutter & native Android), backed by clean, ready-to-ship web and backend systems.",
    "hero.cta_projects": "See Projects",
    "hero.cta_cv": "Download CV",
    "hero.cta_contact": "Get in Touch",
    "hero.stat_gpa": "GPA",
    "hero.stat_projects": "Projects",
    "hero.stat_awards": "Awards & Competitions",
    "hero.stat_certs": "Certifications",

    // Featured Projects
    "featured.tag": "Featured Projects",
    "featured.title": "Selected Work",
    "featured.subtitle": "From AI-powered native Android and Flutter apps to an international competition, an industry internship, and IoT.",
    "featured.view_all": "View All 21 Projects",
    "featured.card_details": "View Details",
    "featured.github": "Source Code",
    "featured.live_demo": "Live Demo",
    "featured.live_site": "Live Site",
    "featured.banner_title": "All 21 Projects",
    "featured.banner_desc": "POS apps, a salon booking system, Godot mobile games, CLI tools, data structure visualizers, and more.",
    "featured.banner_btn": "Open the Project Catalog",
    "featured.bn_badge": "Gayatama 5 International Finalist",
    "featured.bn_desc": "KKN platform that matches village needs with student skills, using the Haversine algorithm and AI.",
    "featured.gd_desc": "Warehouse system with an AI chatbot for stock checks, POS, and real-time stock movement tracking.",
    "featured.pd_desc": "Smart water dispenser built on an ESP32 microcontroller, a TDS clarity sensor, and a Flutter app.",
    "featured.tl_badge": "Native Android • AI",
    "featured.tl_desc": "Offline-first Android app that diagnoses why a phone lags using Fuzzy Sugeno, Certainty Factor, and a Trace panel.",
    "featured.pl_badge": "Flutter • Gemini AI",
    "featured.pl_desc": "Flutter and Gemini AI waste-sorting assistant that classifies items, gives disposal steps, and estimates resale value.",
    "featured.mk_badge": "Offline-First Android",
    "featured.mk_desc": "Fully offline Indonesian recipe app for Android: enter what is in your fridge and get matching recipes right away.",

    // Core Tech Stack
    "stack.tag": "Skills & Tech",
    "stack.title": "Tech I Use",
    "stack.subtitle": "The languages, frameworks, and tools I work with day to day.",
    "stack.languages": "Programming Languages",
    "stack.frameworks": "Frameworks & Libraries",
    "stack.database_tools": "Database & Cloud",
    "stack.devops": "Workflow & Tools",

    // Quick Experience & Leadership
    "journey.tag": "Track Record",
    "journey.title": "Experience & Organizations",
    "journey.subtitle": "Hands-on software work alongside active involvement in campus organizations.",
    "journey.view_full": "See Full Journey",
    "journey.academic_tag": "Education",
    "journey.academic_major": "Applied Bachelor in Informatics Management (2025–2029)",
    "journey.gpa_label": "GPA",
    "journey.gpa_value": "3.87",
    "journey.awards_title": "Selected Awards & Competitions:",
    "journey.view_credentials": "View All Awards & Certificates (11+)",
    "journey.hexa_desc": "Worked on the Goodang warehouse system with Vue.js, Laravel, Flutter, and a Python chatbot module.",
    "journey.gdgoc_desc": "Google Developer Group on Campus • Helped shape ideas and programs for the developer community.",
    "journey.bem_title": "Research & Tech Innovation Staff and Campus Committees — BEM Vokasi UNESA",
    "journey.bem_desc": "Supporting faculty research and innovation programs, and coordinating committees and vocational workshops.",
    "journey.aw1_rank": "Finalist",
    "journey.aw2_rank": "Favorite Winner",
    "journey.aw2_name": "— Inosains, National Scientific Paper Competition (2026)",
    "journey.aw3_rank": "Gold Medal",
    "journey.aw3_name": "— SEO, Informatics Field (2025)",
    "journey.aw4_rank": "2nd Place",
    "journey.aw4_name": "— LKS Sidoarjo Regency, IT Software Solutions for Business (2024)",

    // Contact
    "contact.tag": "Get in Touch",
    "contact.title": "Got an Idea? Let's Build It Together",
    "contact.subtitle": "I'm open to internships, collaborative projects, or just talking tech.",
    "contact.location": "Location",
    "contact.location_val": "Surabaya & Sidoarjo, East Java, Indonesia",
    "contact.email": "Email",
    "contact.whatsapp": "WhatsApp",
    "contact.social": "Social Media:",
    "contact.form_name": "Name",
    "contact.form_email": "Email",
    "contact.form_subject": "Subject",
    "contact.form_message": "Message",
    "contact.form_send": "Send Message via WhatsApp",
    "contact.wa_direct": "Chat on WhatsApp",

    // Projects Page
    "projects.header_tag": "Full Catalog",
    "projects.header_title": "21 Projects",
    "projects.header_subtitle": "Everything I've built: web apps, mobile apps, desktop software, CLI tools, and IoT projects.",
    "projects.search_placeholder": "Search by name, tech (Laravel, Flutter, Python...), or feature...",
    "projects.filter_all": "All Categories",
    "projects.filter_web": "Web Apps",
    "projects.filter_mobile": "Mobile Apps",
    "projects.filter_desktop": "Desktop & CLI",
    "projects.counter_showing": "Showing",
    "projects.counter_of": "of",
    "projects.counter_projects": "projects",
    "projects.empty": "No projects match your search.",
    "projects.empty_sub": "Try another keyword (for example 'Flutter', 'Laravel', or 'Python') or reset the filters.",
    "projects.empty_reset": "Reset Filters",
    "projects.page_nav": "Project pages navigation",
    "projects.page_prev": "Previous page",
    "projects.page_next": "Next page",
    "projects.page_label": "Page",

    // Modal Details
    "modal.key_features": "Key Features",
    "modal.tech_stack": "Tech Stack",
    "modal.view_github": "View on GitHub",
    "modal.view_live": "Open Live Demo",
    "modal.close": "Close",

    // Experience Page
    "exp.header_tag": "Journey",
    "exp.header_title": "Experience & Organizations",
    "exp.header_subtitle": "My work history, organizations, and education.",
    "exp.tab_tech": "Tech & Industry",
    "exp.tab_leadership": "Organizations & Committees",
    "exp.tab_education": "Education",

    // Credentials Page
    "cred.header_tag": "Proof of Skills",
    "cred.header_title": "Awards & Certifications",
    "cred.header_subtitle": "National and international tech competitions, plus industry certifications.",
    "cred.awards_title": "Awards & Competitions",
    "cred.awards_subtitle": "Results from programming competitions and scientific paper contests.",
    "cred.certs_title": "Certificates & Training",
    "cred.certs_subtitle": "11+ industry certifications, government competency certificates, and coding camps.",
    "cred.filter_all": "All",
    "cred.filter_competency": "Professional Competency",
    "cred.filter_dev": "Web & Mobile",
    "cred.filter_core": "Algorithms & Languages",

    // Footer
    "footer.rights": "All rights reserved."
  }
};

const i18n = {
  currentLang: localStorage.getItem("lionel_portfolio_lang") || "id",

  t(key) {
    const dict = I18N_DICTIONARY[this.currentLang] || I18N_DICTIONARY.id;
    return dict[key] || key;
  },

  setLanguage(lang) {
    if (lang !== "id" && lang !== "en") return;
    this.currentLang = lang;
    localStorage.setItem("lionel_portfolio_lang", lang);
    this.applyTranslations();
    window.dispatchEvent(new CustomEvent("languageChanged", { detail: { lang } }));
  },

  toggleLanguage() {
    this.setLanguage(this.currentLang === "id" ? "en" : "id");
  },

  applyTranslations() {
    // Keep the <html lang> attribute in sync with the visible language
    document.documentElement.lang = this.currentLang;

    // Translate all standard text elements
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      const translation = this.t(key);
      if (translation) {
        el.textContent = translation;
      }
    });

    // Translate placeholders
    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
      const key = el.getAttribute("data-i18n-placeholder");
      const translation = this.t(key);
      if (translation) {
        el.setAttribute("placeholder", translation);
      }
    });

    // Update active state of switch buttons
    document.querySelectorAll(".lang-switch-btn").forEach(btn => {
      const targetLang = btn.getAttribute("data-lang-btn");
      if (targetLang === this.currentLang) {
        btn.classList.add("bg-blue-600", "text-white", "font-semibold");
        btn.classList.remove("text-slate-600", "dark:text-slate-400", "hover:text-slate-900", "dark:hover:text-white");
      } else {
        btn.classList.remove("bg-blue-600", "text-white", "font-semibold");
        btn.classList.add("text-slate-600", "dark:text-slate-400");
      }
    });
  },

  init() {
    this.applyTranslations();

    document.querySelectorAll(".lang-switch-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang-btn");
        this.setLanguage(lang);
      });
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  i18n.init();
});
