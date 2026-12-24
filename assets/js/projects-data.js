/**
 * Centralized Projects Data for Lionel Jevon's Portfolio
 * 24 Projects across Web, Mobile, and Desktop & CLI
 * Verified directly against GitHub repositories & actual source code.
 */

const PROJECTS_DATA = [
  {
    id: "baktinusantara",
    title: "BaktiNusantara — KKN Matching Platform",
    category: "web",
    categoryLabel: { id: "Aplikasi Web", en: "Web Application" },
    context: "competition",
    contextLabel: { id: "Kompetisi Internasional", en: "International Competition" },
    award: "Finalist — Gayatama 5 International Web Technologies Competition 2026",
    status: "Featured",
    tech: ["Next.js", "TypeScript", "Laravel (PHP)", "Tailwind CSS", "Leaflet", "Gemini AI", "Haversine Algorithm"],
    tags: ["Website", "Next.js", "TypeScript", "Laravel", "Leaflet", "AI", "Haversine", "Competition", "Team"],
    summary: {
      id: "Platform KKN yang mencocokkan kebutuhan desa dengan keahlian mahasiswa, lengkap dengan katalog pos, peta sebaran, kanal aspirasi warga, dan asisten AI.",
      en: "KKN (community service) platform that connects village needs with student expertise through a needs catalog, a distribution map, resident aspirations, and an AI assistant."
    },
    description: {
      id: "BaktiNusantara dibuat bersama Tim Memasak Bersama Gayatama (MBG) untuk kompetisi Gayatama 5. Frontend-nya memakai Next.js, TypeScript, dan Tailwind CSS dengan dua bahasa (ID dan EN), sedangkan backend-nya berupa REST API Laravel. Isinya katalog pos kebutuhan KKN, peta sebaran dengan Leaflet, kanal aspirasi warga, galeri hasil KKN, dan portal terpisah untuk mahasiswa, dosen pembimbing, perangkat desa, dan admin. Jarak kampus ke desa dihitung dengan rumus Haversine, dan asisten AI bernama Aira membantu pengguna menelusuri data.",
      en: "BaktiNusantara was built with Team Memasak Bersama Gayatama (MBG) for the Gayatama 5 competition. The frontend uses Next.js App Router, TypeScript, and Tailwind CSS in two languages (ID and EN), while the REST backend is written in Laravel. The platform brings together a catalog of village KKN needs, a Leaflet-based distribution map, a resident aspiration channel, a public portfolio of KKN results, and separate portals for students, supervising lecturers, village officials, and admins. Campus-to-village distance is computed with the Haversine formula, and the Aira AI assistant helps users explore the data."
    },
    keyFeatures: {
      id: [
        "Katalog pos kebutuhan KKN yang bisa difilter berdasarkan sektor SDG, rumpun jurusan, wilayah, dan kuota",
        "Peta interaktif (Leaflet) berisi kampus dan pos KKN, dengan filter provinsi, sektor, dan radius jarak",
        "Jarak kampus ke desa dihitung dengan rumus Haversine, lengkap dengan perkiraan waktu tempuh dan penanda perlu tidaknya surat izin orang tua",
        "Kanal aspirasi warga desa dengan pelacakan status tiket, serta galeri portofolio hasil KKN",
        "Portal sesuai peran (mahasiswa, dosen, perangkat desa, admin) dan asisten AI Aira berbasis Gemini"
      ],
      en: [
        "KKN needs catalog filterable by SDG sector, major group, region, and quota status",
        "Interactive Leaflet map of campuses and KKN posts, with province, sector, and distance-radius filters",
        "Campus-to-village distance via the Haversine formula, including travel-time estimates and parental-permission requirements",
        "Village resident aspiration channel with ticket status tracking, and a public portfolio gallery of KKN results",
        "Role-based portals (student, lecturer, village official, admin) and the Gemini-powered Aira AI assistant"
      ]
    },
    github: "https://github.com/NandoAbdillah/GayatamaWeb",
    demo: null,
    image: "assets/img/portfolio/baktinusantara.webp"
  },
  {
    id: "goodang",
    title: "Goodang — AI Warehouse Management System",
    category: "web",
    categoryLabel: { id: "Aplikasi Web & Mobile", en: "Web & Mobile Ecosystem" },
    context: "internship",
    contextLabel: { id: "Industri / Magang", en: "Industry Internship" },
    award: null,
    status: "Featured",
    tech: ["Laravel (PHP)", "Vue.js", "Flutter (Dart)", "Python", "MySQL", "REST API"],
    tags: ["Website", "Mobile", "Laravel", "Vue.js", "Flutter", "Python", "AI Chatbot", "Internship"],
    summary: {
      id: "Sistem pergudangan dengan asisten AI chatbot untuk cek stok dan kasir (POS).",
      en: "Unified warehouse management system featuring an intelligent AI Chatbot for stock queries and integrated POS."
    },
    description: {
      id: "Sistem informasi pergudangan yang saya kerjakan selama magang Software Engineer di CV Hexa Integra Mandiri IT Workshop. Backend-nya Laravel (PHP), dashboard web-nya Vue.js, aplikasi mobile untuk kurir dibuat dengan Flutter (Dart), dan chatbot-nya ditulis dengan Python.",
      en: "Enterprise warehouse system developed during my Software Engineer Internship at CV Hexa Integra Mandiri IT Workshop. Features a Laravel (PHP) backend, Vue.js web analytics dashboard, Flutter (Dart) companion mobile app, and a dedicated Python-powered AI chatbot assistant."
    },
    keyFeatures: {
      id: [
        "Chatbot Python untuk menjawab pertanyaan stok barang dan memberi saran restock",
        "Banyak gudang sekaligus, pelacakan SKU, dan pencatatan mutasi barang",
        "Dashboard web berisi analitik inventaris, dibuat dengan Vue.js dan Laravel",
        "Aplikasi mobile Flutter untuk kurir dan staf gudang di lapangan"
      ],
      en: [
        "Interactive Python chatbot answering real-time stock availability and restock alerts",
        "Multi-warehouse inventory management, SKU tracking, and goods transfer logs",
        "Web analytics dashboard powered by Vue.js and Laravel REST APIs",
        "Companion mobile app for warehouse staff and field couriers built with Flutter"
      ]
    },
    github: "https://github.com/lioneljevoon12/Goodang",
    demo: null,
    image: "assets/img/portfolio/portfolio-4.webp"
  },
  {
    id: "puredrop",
    title: "PureDrop — IoT Smart Water Dispenser",
    category: "mobile",
    categoryLabel: { id: "Mobile & IoT", en: "Mobile & IoT Ecosystem" },
    context: "personal",
    contextLabel: { id: "Inovasi IoT & Hardware", en: "IoT & Hardware Innovation" },
    award: null,
    status: "Featured",
    tech: ["Flutter (Dart)", "ESP32 (C++)", "Firebase", "REST API", "Cloud Telemetry"],
    tags: ["Mobile", "Flutter", "ESP32", "C++", "IoT", "Firebase", "Team"],
    summary: {
      id: "Dispenser air minum pintar: aplikasi mobile Flutter yang membaca data real-time dari perangkat IoT berbasis ESP32.",
      en: "Smart water dispenser ecosystem with a Flutter mobile app and real-time ESP32 IoT telemetry."
    },
    description: {
      id: "PureDrop adalah dispenser air minum pintar yang terhubung ke IoT. Perangkatnya memakai mikrokontroler ESP32 dengan sensor ultrasonik dan sensor TDS, diprogram dengan C++. Datanya dikirim ke Firebase dan bisa dipantau langsung lewat aplikasi mobile Flutter.",
      en: "PureDrop is an integrated smart drinking water dispensing solution powered by IoT. Combining an ESP32 microcontroller with ultrasonic and TDS water quality sensors programmed in C++, telemetry streams to Firebase and is monitored in real-time via a Flutter mobile application."
    },
    keyFeatures: {
      id: [
        "Pemantauan ketinggian air dan deteksi galon habis secara real-time",
        "Sensor kejernihan dan TDS untuk mengecek kualitas air minum",
        "Aplikasi Flutter untuk transaksi dan riwayat penggunaan",
        "Kontrol dispenser jarak jauh lewat cloud"
      ],
      en: [
        "Real-time water level tracking and automated low-volume alerts",
        "TDS and water clarity sensor monitoring for hygiene assurance",
        "Intuitive Flutter mobile interface for transactions and usage logs",
        "Cloud-based remote hardware control and telemetry dashboard"
      ]
    },
    github: "https://github.com/lioneljevoon12/puredrop-mobile-app",
    demo: "https://puredrop.cloud",
    image: "assets/img/portfolio/portfolio-8.webp"
  },
  {
    id: "structify",
    title: "Structify — Interactive CS Learning Platform",
    category: "web",
    categoryLabel: { id: "Aplikasi Web & Mobile", en: "Web & Mobile Platform" },
    context: "personal",
    contextLabel: { id: "Platform Edukasi", en: "Learning Platform" },
    award: null,
    status: "In Development",
    tech: ["Laravel 10 (PHP)", "Laravel Sanctum", "MySQL", "REST API", "Google OAuth", "React.js", "Flutter (Dart)"],
    tags: ["Website", "Mobile", "Laravel", "React.js", "Flutter", "REST API", "MySQL", "Authentication", "In Development"],
    summary: {
      id: "Platform belajar interaktif untuk struktur data, algoritma, matematika diskrit, dan OOP, dengan kuis, pelacakan progres, dan forum diskusi.",
      en: "Interactive learning platform for data structures, algorithms, discrete mathematics, and OOP, with quizzes, progress tracking, and a discussion forum."
    },
    description: {
      id: "Structify adalah platform belajar ilmu komputer untuk web dan mobile. Backend-nya REST API Laravel 10 (autentikasi Sanctum dan Google OAuth, database MySQL) yang melayani klien React.js dan Flutter. Materinya terbagi dalam empat jalur: Struktur Data, Algoritma & Pemrograman, Matematika Diskrit, dan OOP. Tiap jalur punya topik, bank soal kuis, dan forum diskusi. Rancangannya didokumentasikan dalam SRS, ERD, DFD, serta sequence dan use case diagram.",
      en: "Structify is a web and mobile computer science learning platform. Its backend is a Laravel 10 REST API (Laravel Sanctum and Google OAuth authentication, MySQL database) serving React.js and Flutter clients. Content is organised into four tracks: Data Structures, Algorithms & Programming, Discrete Mathematics, and OOP, each with topics, a quiz question bank, and a discussion forum. The design is documented with an SRS, ERD, DFD, and sequence and use case diagrams."
    },
    keyFeatures: {
      id: [
        "Empat jalur belajar dengan topik berurutan, plus pelacakan progres dan riwayat kuis per pengguna",
        "Kuis dengan bank soal per topik, skor, dan riwayat percobaan",
        "Forum diskusi dengan balasan, upvote, dan tag topik",
        "Login dengan Laravel Sanctum dan Google, reset password, serta pengaturan peran",
        "Panel admin untuk mengelola soal, memoderasi pengguna (ban dan promosi), dan melihat analitik",
        "Dokumen perancangan: SRS, ERD, DFD, sequence diagram, dan use case diagram"
      ],
      en: [
        "Four learning tracks with ordered topics, plus per-user progress tracking and quiz history",
        "Quiz system: per-topic question bank, answer submission, scoring, and attempt history",
        "Discussion forum with replies, upvotes, and topic tags",
        "Laravel Sanctum authentication with Google sign-in, password reset, and role management",
        "Admin panel: question management, user moderation (ban and promote), and analytics",
        "Design documentation: SRS, ERD, DFD, sequence diagram, and use case diagram"
      ]
    },
    github: "https://github.com/lioneljevoon12/Structify",
    demo: null,
    image: "assets/img/portfolio/portfolio-12.webp"
  },
  {
    id: "depsolve-cli",
    title: "DepSolve CLI — Dependency Resolution Engine",
    category: "desktop",
    categoryLabel: { id: "Desktop & CLI", en: "Desktop & CLI Tool" },
    context: "personal",
    contextLabel: { id: "Developer Tools", en: "Developer Tools" },
    award: null,
    status: null,
    tech: ["Python", "Click", "SQLAlchemy", "MySQL", "DFS / BFS", "Topological Sort"],
    tags: ["Desktop & CLI", "Python", "CLI", "Graph Algorithms", "MySQL", "DevTools"],
    summary: {
      id: "Tool CLI berbasis Python yang meniru package manager: menyelesaikan dependensi, menampilkan pohon dependensi, dan mendeteksi dependensi melingkar serta konflik versi.",
      en: "Python CLI that mimics a package manager: it resolves dependencies, shows the dependency tree, and detects circular dependencies and version conflicts."
    },
    description: {
      id: "DepSolve CLI adalah aplikasi command-line Python yang meniru cara kerja package manager seperti npm atau pip. Hubungan antarpaket dimodelkan sebagai graf berarah, lalu dianalisis dengan DFS, BFS, dan topological sort untuk menentukan urutan instalasi, mendeteksi dependensi melingkar, dan memeriksa versi. Data paket disimpan di MySQL lewat SQLAlchemy, dan perintahnya dibuat dengan Click.",
      en: "DepSolve CLI is a Python command-line app that mimics how package managers like npm or pip work. Package relationships are modeled as a directed graph and analyzed with DFS, BFS, and topological sort to work out the install order, detect circular dependencies, and check versions. Package data lives in MySQL through SQLAlchemy, and the commands are built with Click."
    },
    keyFeatures: {
      id: [
        "Install dan remove paket beserta seluruh dependensinya; penghapusan ditolak kalau paket masih dibutuhkan paket lain",
        "Deteksi dependensi melingkar dengan DFS (perintah check)",
        "Urutan instalasi yang benar lewat topological sort",
        "Pohon dependensi per level dengan BFS (perintah tree)",
        "Pengecekan konflik versi antarpaket yang terpasang (perintah conflicts)"
      ],
      en: [
        "Install and remove packages along with all their dependencies; removal is refused while another package still needs it",
        "Circular dependency detection with DFS (the check command)",
        "Correct install order from a topological sort",
        "Level-by-level dependency tree with BFS (the tree command)",
        "Version conflict checks across installed packages (the conflicts command)"
      ]
    },
    github: "https://github.com/lioneljevoon12/DepSolve-CLI",
    demo: null,
    image: "assets/img/portfolio/depsolve-cli.webp"
  },
  {
    id: "apipicoffee",
    title: "APIPICOFFEE — POS & Coffeeshop Management",
    category: "web",
    categoryLabel: { id: "Aplikasi Web", en: "Web Application" },
    context: "business",
    contextLabel: { id: "Sistem Bisnis / POS", en: "Business / POS System" },
    award: null,
    status: null,
    tech: ["Laravel (PHP)", "Blade", "JavaScript", "MySQL", "Tailwind CSS"],
    tags: ["Website", "Laravel", "PHP", "Blade", "POS", "Business"],
    summary: {
      id: "Aplikasi kasir (POS) untuk kedai kopi, lengkap dengan manajemen menu, riwayat transaksi, dan laporan penjualan.",
      en: "Point-of-sale app for a coffee shop, with menu management, transaction history, and sales reports."
    },
    description: {
      id: "Aplikasi Point of Sale berbasis Laravel dan Blade untuk kedai kopi. Kasir memilih menu per kategori, memasukkannya ke keranjang, lalu checkout dengan tunai, kartu, atau QRIS, dan struknya bisa dicetak. Manajer bisa mengelola menu dan kategori, melihat laporan penjualan harian, mengekspor laporan, dan mengatur data karyawan. Akses dibatasi berdasarkan peran, misalnya manajer, kasir, dan supervisor.",
      en: "A point-of-sale app for a coffee shop, built with Laravel and Blade. Cashiers pick items by category, add them to the cart, and check out with cash, card, or QRIS, and the receipt can be printed. Managers can manage the menu and categories, view daily sales reports, export them, and manage employee data. Access is limited by role, such as manager, cashier, and supervisor."
    },
    keyFeatures: {
      id: [
        "Layar kasir dengan menu per kategori (food, drinks, snacks, dessert), keranjang, dan checkout",
        "Pembayaran tunai, kartu, atau QRIS, dengan struk untuk tiap pesanan",
        "Manajemen menu dan kategori (tambah, ubah, hapus), lengkap dengan foto produk",
        "Laporan penjualan: pendapatan harian, jumlah transaksi, riwayat transaksi, dan ekspor",
        "Akses berdasarkan peran, plus pengaturan profil, identitas toko, dan karyawan"
      ],
      en: [
        "Cashier screen with menu by category (food, drinks, snacks, dessert), a cart, and checkout",
        "Cash, card, or QRIS payment, with a receipt for each order",
        "Menu and category management (add, edit, delete) with product photos",
        "Sales reports: daily revenue, transaction count, transaction history, and export",
        "Role-based access, plus profile, store identity, and employee settings"
      ]
    },
    github: "https://github.com/lioneljevoon12/APIPICOFFE",
    demo: null,
    image: "assets/img/portfolio/apipicoffee.webp"
  },
  {
    id: "dsalon",
    title: "D'Salon — Salon Booking & Management App",
    category: "mobile",
    categoryLabel: { id: "Aplikasi Mobile & Web", en: "Mobile & Web Ecosystem" },
    context: "business",
    contextLabel: { id: "Aplikasi Bisnis", en: "Business Application" },
    award: null,
    status: null,
    tech: ["Android (Java/Kotlin)", "Laravel (PHP)", "REST API", "MySQL"],
    tags: ["Mobile", "Android", "Java", "Kotlin", "Laravel", "PHP", "REST API", "Business"],
    summary: {
      id: "Aplikasi reservasi salon dengan klien Android native dan backend REST API Laravel.",
      en: "Salon appointment booking system with native Android client app and Laravel REST API backend."
    },
    description: {
      id: "D'Salon adalah sistem informasi salon. Aplikasi mobile-nya native Android (Java/Kotlin) dan terhubung lewat REST API ke backend Laravel (PHP) dengan database MySQL.",
      en: "D'Salon is an integrated salon management solution. The mobile client is natively built for Android using Java/Kotlin, interfacing via REST API with a robust Laravel (PHP) backend and MySQL database."
    },
    keyFeatures: {
      id: [
        "Aplikasi Android native dengan navigasi dan tampilan yang responsif",
        "Backend REST API dengan Laravel (PHP) dan MySQL",
        "Booking jadwal dengan pilihan stylist dan jam perawatan",
        "Dashboard admin web untuk memantau kalender reservasi harian"
      ],
      en: [
        "Native Android client application with smooth responsive mobile UX",
        "RESTful API backend engineered with Laravel (PHP) & MySQL",
        "Self-service appointment booking with stylist selection and time slots",
        "Web administration dashboard to oversee daily salon reservation schedules"
      ]
    },
    github: "https://github.com/lioneljevoon12/D-Salon-Salon-Management",
    demo: null,
    image: "assets/img/portfolio/portfolio-5.webp"
  },
  {
    id: "meownesa",
    title: "Meownesa — Campus Cat Adoption & Care Platform",
    category: "web",
    categoryLabel: { id: "Aplikasi Web", en: "Web Application" },
    context: "personal",
    contextLabel: { id: "Platform Komunitas", en: "Community Platform" },
    award: null,
    status: null,
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Laravel 12 (REST API)", "Laravel Sanctum", "Leaflet", "MySQL"],
    tags: ["Website", "Next.js", "TypeScript", "Laravel", "REST API", "Leaflet", "Community", "Social"],
    summary: {
      id: "Platform web untuk mendata kucing kampus, mengelola adopsi yang terverifikasi, dan memantau perawatan lewat dashboard pengurus.",
      en: "Web platform to catalog campus cats, run verified adoptions, and manage their care through a caretaker dashboard."
    },
    description: {
      id: "Meownesa adalah platform untuk mendata dan mengadopsikan kucing kampus, dikelola bersama komunitas Jaga Satwa. Frontend-nya Next.js, TypeScript, dan Tailwind CSS, sedangkan backend-nya REST API Laravel 12 dengan autentikasi Sanctum dan verifikasi dua langkah untuk staf. Pengunjung bisa menelusuri direktori kucing lewat filter dan peta, mengajukan adopsi dan melacak statusnya, membaca artikel, dan berdonasi. Pengurus mengelola data kucing, kesehatan, jadwal pakan, laporan lapangan, proses adopsi, dan pemantauan pasca-adopsi lewat dashboard admin.",
      en: "Meownesa is a campus cat population and adoption platform run together with the Jaga Satwa community. The frontend is built with Next.js, TypeScript, and Tailwind CSS, while the backend is a Laravel 12 REST API with Sanctum authentication and two-step verification for staff. Visitors can browse a cat directory with filters and a location map, apply for adoption and track its status, read articles, and donate. Caretakers manage cat records, health, feeding schedules, field reports, the adoption process, and post-adoption monitoring from the admin dashboard."
    },
    keyFeatures: {
      id: [
        "Direktori kucing dengan pencarian, filter kampus, status, dan jenis kelamin, plus peta lokasi (Leaflet)",
        "Pengajuan adopsi dengan alur verifikasi dan pelacakan status",
        "Dashboard pengurus untuk data kucing, kesehatan, jadwal pakan, laporan lapangan, dan notifikasi",
        "Pemantauan pasca-adopsi, laporan adopter, dan audit log",
        "Artikel edukasi, halaman donasi, serta verifikasi dua langkah dan manajemen sesi untuk staf"
      ],
      en: [
        "Cat directory with search and campus, status, and gender filters, plus a Leaflet location map",
        "Adoption applications with a verification flow and application status tracking",
        "Caretaker dashboard for cat records, health, feeding schedules, field reports, and notifications",
        "Post-adoption monitoring, adopter reports, and an activity audit log",
        "Educational articles, a donation page, and staff security with two-step verification and session management"
      ]
    },
    github: "https://github.com/lioneljevoon12/Meownesa",
    demo: null,
    image: "assets/img/portfolio/meownesa.webp"
  },
  {
    id: "clothesrent",
    title: "ClothesRent — Costume & Fashion Rental App",
    category: "mobile",
    categoryLabel: { id: "Aplikasi Mobile", en: "Mobile Application" },
    context: "business",
    contextLabel: { id: "Sistem Persewaan", en: "Rental System" },
    award: null,
    status: null,
    tech: ["Kotlin (Android)", "Retrofit", "Laravel (REST API)", "Laravel Sanctum", "MySQL"],
    tags: ["Mobile", "Android", "Kotlin", "Retrofit", "Laravel", "REST API", "Business"],
    summary: {
      id: "Aplikasi Android untuk persewaan pakaian dan kostum dengan peran admin dan pelanggan, ditenagai REST API Laravel.",
      en: "Android costume and fashion rental app with admin and customer roles, powered by a Laravel REST API."
    },
    description: {
      id: "ClothesRent adalah sistem informasi persewaan pakaian dan kostum. Aplikasi Android-nya ditulis dengan Kotlin dan terhubung lewat Retrofit ke REST API Laravel dengan autentikasi Sanctum. Pelanggan bisa menelusuri kostum per kategori, melihat detailnya, memesan, dan membuka nota pesanan. Admin menambah kategori dan kostum, serta memantau pesanan.",
      en: "ClothesRent is an information system for clothing and costume rental. The native Android app is written in Kotlin and talks through Retrofit to a Laravel REST API backend with Sanctum authentication. Customers can browse costumes by category, view details, place orders, and open order receipts, while admins add categories and costumes and track orders."
    },
    keyFeatures: {
      id: [
        "Peran admin dan pelanggan, dengan login, registrasi, dan lupa kata sandi",
        "Katalog kostum per kategori dengan halaman detail",
        "Pemesanan, detail pesanan, dan nota sewa",
        "Admin bisa menambah kategori dan kostum beserta foto",
        "Profil pengguna yang bisa diubah, termasuk foto, lewat REST API Laravel"
      ],
      en: [
        "Admin and customer roles with login, registration, and forgot-password flows",
        "Costume catalog by category with detail pages",
        "Ordering, order details, and rental receipts",
        "Admins can add categories and costumes with photo uploads",
        "User profile with editable data and photo upload, served by a Laravel REST API"
      ]
    },
    github: "https://github.com/lioneljevoon12/ClothesRent",
    demo: null,
    image: "assets/img/portfolio/portfolio-7.webp"
  },
  {
    id: "formsurvey",
    title: "FormSurvey — Dynamic Survey Engine",
    category: "web",
    categoryLabel: { id: "Aplikasi Web", en: "Web Application" },
    context: "personal",
    contextLabel: { id: "Fullstack Web Tool", en: "Fullstack Web Tool" },
    award: null,
    status: null,
    tech: ["Laravel (PHP)", "React.js", "JavaScript", "MySQL", "Tailwind CSS"],
    tags: ["Website", "Laravel", "React.js", "PHP", "JavaScript", "Fullstack"],
    summary: {
      id: "Aplikasi survei dinamis dengan backend Laravel dan antarmuka React.js.",
      en: "Dynamic full-stack survey engine featuring a Laravel REST API backend and interactive React.js interface."
    },
    description: {
      id: "Aplikasi fullstack dengan backend Laravel (PHP) sebagai REST API dan frontend React.js untuk menyusun formulir survei. Pengguna bisa membuat kuesioner sendiri, mengumpulkan respons, dan mengekspor datanya.",
      en: "Full-stack application combining a Laravel (PHP) REST backend with a reactive React.js frontend. Enables dynamic questionnaire generation, real-time submission aggregation, and survey data export."
    },
    keyFeatures: {
      id: [
        "Backend Laravel REST API dan frontend React.js yang terpisah",
        "Pembuat form dengan berbagai jenis pertanyaan",
        "Grafik respons yang diperbarui secara real-time",
        "Validasi input dan pencegahan pengisian ganda"
      ],
      en: [
        "Decoupled full-stack architecture: Laravel REST API & React.js frontend",
        "Custom questionnaire builder with flexible dynamic field types",
        "Real-time graphical chart visualization of received responses",
        "Rigorous form input sanitization and anti-duplicate submission safeguards"
      ]
    },
    github: "https://github.com/lioneljevoon12/Form-Survey-Project",
    demo: null,
    image: "assets/img/portfolio/portfolio-1.webp"
  },
  {
    id: "project-management",
    title: "SocietyProject — Team Task Manager",
    category: "web",
    categoryLabel: { id: "Aplikasi Web", en: "Web Application" },
    context: "personal",
    contextLabel: { id: "Productivity Web", en: "Productivity Web" },
    award: null,
    status: null,
    tech: ["Laravel (PHP)", "Tailwind CSS", "Vite", "JavaScript", "MySQL"],
    tags: ["Website", "Laravel", "PHP", "Tailwind CSS", "JavaScript", "Productivity"],
    summary: {
      id: "Aplikasi manajemen proyek tim dengan papan Kanban dan pelacakan milestone.",
      en: "Collaborative project management tool featuring interactive Kanban boards and milestone tracking."
    },
    description: {
      id: "Aplikasi berbasis Laravel (PHP), Tailwind CSS, dan Vite untuk membantu tim developer mengatur alur kerja proyek. Fiturnya papan Kanban, penugasan tiket, tenggat pengerjaan, dan riwayat perubahan tugas.",
      en: "Web application engineered with Laravel (PHP), Tailwind CSS, and Vite to help software teams manage project lifecycles. Features dynamic Kanban boards, ticket assignees, deadline tracking, and task revision logs."
    },
    keyFeatures: {
      id: [
        "Papan Kanban interaktif dengan status tugas yang bisa diatur",
        "Tenggat, prioritas, dan penanggung jawab untuk tiap tugas",
        "Riwayat perubahan aktivitas proyek",
        "Dashboard ringkasan beban kerja tim"
      ],
      en: [
        "Interactive Kanban task board with status workflows",
        "Due dates, task priority markers, and member assignments",
        "Audit log tracking project revisions and ticket status changes",
        "Team workload overview and progress percentage metrics"
      ]
    },
    github: "https://github.com/lioneljevoon12/Belajar_Personal/tree/main/Projek/Website/Project%20Management",
    demo: null,
    image: "assets/img/portfolio/portfolio-2.webp"
  },
  {
    id: "smkrevit",
    title: "SMKRevit — Resto & E-Commerce Management",
    category: "web",
    categoryLabel: { id: "Aplikasi Web", en: "Web Application" },
    context: "personal",
    contextLabel: { id: "E-Commerce & Restoran", en: "Restaurant & E-Commerce" },
    award: null,
    status: null,
    tech: ["Laravel (PHP)", "Blade", "MySQL", "Bootstrap"],
    tags: ["Website", "Laravel", "PHP", "Blade", "CMS", "E-Commerce"],
    summary: {
      id: "Sistem e-commerce dan operasional restoran dengan katalog menu dan back-office untuk kasir.",
      en: "Restaurant ordering and e-commerce portal with dynamic menu catalogs and back-office cashier module."
    },
    description: {
      id: "Platform restoran yang dibangun dengan Laravel (PHP) dan Blade. Pengunjung bisa memesan makanan lewat etalase online, sedangkan admin dan kasir mengelola menu, kategori, dan laporan transaksi lewat dashboard.",
      en: "Integrated restaurant platform developed with Laravel (PHP) and Blade templates. Combines an online food ordering catalog with an administrative cashier portal for menu, category, and sales transactions."
    },
    keyFeatures: {
      id: [
        "Katalog menu dengan filter kategori dan pencarian",
        "Keranjang dan checkout pesanan",
        "Panel admin untuk mengubah harga, diskon, dan foto menu",
        "Rekap penjualan harian restoran"
      ],
      en: [
        "Interactive food catalog with instant category filtering and search",
        "Cart management and fast guest checkout system",
        "Back-office CMS to manage dishes, promotional discounts, and pricing",
        "Daily cashier sales recap and order status tracker"
      ]
    },
    github: "https://github.com/lioneljevoon12/SMKRevit-Resto-Management",
    demo: null,
    image: "assets/img/portfolio/portfolio-10.webp"
  },
  {
    id: "insertcoin",
    title: "INSERTCOIN — Arcade Web Game Hub",
    category: "web",
    categoryLabel: { id: "Aplikasi Web", en: "Web Application" },
    context: "personal",
    contextLabel: { id: "Eksperimen Interaktif", en: "Interactive Experiment" },
    award: null,
    status: null,
    tech: ["JavaScript (Vanilla)", "HTML5 Canvas", "CSS3", "Web Audio"],
    tags: ["Website", "JavaScript", "Canvas", "Gaming", "Frontend"],
    summary: {
      id: "Kumpulan 14 mini game arcade klasik yang langsung bisa dimainkan di browser, dengan skor tertinggi yang tersimpan lokal.",
      en: "A hub of 14 classic arcade mini games you can play right in the browser, with high scores saved locally."
    },
    description: {
      id: "INSERTCOIN adalah hub game arcade retro berisi 14 mini game (Snake, 2048, Space Invaders, Minesweeper, dan lainnya) yang dibuat dengan HTML, Tailwind CSS, dan JavaScript murni tanpa framework. Tiap game punya kabinetnya sendiri dengan skor tertinggi yang disimpan di browser.",
      en: "INSERTCOIN is a retro arcade hub with 14 mini games (Snake, 2048, Space Invaders, Minesweeper, and more) built with plain HTML, Tailwind CSS, and JavaScript, no framework. Each game gets its own cabinet, and high scores are saved in the browser."
    },
    keyFeatures: {
      id: [
        "14 mini game: Snake, 2048, Space Invaders, Breakout, Minesweeper, Connect Four, Memory Match, dan lainnya",
        "Skor tertinggi tiap game, disimpan di browser",
        "Tampilan arcade retro dengan font pixel",
        "Kontrol keyboard di desktop, serta D-pad dan swipe di layar sentuh"
      ],
      en: [
        "14 mini games: Snake, 2048, Space Invaders, Breakout, Minesweeper, Connect Four, Memory Match, and more",
        "A saved high score for each game, stored in the browser",
        "Retro arcade look with a pixel font",
        "Keyboard controls on desktop, plus a D-pad and swipe on touch screens"
      ]
    },
    github: "https://github.com/lioneljevoon12/Game-Hub",
    demo: null,
    image: "assets/img/portfolio/insertcoin.webp"
  },
  {
    id: "weatherapipi",
    title: "WeatherAPIPI — Live Weather Forecast",
    category: "mobile",
    categoryLabel: { id: "Aplikasi Mobile & Web", en: "Mobile & Web Ecosystem" },
    context: "personal",
    contextLabel: { id: "Fullstack Mobile", en: "Fullstack Mobile" },
    award: null,
    status: null,
    tech: ["Flutter (Dart)", "Laravel (PHP Backend)", "OpenWeather API", "REST API"],
    tags: ["Mobile", "Flutter", "Dart", "Laravel", "PHP", "REST API"],
    summary: {
      id: "Aplikasi prakiraan cuaca real-time dengan klien mobile Flutter dan backend Laravel.",
      en: "Real-time weather forecast application with a Flutter mobile client and Laravel backend API."
    },
    description: {
      id: "WeatherAPIPI terdiri dari aplikasi mobile Flutter (Dart) dan backend Laravel (PHP) yang menyimpan cache data cuaca dari OpenWeather API. Aplikasi menampilkan prakiraan per jam, indeks atmosfer, dan lokasi yang terdeteksi otomatis.",
      en: "WeatherAPIPI pairs an intuitive Flutter (Dart) mobile app with a Laravel (PHP) backend service caching OpenWeather API responses. Displays hourly weather timelines, atmospheric indexes, and automatic GPS geolocation."
    },
    keyFeatures: {
      id: [
        "Aplikasi mobile lintas platform dengan Flutter dan Dart",
        "Backend Laravel (PHP) untuk cache API dan pengaturan konfigurasi",
        "Prakiraan per jam dan proyeksi 7 hari ke depan",
        "Data lengkap: kelembapan, tekanan udara, indeks UV, dan arah angin"
      ],
      en: [
        "Cross-platform mobile application built with Flutter & Dart",
        "Laravel (PHP) backend service for API caching and request throttling",
        "Hourly weather timeline and comprehensive 7-day forecast projections",
        "Metric cards: humidity, atmospheric pressure, UV index, and wind speeds"
      ]
    },
    github: "https://github.com/lioneljevoon12/WeatherAPIPI",
    demo: null,
    image: "assets/img/portfolio/portfolio-6.webp"
  },
  {
    id: "iknownotes",
    title: "IKnowNotes — Native Android Note App",
    category: "mobile",
    categoryLabel: { id: "Aplikasi Mobile", en: "Mobile Application" },
    context: "personal",
    contextLabel: { id: "Mobile & Backend", en: "Mobile & Backend" },
    award: null,
    status: null,
    tech: ["Android (Kotlin)", "Python (Django Backend)", "SQLite", "REST API"],
    tags: ["Mobile", "Android", "Kotlin", "Python", "Django", "SQLite", "Productivity"],
    summary: {
      id: "Aplikasi catatan Android native (Kotlin) dengan backend REST API Python Django.",
      en: "Native Android note-taking app (Kotlin) with a Python Django REST API backend."
    },
    description: {
      id: "IKnowNotes adalah aplikasi catatan yang terdiri dari aplikasi Android native berbasis Kotlin dan backend REST API Python Django. Pengguna login dengan akun masing-masing, lalu mengelompokkan catatan ke dalam folder, menyematkan, mengarsipkan, atau membuangnya ke sampah.",
      en: "IKnowNotes is a note-taking app made of a native Android app written in Kotlin and a Python Django REST API backend. Users sign in with their own accounts, then organize notes into folders, pin them, archive them, or move them to the trash."
    },
    keyFeatures: {
      id: [
        "Aplikasi Android native yang ditulis dengan Kotlin",
        "Backend REST API Python Django dengan autentikasi token",
        "Catatan berwarna dengan pencarian dan pengelompokan per folder",
        "Sematkan, arsipkan, dan hapus catatan, serta bagikan lewat menu share"
      ],
      en: [
        "Native Android app written in Kotlin",
        "Python Django REST API backend with token authentication",
        "Color-coded notes with search and folder grouping",
        "Pin, archive, and delete notes, and share them through the share menu"
      ]
    },
    github: "https://github.com/lioneljevoon12/IKnowNotes",
    demo: null,
    image: "assets/img/portfolio/iknownotes.webp"
  },
  {
    id: "ping-game",
    title: "PING! — Cozy Network Simulation & Logic Puzzle Game",
    category: "mobile",
    categoryLabel: { id: "Game Mobile & Edukasi", en: "Mobile & Edu Game" },
    context: "personal",
    contextLabel: { id: "Game Development", en: "Game Development" },
    award: null,
    status: null,
    tech: ["Godot Engine 4", "GDScript", "Android APK", "AudioStreamGenerator", "Computer Networking"],
    tags: ["Mobile", "Desktop", "Game", "Godot", "GDScript", "Simulation", "Puzzle", "Education", "Computer Networks", "SDGs"],
    summary: {
      id: "Game edukasi 2D bertema jaringan komputer dengan visual kawaii yang cozy, puzzle logika berbatas waktu, dan simulasi jaringan.",
      en: "A 2D cozy kawaii doodle educational game simulating computer networking concepts through time-attack logic puzzles."
    },
    description: {
      id: "PING! adalah game puzzle dan simulasi 2D bertema jaringan komputer, dibuat dengan Godot Engine 4 (GDScript) untuk Android dan PC. Game ini mendukung SDGs Goal 4 (Pendidikan Berkualitas): materi jaringan yang abstrak, seperti pengkabelan UTP T568A/B, subnetting IPv4 CIDR, routing, 7 lapisan OSI, dan TCP 3-way handshake, diubah jadi gameplay yang hangat dan ramah pemula, dengan perangkat jaringan yang digambarkan seperti karakter.",
      en: "PING! is an educational 2D simulation and logic puzzle game themed around computer networking, engineered with Godot Engine 4.x (GDScript) for Android and PC. Championing SDGs Goal 4 (Quality Education), it transforms complex networking concepts (UTP T568A/B cable crimping, IPv4 CIDR subnetting, dynamic routing, 7 OSI layers, and TCP 3-way handshakes) into warm, accessible, kawaii doodle gameplay with responsive device personifications."
    },
    keyFeatures: {
      id: [
        "5 stage materi jaringan: Physical Layer (kabel Straight/Cross, pin RJ45 T568A/B), Addressing (IPv4 dan ARP), Subnetting CIDR, Topologi (Star/Ring/Mesh), sampai Transport Layer dan OSI 7 Layer",
        "Eksplorasi top-down: teknisi digerakkan dengan D-pad virtual atau WASD, dan balon interaksi membuka minigame untuk memperbaiki perangkat",
        "Tantangan berbatas waktu dengan rating 1 sampai 3 bintang dan 3 nyawa, tanpa efek gagal yang menyebalkan (karakter cuma pusing secara komikal)",
        "Buku panduan di dalam game yang memuat standar TIA/EIA 568A/B, kelas alamat IP, dan diagram topologi jaringan",
        "Audio sintesis prosedural yang dibuat langsung dengan AudioStreamGenerator di GDScript, dengan ekspor ke Android (APK) dan Windows"
      ],
      en: [
        "5-Stage Networking Content: Encompasses Physical Layer (Straight/Cross sorting, RJ45 crimping), Addressing (IPv4 & ARP), CIDR Subnetting, Topologies (Star/Ring/Mesh), and Transport/OSI 7 Layers",
        "Top-Down Exploration & Contextual Raycast: Intuitive technician navigation via Virtual D-Pad / WASD triggering contextual minigames on affected hardware",
        "Time-Attack & Star Rating: Dynamic countdown puzzles with 1-3 star evaluations and a gentle 3-HP system featuring comical screen bounces instead of harsh fail states",
        "Interactive In-Game Guidebook: On-demand animated manual detailing TIA/EIA 568A/B wiring, IP address classes, and networking topology diagrams",
        "Procedural Audio Synthesis: Real-time GDScript AudioStreamGenerator synthesizer engine paired with a multiplatform export pipeline (Android APK & Windows PC)"
      ]
    },
    github: "https://github.com/lioneljevoon12/PING-",
    demo: null,
    image: "assets/img/portfolio/ping.webp"
  },
  {
    id: "imstructified",
    title: "IMStructified — Data Structures & Algorithm Visualizer",
    category: "desktop",
    categoryLabel: { id: "Software Desktop", en: "Desktop Software" },
    context: "personal",
    contextLabel: { id: "Struktur Data & Algoritma", en: "Data Structures & Algorithms" },
    award: null,
    status: null,
    tech: ["Python", "PySide6 (Qt)", "Data Structures", "Algorithm Visualization", "OOP"],
    tags: ["Desktop & CLI", "Python", "PySide6", "Qt", "Data Structures", "Algorithms", "Visualization"],
    summary: {
      id: "Aplikasi desktop PySide6 dengan 10 modul yang memvisualisasikan struktur data, algoritma sorting, pohon, antrean, rekursi, dan simulasi.",
      en: "PySide6 desktop app with 10 modules that visualize data structures, sorting algorithms, trees, queues, recursion, and simulations."
    },
    description: {
      id: "IMStructified adalah aplikasi desktop bertema gelap yang dibuat dengan Python dan PySide6 (Qt). Isinya sepuluh modul interaktif: sorting suite, binary tree dan expression tree, lima simulasi antrean, rekursi dan backtracking, labirin DFS, linked list dengan kalkulator BigInteger, aplikasi catatan multi-struktur, Conway's Game of Life, serta hash map dan set. Setiap modul punya animasi langkah demi langkah dengan kontrol putar, langkah, ulang, dan kecepatan. Semuanya dibangun di atas satu base visualizer dan router halaman QStackedWidget.",
      en: "IMStructified is a dark-themed desktop app built with Python and PySide6 (Qt) that brings together ten interactive modules: a sorting suite, binary and expression trees, five queue simulations, recursion and backtracking, a DFS maze solver, a linked list with a BigInteger calculator, a multi-structure note app, Conway's Game of Life, and hash maps and sets. Every module offers step-by-step animation with play, step, reset, and speed controls, built on a shared base visualizer and a QStackedWidget page router."
    },
    keyFeatures: {
      id: [
        "Sorting suite: merge sort, penghitung inversi, merge 3-way, binary search, dan sort klasik dengan animasi bar chart",
        "Expression tree: ekspresi infix diubah jadi pohon biner, dievaluasi, lalu ditelusuri secara inorder, preorder, dan postorder",
        "Lima simulasi antrean: printer spooler, hot potato, triase IGD, BFS graf 2D, dan runway bandara",
        "N-Queens, Knight's Tour (heuristik Warnsdorff), knapsack 0/1, dan penyelesai labirin 2D dengan stack DFS",
        "Linked list dengan kalkulator BigInteger, aplikasi catatan multi-linked-list, Game of Life, serta hash map dan set"
      ],
      en: [
        "Sorting suite: merge sort, inversion counter, 3-way merge, binary search, and classic sorts with animated bar charts",
        "Expression tree: infix expressions turned into binary trees, evaluated, and traversed in-order, pre-order, and post-order",
        "Five queue simulations: printer spooler, hot potato, ER triage, 2D graph BFS, and airport runway scheduling",
        "N-Queens, Knight's Tour (Warnsdorff heuristic), 0/1 knapsack, and a 2D maze solver using a DFS stack",
        "Linked list with a BigInteger calculator, a multi-linked-list note app, Game of Life, and hash maps and sets"
      ]
    },
    github: "https://github.com/lioneljevoon12/Struktur-Data-",
    demo: null,
    image: "assets/img/portfolio/imstructified.webp"
  },
  {
    id: "apotekers",
    title: "Apotekers — Pharmacy Management System",
    category: "desktop",
    categoryLabel: { id: "Software Desktop", en: "Desktop Software" },
    context: "business",
    contextLabel: { id: "Desktop POS", en: "Desktop POS" },
    award: null,
    status: null,
    tech: ["C#", ".NET (Windows Forms)", "SQL Server", "Crystal Reports"],
    tags: ["Desktop & CLI", "C#", ".NET", "SQL Server", "Desktop POS", "Business"],
    summary: {
      id: "Aplikasi desktop kasir dan inventaris apotek dengan peringatan obat kedaluwarsa otomatis.",
      en: "Desktop pharmacy POS and inventory management suite with automated medicine expiration alerts."
    },
    description: {
      id: "Aplikasi desktop native yang dibuat dengan C# dan .NET Windows Forms untuk operasional harian apotek. Fiturnya pencatatan batch obat, tanggal kedaluwarsa, resep dokter, transaksi kasir, dan integrasi SQL Server.",
      en: "Native Windows desktop software developed in C# and .NET Windows Forms to manage daily pharmacy retail operations. Encompasses batch tracking, expiration date warnings, doctor prescription management, cashier checkouts, and SQL Server integration."
    },
    keyFeatures: {
      id: [
        "Dibuat native dengan C# dan .NET Windows Forms",
        "Peringatan untuk obat yang mendekati tanggal kedaluwarsa",
        "Pencatatan obat resep dan obat bebas, termasuk kalkulasi racikan",
        "Cetak struk kasir dan faktur penjualan otomatis"
      ],
      en: [
        "Natively built with C# and the .NET Windows Forms framework",
        "Automated alerts for pharmaceuticals nearing their expiration dates",
        "Prescription vs over-the-counter medicine categorization with dosage notes",
        "Direct thermal receipt printing and automated sales invoicing"
      ]
    },
    github: "https://github.com/lioneljevoon12/Project-Personal/tree/main/C%23/Apotek%20Desktop",
    demo: null,
    image: "assets/img/portfolio/portfolio-4.webp"
  },
  {
    id: "warrantiq",
    title: "Warrantiq — Warranty & Receipt Vault",
    category: "mobile",
    categoryLabel: { id: "Aplikasi Mobile", en: "Mobile Application" },
    context: "personal",
    contextLabel: { id: "Utilitas Pribadi", en: "Personal Utility" },
    award: null,
    status: null,
    tech: ["Flutter (Dart)", "Riverpod", "SQLite (sqflite)", "Local Notifications", "fl_chart", "Clean Architecture"],
    tags: ["Mobile", "Flutter", "Dart", "Riverpod", "SQLite", "Offline-First", "Productivity"],
    summary: {
      id: "Aplikasi mobile offline-first untuk menyimpan struk dan melacak masa garansi barang, dengan pengingat otomatis.",
      en: "Offline-first mobile app to store receipts and track product warranty periods with automatic expiry reminders."
    },
    description: {
      id: "Warrantiq adalah brankas digital untuk struk belanja dan garansi barang yang berjalan sepenuhnya offline. Dibuat dengan Flutter (Dart), arsitektur berlapis (domain, data, presentation), Riverpod untuk state management, dan SQLite sebagai penyimpanan lokal. Pengguna bisa mencatat pembelian beserta foto struk, memantau sisa masa garansi, dan mendapat notifikasi sebelum garansi habis.",
      en: "Warrantiq is a fully offline digital vault for purchase receipts and product warranties. Built with Flutter (Dart) on a layered architecture (domain, data, presentation), Riverpod state management, and local SQLite storage. Users log purchases with receipt photo attachments, monitor remaining warranty time, and get notified before a warranty expires."
    },
    keyFeatures: {
      id: [
        "Pencatatan pembelian dengan kategori, lampiran foto atau berkas struk, dan hitung masa garansi otomatis",
        "Dashboard ringkasan garansi, daftar garansi yang segera habis, dan grafik analitik pengeluaran",
        "Notifikasi lokal sebelum garansi berakhir",
        "Kunci aplikasi dengan PIN dan biometrik, serta backup dan restore data",
        "Dua bahasa (Indonesia dan Inggris)"
      ],
      en: [
        "Purchase logging with categories, photo/file receipt attachments, and automatic warranty-period calculation",
        "Dashboard summary, expiring-soon carousel, and spending analytics charts",
        "Local notifications reminding users before a warranty ends",
        "PIN and biometric app lock, plus data backup and restore",
        "Bilingual interface (Indonesian and English)"
      ]
    },
    github: null,
    demo: null,
    image: "assets/img/portfolio/warrantiq.webp"
  },
  {
    id: "hoppy-jumpers",
    title: "Hoppy Jumpers — Arcade Platformer Game",
    category: "desktop",
    categoryLabel: { id: "Game Desktop", en: "Desktop Game" },
    context: "personal",
    contextLabel: { id: "Game Development", en: "Game Development" },
    award: null,
    status: null,
    tech: ["Python", "Pygame", "OOP", "Parallax Scrolling", "Particle System"],
    tags: ["Desktop & CLI", "Python", "Pygame", "Game Dev", "OOP", "Platformer"],
    summary: {
      id: "Game platformer arcade 2D widescreen dengan Python Pygame: 3 level, power-up, dan berbagai musuh.",
      en: "Widescreen 2D arcade platformer built with Python Pygame featuring 3 levels, power-ups, and a varied enemy roster."
    },
    description: {
      id: "Hoppy Jumpers adalah game platformer arcade horizontal 1280x720 yang dibuat dengan Python dan Pygame, memakai aset Kenney Jumper Pack. Kodenya disusun secara OOP dalam modul core (game, level manager, particles, score manager) dan entities (player, enemy, item, platform), lengkap dengan dokumentasi class diagram.",
      en: "Hoppy Jumpers is a 1280x720 horizontal arcade platformer built with Python and Pygame using the Kenney Jumper Pack assets. The code is organised object-orientedly into core modules (game, level manager, particles, score manager) and entities (player, enemy, item, platform), documented with a class diagram."
    },
    keyFeatures: {
      id: [
        "3 level bertema (Grassland, Desert Dunes, Snow & Sky Peak) dengan menu pilih level",
        "Kamera 2D yang mengikuti pemain dan latar parallax 4 lapis",
        "Power-up: sayap double-jump, roket jetpack, perisai gelembung, wortel emas, dan nyawa tambahan",
        "Musuh dengan perilaku berbeda-beda, plus sistem partikel untuk ledakan, api, dan asap",
        "Arsitektur OOP modular dengan dokumentasi class diagram"
      ],
      en: [
        "3 themed levels (Grassland, Desert Dunes, Snow & Sky Peak) with a stage select menu",
        "2D tracking camera and 4-layer parallax backgrounds",
        "Power-ups: double-jump wings, jetpack rocket, bubble shield, golden carrot, and extra lives",
        "Varied enemy types with distinct behaviors and a particle system for explosions, flames, and smoke",
        "Modular OOP architecture documented with a class diagram"
      ]
    },
    github: null,
    demo: null,
    image: "assets/img/portfolio/hoppy-jumpers.webp"
  },
  {
    id: "alokasi-kos",
    title: "Alokasi Uang — Allowance Allocation Expert System",
    category: "web",
    categoryLabel: { id: "Aplikasi Web", en: "Web Application" },
    context: "personal",
    contextLabel: { id: "Sistem Pakar & AI (Tim)", en: "Expert System & AI (Team)" },
    award: null,
    status: null,
    tech: ["Laravel (PHP)", "Python", "Naive Bayes", "MySQL", "Tailwind CSS", "Chart.js", "Google OAuth"],
    tags: ["Website", "Laravel", "PHP", "Python", "AI", "Expert System", "Naive Bayes", "Forward Chaining", "Team"],
    summary: {
      id: "Sistem pakar berbasis web yang membagi saldo anak kos ke kebutuhan primer, sekunder, dan tersier lengkap dengan penjelasan tiap langkah.",
      en: "Web-based expert system that splits a student's balance into primary, secondary, and tertiary needs, with a step-by-step explanation."
    },
    description: {
      id: "Alokasi Uang adalah sistem pakar pembagi uang harian anak kos yang dikerjakan bersama tim. Pengguna mengisi saldo dan sisa hari sampai uang masuk lagi, lalu sistem menentukan pembagiannya ke tiga pos kebutuhan (primer, sekunder, tersier) beserta alasannya. Websitenya memakai Laravel, Tailwind CSS, dan Chart.js, sedangkan mesin Naive Bayes-nya berjalan di Python dengan MySQL untuk model dan riwayat. Ambang kategori berasal dari survei anak kos, dan data latih sintetis diberi label jelas di halaman Model. Pendekatan forward chaining dan fuzzy Sugeno juga sempat dicoba lewat prototipe Python.",
      en: "Alokasi Uang is a team-built expert system that splits a boarding student's daily money. Users enter their balance and the days left until their next income, and the system picks an allocation profile across three need categories (primary, secondary, tertiary) together with the reasoning. The website is built with Laravel, Tailwind CSS, and Chart.js, while the Naive Bayes engine runs in Python with the model and history stored in MySQL. Category thresholds come from a survey of boarding students, and the synthetic part of the training data is clearly labelled on the Model page. Forward chaining and fuzzy Sugeno approaches were also explored in a Python prototype."
    },
    keyFeatures: {
      id: [
        "Konsultasi cepat: isi saldo dan sisa hari (format seperti \"Rp 500.000\" juga diterima), hasilnya langsung muncul beserta penjelasannya",
        "Mesin Naive Bayes yang menghitung peluang tiap profil pembagian dari data latih",
        "Halaman Model yang terbuka: aturan, ambang kategori, dan asal data latih (survei atau sintetis)",
        "Riwayat konsultasi dengan statistik dan grafik, serta akun dengan login Google",
        "Halaman admin berisi ringkasan data dan ekspor ke Excel"
      ],
      en: [
        "Quick consultation: enter balance and remaining days (inputs like \"Rp 500.000\" are accepted) and get the result with its explanation",
        "Naive Bayes engine computing the probability of each allocation profile from training data",
        "Transparent Model page: rules, category thresholds, and the source of the training data (survey or synthetic)",
        "Consultation history with statistics and charts, plus user accounts with Google sign-in",
        "Admin page with data overview and Excel export"
      ]
    },
    github: "https://github.com/FadhillahM-N-H/sistem_pakar_fw",
    demo: null,
    image: "assets/img/portfolio/alokasi-kos.webp"
  },
  {
    id: "masakin",
    title: "Masakin — Offline Indonesian Recipe App",
    category: "mobile",
    categoryLabel: { id: "Aplikasi Mobile", en: "Mobile Application" },
    context: "personal",
    contextLabel: { id: "Android Native", en: "Native Android" },
    award: null,
    status: null,
    tech: ["Kotlin", "Jetpack Compose", "Material 3", "Room (SQLite)", "Coroutines & Flow", "CameraX", "ML Kit"],
    tags: ["Mobile", "Android", "Kotlin", "Jetpack Compose", "Room", "MVVM", "Offline-First", "ML Kit"],
    summary: {
      id: "Aplikasi resep masakan Indonesia offline untuk Android: masukkan bahan yang ada di kulkas, lalu lihat resep yang bisa langsung dimasak.",
      en: "Offline-first Indonesian recipe app for Android: enter what is in your fridge and get recipes you can cook right now."
    },
    description: {
      id: "Masakin adalah aplikasi resep masakan Indonesia untuk Android yang jalan sepenuhnya offline, tanpa akun dan tanpa backend. Pembedanya: pengguna memasukkan bahan yang ada di kulkas, lalu Masakin merekomendasikan resep yang bisa dimasak, diurutkan dari bahan yang paling lengkap. Dibuat dengan Kotlin, Jetpack Compose, dan Material 3, dengan arsitektur MVVM (Room, Repository, ViewModel, Composable) dan 40 resep dalam 4 kategori. Aplikasi ini tidak meminta izin internet, hanya getar dan kamera untuk fitur pindai bahan.",
      en: "Masakin is an Indonesian recipe app for Android that runs fully offline, with no account and no backend. Its twist: users enter the ingredients in their fridge and Masakin recommends recipes they can cook, ranked by how complete the ingredients are. Built with native Kotlin, Jetpack Compose and Material 3, an MVVM architecture with unidirectional data flow (Room, Repository, ViewModel, Composable), and 40 recipes across 4 categories. The app asks for no internet permission, only vibration and the camera for the ingredient scan feature."
    },
    keyFeatures: {
      id: [
        "Kulkas pintar: input bahan dengan autocomplete, resep yang cocok tampil dengan persentase kecocokan dan bisa disaring (siap masak, kurang maksimal 1 atau 2 bahan)",
        "Detail resep dengan skala porsi 1 sampai 20 dan konversi satuan ke metrik (sdm, sdt, cup menjadi g atau ml)",
        "Mode masak: satu langkah per layar, layar tetap menyala, sampai 5 timer paralel, dan pindah langkah lewat tombol volume atau lambaian tangan di sensor jarak",
        "Daftar belanja yang otomatis menggabungkan bahan dari beberapa resep, plus saran pengganti bahan dan acak resep",
        "Pindai bahan (eksperimental) dengan CameraX dan ML Kit yang jalan offline, serta filter resep berdasarkan daerah, tingkat kesulitan, pedas, dan teknik masak"
      ],
      en: [
        "Smart fridge: ingredient input with autocomplete, matching recipes shown with a match percentage and filterable (ready to cook, at most 1 or 2 missing)",
        "Recipe detail with 1-20 portion scaling and original-to-metric unit conversion (tbsp, tsp, cups to g or ml)",
        "Cooking mode: one step per screen, screen kept awake, up to 5 parallel timers, volume keys and a hand wave over the proximity sensor to change steps",
        "Shopping list that merges ingredients from several recipes automatically, plus ingredient substitution suggestions and a random recipe pick",
        "Experimental ingredient scan with CameraX and on-device ML Kit, and recipe filters by region, difficulty, spice level, and cooking technique"
      ]
    },
    github: "https://github.com/lioneljevoon12/Masakin",
    demo: null,
    image: "assets/img/portfolio/masakin.webp"
  },
  {
    id: "pilahin",
    title: "PilahIn — AI Waste Sorting Assistant",
    category: "mobile",
    categoryLabel: { id: "Aplikasi Mobile", en: "Mobile Application" },
    context: "personal",
    contextLabel: { id: "AI & Keberlanjutan", en: "AI & Sustainability" },
    award: null,
    status: null,
    tech: ["Flutter (Dart)", "Riverpod", "Node.js (Express)", "Gemini AI", "React", "TypeScript"],
    tags: ["Mobile", "Flutter", "Node.js", "Express", "Gemini", "AI", "Sustainability", "SDGs"],
    summary: {
      id: "Foto sampahmu, lalu AI menentukan kategorinya, cara membuangnya, ide daur ulang, dan perkiraan nilainya dalam rupiah.",
      en: "Snap your waste and AI tells you its category, how to dispose of it, upcycling ideas, and an estimated rupiah value."
    },
    description: {
      id: "PilahIn membantu orang Indonesia memilah sampah. Pengguna memotret sampah atau mengetik deskripsinya, lalu Gemini mengenali bendanya, menentukan kategorinya (organik, anorganik, B3, residu), dan memberi langkah membuangnya dengan benar. Aplikasi Android-nya dibuat dengan Flutter dan Riverpod, sedangkan seluruh logika AI (prompt, skema respons, validasi, dan harga) ada di server Node.js Express, jadi klien tidak memegang kunci API. Foto tidak disimpan: server hanya meneruskannya ke Gemini lalu membuangnya. Proyek ini mendukung SDG 11 dan 12.",
      en: "PilahIn helps people in Indonesia sort their waste. Users snap a photo or type a description, then Gemini identifies the item, decides its category (organic, inorganic, hazardous, residual), and gives correct disposal steps. The Android app is built with Flutter and Riverpod, while all AI logic (prompts, response schema, validation, and pricing) lives on a Node.js Express server so the client holds no API keys. Photos are never stored: the server only forwards them to Gemini and discards them. The project supports SDG 11 and 12."
    },
    keyFeatures: {
      id: [
        "Klasifikasi sampah dari foto atau teks ke organik, anorganik, B3, dan residu, lengkap dengan tingkat keyakinan dan langkah membuang",
        "Baca kemasan: kode daur ulang resin dan jenis bahan, plus ide kreasi dari barang bekas",
        "Satu pertanyaan lanjutan kalau kondisi benda tidak terlihat di foto, misalnya botol masih berisi atau sudah kosong",
        "Perkiraan nilai per kg dalam rupiah dari harga bank sampah di tiap kota, lengkap dengan sumbernya",
        "Audit isi tong sampah: satu foto kantong menghasilkan daftar benda dan penanda benda yang salah tempat, dengan peringatan khusus limbah B3",
        "Riwayat lokal dengan streak dan statistik per kategori; foto tidak pernah disimpan"
      ],
      en: [
        "Waste classification from a photo or text into organic, inorganic, hazardous, and residual, with a confidence level and disposal steps",
        "Packaging reader: resin recycling code and material, plus upcycling ideas from used items",
        "One-round follow-up question when an item's condition is not visible, such as a bottle still holding liquid",
        "Estimated rupiah value per kg from per-city waste bank prices, with sources",
        "Bin audit: one photo of a bag yields a list of items and flags the misplaced ones, with a dedicated hazardous-waste warning",
        "Local history with streaks and per-category stats; photos are never stored"
      ]
    },
    github: "https://github.com/lioneljevoon12/PilahIn",
    demo: null,
    image: "assets/img/portfolio/pilahin.webp"
  },
  {
    id: "tracelag",
    title: "TraceLag — Explainable Android Lag Diagnostics",
    category: "mobile",
    categoryLabel: { id: "Aplikasi Mobile", en: "Mobile Application" },
    context: "personal",
    contextLabel: { id: "Sistem Pakar & AI", en: "Expert System & AI" },
    award: null,
    status: null,
    tech: ["Kotlin", "Jetpack Compose", "Material 3", "Fuzzy Sugeno", "Certainty Factor", "OkHttp", "Kotlinx Serialization"],
    tags: ["Mobile", "Android", "Kotlin", "Jetpack Compose", "AI", "Expert System", "Fuzzy Sugeno", "Certainty Factor", "Offline-First"],
    summary: {
      id: "Aplikasi Android offline-first untuk mendiagnosis penyebab HP lemot dengan Fuzzy Sugeno, Certainty Factor, dan panel Trace yang menjelaskan alur perhitungannya.",
      en: "Offline-first Android app that diagnoses why a phone lags using Fuzzy Sugeno, Certainty Factor, and a Trace panel explaining every step of the score."
    },
    description: {
      id: "TraceLag adalah aplikasi Android native (Kotlin, Jetpack Compose, Material 3) untuk mendiagnosis penyebab HP Android 10+ terasa lemot akibat masalah software atau pola penggunaan. Aplikasi membaca telemetri lokal (sisa penyimpanan, pemakaian RAM, suhu dan level baterai) lalu menggabungkannya dengan 24 gejala dan 8 diagnosis lewat mesin Fuzzy Sugeno serta Certainty Factor yang berjalan lokal. Pengguna bisa menulis keluhan bebas (diterjemahkan oleh LLM ke chip gejala yang wajib ditinjau ulang, dengan fallback ekstraktor kata kunci offline) atau memilih gejala manual 100% offline. Hasilnya disertai solusi generik Android 10+ tanpa trik RAM booster dan panel Trace Penalaran yang membuka semua angka perhitungannya.",
      en: "TraceLag is a native Android app (Kotlin, Jetpack Compose, Material 3) that diagnoses why an Android 10+ phone feels slow due to software or usage patterns. It reads local telemetry (free storage, RAM usage, battery temperature and level) and combines it with 24 symptoms and 8 diagnoses through an on-device Fuzzy Sugeno and Certainty Factor engine. Users can describe the issue in plain Indonesian (translated by an LLM into structured symptom chips they review first, with an offline keyword-extractor fallback) or pick symptoms manually 100% offline. Results show generic Android 10+ fixes without RAM-booster claims, plus a Trace panel exposing the full reasoning breakdown."
    },
    keyFeatures: {
      id: [
        "Auto-scan telemetri lokal (StatFs, ActivityManager, BatteryManager) yang dihitung dengan Fuzzy Sugeno menjadi indeks kesehatan 0–100 (Aman, Waspada, Kritis)",
        "Mesin inferensi lokal berbasis Certainty Factor dengan 24 gejala dan 8 diagnosis, termasuk klarifikasi dinamis saat keyakinan awal masih di bawah 70%",
        "Mode Curhat dengan penerjemah LLM ke chip gejala terstruktur yang wajib ditinjau ulang, penanganan negasi, dan fallback kata kunci offline otomatis",
        "Mode Manual 100% offline, deteksi keluhan hardware di luar domain, serta riwayat diagnosa lokal (maksimal 10 sesi terakhir)",
        "Panel Trace Penalaran transparan berisi skor Fuzzy, derajat keanggotaan, dan kontribusi bobot CF per gejala, lengkap dengan tombol salin laporan"
      ],
      en: [
        "On-device telemetry auto-scan (StatFs, ActivityManager, BatteryManager) scored by Fuzzy Sugeno into a 0–100 health index (Safe, Warning, Critical)",
        "Local Certainty Factor inference engine with 24 symptoms and 8 diagnoses, plus dynamic clarification questions when top confidence is below 70%",
        "Free-text complaint mode translating Indonesian input via an LLM into reviewable symptom chips, with negation handling and an automatic offline keyword fallback",
        "100% offline manual mode, out-of-domain hardware keyword warning, and local diagnosis history (up to the last 10 sessions)",
        "Transparent Trace panel exposing Fuzzy scores, membership degrees, and per-symptom CF contributions, with a one-tap copy report button"
      ]
    },
    github: "https://github.com/lioneljevoon12/TraceLag",
    demo: null,
    image: "assets/img/portfolio/tracelag.webp"
  }
];

// Helper to get project by ID
function getProjectById(id) {
  return PROJECTS_DATA.find(p => p.id === id);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { PROJECTS_DATA, getProjectById };
}
