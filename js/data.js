/* Central content + asset registry. Keep all public media paths here. */
export const ASSET_MANIFEST = {
  ASSET_HERO_PORTRAIT: { status: "READY_TO_ATTACH", path: "assets/images/graduation-gilang.jpg", aspectRatio: "2:3", idealSize: "1200 × 1800 px", formats: ["JPG", "WEBP"], fallback: "Graduation portrait.", note: "Graduation portrait at the Institut Teknologi Sumatera gate; used in the hero section." },
  ASSET_NAV_PROFILE_PHOTO: { status: "READY_TO_ATTACH", path: "assets/images/profile-formal-tie.jpg", aspectRatio: "5:7", idealSize: "640 × 912 px", formats: ["JPG"], fallback: "Formal profile photo in a suit and tie.", note: "Profile portrait cropped from the public degree certificate preview." },
  ASSET_WISUDA_PHOTO: { status: "READY_TO_ATTACH", path: "assets/images/graduation-gilang.jpg", aspectRatio: "2:3", idealSize: "1200 × 1800 px", formats: ["JPG", "WEBP"], fallback: "Warm ivory graduation placeholder.", note: "Graduation portrait supplied by Gilang." },
  ASSET_INTERNSHIP_CERTIFICATE: { status: "READY_TO_ATTACH", path: "assets/images/internship-certificate.png", aspectRatio: "1.414:1", idealSize: "2000 × 1414 px", formats: ["PNG", "JPG", "PDF"], fallback: "Credential card with issuer, role, and period.", note: "SysLab internship certificate, 10 June–9 August 2024." },
  ASSET_PUBLICATION_ACCEPTANCE: { status: "READY_TO_ATTACH", path: "assets/images/publication-acceptance-letter-public.jpg", aspectRatio: "3:4", idealSize: "1200 × 1600 px", formats: ["PNG", "JPG", "PDF"], fallback: "Publication metadata card.", note: "Public-safe acceptance letter for SemNas SainTek Seri III." },
  ASSET_PUBLICATION_PROCEEDINGS: { status: "READY_TO_ATTACH", path: "assets/images/publication-proceedings-page.jpg", aspectRatio: "9:16", idealSize: "1080 × 1920 px", formats: ["JPG", "PNG", "PDF"], fallback: "Publication title and author list.", note: "Proceedings page screenshot supplied." },
  ASSET_MOSQUID_PROJECT_COVER: { status: "READY_TO_ATTACH", path: "assets/images/mosquid-project-cover.jpg", aspectRatio: "16:9", idealSize: "1600 × 900 px", formats: ["JPG"], fallback: "Mosquid Streamlit application preview.", note: "Portfolio cover composed from the Streamlit app screenshot supplied by the user." },
  ASSET_MOSQUID_STREAMLIT_SCREENSHOT: { status: "READY_TO_ATTACH", path: "assets/images/mosquid-streamlit-app.jpg", aspectRatio: "9:16", idealSize: "1080 × 1920 px", formats: ["JPG"], fallback: "Mosquid Streamlit application screenshot.", note: "Screenshot of the live Mosquid Streamlit application supplied by the user; browser chrome cropped." },
  ASSET_WATER_SAMPLING_FIELD: { status: "READY_TO_ATTACH", path: "assets/images/water-sampling-field.jpg", aspectRatio: "4:3", idealSize: "1600 × 1200 px", formats: ["JPG", "WEBP"], fallback: "Fieldwork illustration with sample bottle icon." },
  ASSET_WATER_SAMPLING_FORM: { status: "READY_TO_ATTACH", path: "assets/images/water-sampling-form.jpg", aspectRatio: "4:3", idealSize: "1600 × 1200 px", formats: ["JPG", "PNG", "PDF"], fallback: "Structured data-sheet mockup." },
  ASSET_SYSLAB_BRIEFING: { status: "READY_TO_ATTACH", path: "assets/images/syslab-briefing.png", aspectRatio: "4:3", idealSize: "1600 × 1200 px", formats: ["PNG", "JPG", "WEBP"], fallback: "Internship documentation card." },
  ASSET_PRACTICUM_GROUP: { status: "READY_TO_ATTACH", path: "assets/images/practicum-group.jpg", aspectRatio: "4:3", idealSize: "1600 × 1200 px", formats: ["JPG", "WEBP"], fallback: "Group activity frame with neutral gradient." },
  ASSET_TEAM_MEETING: { status: "READY_TO_ATTACH", path: "assets/images/team-meeting.jpg", aspectRatio: "4:3", idealSize: "1600 × 1200 px", formats: ["JPG", "WEBP"], fallback: "Collaboration scene placeholder." },
  ASSET_PRACTICUM_ADS: { status: "READY_TO_ATTACH", path: "assets/images/practicum-analisis-data-statistika.png", aspectRatio: "4:3", idealSize: "1600 × 1200 px", formats: ["PNG"], fallback: "Statistical Data Analysis laboratory session." },
  ASSET_PRACTICUM_SPATIAL: { status: "READY_TO_ATTACH", path: "assets/images/practicum-analisis-data-spasial.jpeg", aspectRatio: "4:3", idealSize: "1600 × 1200 px", formats: ["JPG"], fallback: "Spatial Data Analysis laboratory session." },
  ASSET_PRACTICUM_ALPRO: { status: "READY_TO_ATTACH", path: "assets/images/practicum-algoritma-pemrograman.png", aspectRatio: "4:3", idealSize: "1600 × 1200 px", formats: ["PNG"], fallback: "Algorithmic Programming laboratory session." },
  ASSET_PRACTICUM_SESSION: { status: "READY_TO_ATTACH", path: "assets/images/practicum-mentoring-session.png", aspectRatio: "4:3", idealSize: "1600 × 1200 px", formats: ["PNG"], fallback: "Practicum mentoring session." },
  ASSET_PRACTICUM_COMSTAT: { status: "READY_TO_ATTACH", path: "assets/images/practicum-komputasi-statistik.jpeg", aspectRatio: "4:3", idealSize: "1600 × 1200 px", formats: ["JPG"], fallback: "Computational Statistics practicum group." },
  ASSET_CERTIFICATE_ANALYTICS_STATISTICS: { status: "READY_TO_ATTACH", path: "assets/images/asprak-analisis-data-statistika-2023-2024.png", aspectRatio: "1.414:1", idealSize: "2000 × 1414 px", formats: ["PNG", "JPG", "PDF"], fallback: "Assistant practicum credential card.", note: "Analisis Data Statistika, Semester Ganjil 2023/2024." },
  ASSET_CERTIFICATE_DATA_STRUCTURES: { status: "READY_TO_ATTACH", path: "assets/images/asprak-struktur-data-2023-2024.png", aspectRatio: "1.414:1", idealSize: "2000 × 1414 px", formats: ["PNG", "JPG", "PDF"], fallback: "Data Structures assistant credential card." },
  ASSET_CERTIFICATE_PROGRAMMING: { status: "READY_TO_ATTACH", path: "assets/images/asprak-algoritma-pemrograman-2024-2025.png", aspectRatio: "1.414:1", idealSize: "2000 × 1414 px", formats: ["PNG", "JPG", "PDF"], fallback: "Programming assistant credential card." },
  ASSET_CERTIFICATE_DATA_MINING: { status: "READY_TO_ATTACH", path: "assets/images/asprak-data-mining-2024-2025.png", aspectRatio: "1.414:1", idealSize: "2000 × 1414 px", formats: ["PNG", "JPG", "PDF"], fallback: "Data Mining assistant credential card." },
  ASSET_CERTIFICATE_SPATIAL_DATA: { status: "READY_TO_ATTACH", path: "assets/images/asprak-analisis-data-spasial-2024-2025.png", aspectRatio: "1.414:1", idealSize: "2000 × 1414 px", formats: ["PNG", "JPG", "PDF"], fallback: "Spatial Data Analysis credential card." },
  ASSET_CERTIFICATE_DEEP_LEARNING: { status: "READY_TO_ATTACH", path: "assets/images/asprak-deep-learning-2025-2026.png", aspectRatio: "1.414:1", idealSize: "2000 × 1414 px", formats: ["PNG", "JPG", "PDF"], fallback: "Deep Learning assistant credential card." },
  ASSET_CERTIFICATE_STATISTICS: { status: "READY_TO_ATTACH", path: "assets/images/asprak-komputasi-statistik-2024-2025-v2.png", aspectRatio: "1.414:1", idealSize: "2000 × 1414 px", formats: ["PNG"], fallback: "Computational Statistics practicum assistant certificate.", note: "Official Faculty of Science certificate for SD3103 Komputasi Statistik, Odd Semester 2024/2025." },
  ASSET_CERTIFICATE_HMSD_INTERNAL: { status: "READY_TO_ATTACH", path: "assets/images/sertifikat-staf-internal-hmsd-2023-2024.png", aspectRatio: "1.414:1", idealSize: "2000 × 1414 px", formats: ["PNG", "JPG"], fallback: "HMSD Internal Division staff certificate, 2023/2024." },
  ASSET_INCITE_SCORE_PUBLIC: { status: "READY_TO_ATTACH", path: "assets/images/incite-score-report-public.png", aspectRatio: "1.414:1", idealSize: "2000 × 1414 px", formats: ["PNG"], fallback: "Credential card showing the official InciTe total score.", note: "Public-safe ITERA English Proficiency Test (InciTe) score report." },
  ASSET_DEGREE_CERTIFICATE_PUBLIC: { status: "READY_TO_ATTACH", path: "assets/images/degree-certificate-public.jpg", aspectRatio: "1.414:1", idealSize: "2000 × 1414 px", formats: ["JPG", "PNG", "PDF"], fallback: "Education card: Sarjana Sains Data, ITERA, 2026.", note: "Public-safe diploma preview; personal administrative details are masked." },
  ASSET_BERTOPIC_TOPIC_MAP: { status: "READY_TO_ATTACH", path: "assets/images/bertopic-pipeline.png", aspectRatio: "645:369", idealSize: "1920 × 1100 px", formats: ["PNG"], fallback: "BERTopic methodology pipeline.", note: "User-supplied pipeline diagram: SBERT → UMAP → HDBSCAN → CountVectorizer → c-TF-IDF." },
  ASSET_BERTOPIC_PIPELINE: { status: "READY_TO_ATTACH", path: "assets/images/bertopic-pipeline.png", aspectRatio: "645:369", idealSize: "1920 × 1100 px", formats: ["PNG"], fallback: "BERTopic methodology pipeline." },
  ASSET_BERTOPIC_THESIS_PDF: { status: "READY_TO_ATTACH", path: "assets/documents/bertopic_Final.pdf", aspectRatio: "N/A", idealSize: "PDF · 173 pages", formats: ["PDF"], fallback: "Full BERTopic undergraduate thesis." },
  ASSET_MOSQUID_ARTICLE_PDF: { status: "READY_TO_ATTACH", path: "assets/documents/KlasifikasiSuaraNyamuk.pdf", aspectRatio: "N/A", idealSize: "PDF · 8 pages", formats: ["PDF"], fallback: "CNN mosquito sound classification research paper." },
  ASSET_ITERA_CAMPUS: { status: "PENDING_ASSET", path: null, aspectRatio: "16:9", idealSize: "1920 × 1080 px", formats: ["JPG", "WEBP"], fallback: "Campus location card with ITERA label.", note: "Attach a separate campus photograph if available." },
  ASSET_CREATIVE_PHOTO_01: { status: "PENDING_ASSET", path: null, aspectRatio: "4:5", idealSize: "1600 × 2000 px", formats: ["JPG", "WEBP"], fallback: "Editorial photo tile." },
  ASSET_PROJECT_EXTRA_01: { status: "PENDING_ASSET", path: null, aspectRatio: "16:9", idealSize: "1920 × 1080 px", formats: ["PNG", "JPG", "SVG", "PDF"], fallback: "Project card with 'Case study in preparation'." },
  ASSET_PROJECT_EXTRA_02: { status: "PENDING_ASSET", path: null, aspectRatio: "16:9", idealSize: "1920 × 1080 px", formats: ["PNG", "JPG", "SVG", "PDF"], fallback: "Project card with 'Case study in preparation'." },
  ASSET_RESUME_PDF: { status: "PENDING_ASSET", path: null, aspectRatio: "N/A", idealSize: "PDF, 1–2 pages", formats: ["PDF"], fallback: "Hero CTA scrolls to the profile summary." },
  ASSET_TOOL_WEB_STACK: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-web-stack.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG", "WEBP"], fallback: "HTML, CSS, and JavaScript logo." },
  ASSET_TOOL_HTML5: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-html5.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG", "WEBP"], fallback: "HTML5 logo." },
  ASSET_TOOL_PYTHON: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-python.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG", "WEBP"], fallback: "Python logo." },
  ASSET_TOOL_SQL: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-sql.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG", "WEBP"], fallback: "SQL and NewSQL logo." },
  ASSET_TOOL_R: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-r-language.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG"], fallback: "R language logo supplied by the user." },
  ASSET_TOOL_GMAIL: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-gmail.png", aspectRatio: "1:1", idealSize: "240 × 240 px", formats: ["PNG"], fallback: "Gmail logo supplied by the user." },
  ASSET_TOOL_COLAB: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-google-colab.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG"], fallback: "Google Colab logo supplied by the user." },
  ASSET_TOOL_GEE: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-google-earth-engine.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG"], fallback: "Google Earth Engine logo supplied by the user." },
  ASSET_TOOL_QGIS: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-qgis.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG"], fallback: "QGIS logo supplied by the user." },
  ASSET_TOOL_RSTUDIO: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-rstudio.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG"], fallback: "RStudio logo supplied by the user." },
  ASSET_TOOL_EXCEL: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-excel.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG", "WEBP"], fallback: "Microsoft Excel logo." },
  ASSET_TOOL_POWER_BI: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-power-bi.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG", "WEBP"], fallback: "Power BI logo." },
  ASSET_TOOL_TABLEAU: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-tableau.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG", "WEBP"], fallback: "Tableau logo." },
  ASSET_TOOL_VSCODE: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-vscode.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG", "WEBP"], fallback: "Visual Studio Code logo." },
  ASSET_TOOL_WORD: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-word.png", aspectRatio: "3:2", idealSize: "640 × 440 px", formats: ["PNG", "WEBP"], fallback: "Microsoft Word logo." },
  ASSET_TOOL_POWERPOINT: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-powerpoint.png", aspectRatio: "1:1", idealSize: "640 × 640 px", formats: ["PNG"], fallback: "Microsoft PowerPoint logo supplied by the user." },
  ASSET_TOOL_LATEX: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-latex.png", aspectRatio: "1.19:1", idealSize: "640 × 540 px", formats: ["PNG"], fallback: "LaTeX logo supplied by the user." },
  ASSET_TOOL_LOOKER_STUDIO: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-looker-studio.png", aspectRatio: "1.86:1", idealSize: "640 × 344 px", formats: ["PNG"], fallback: "Looker Studio logo supplied by the user." },
  ASSET_TOOL_NOTION: { status: "READY_TO_ATTACH", path: "assets/images/tools/tool-notion.png", aspectRatio: "4:3", idealSize: "640 × 480 px", formats: ["PNG"], fallback: "Notion logo supplied by the user." },
  ASSET_SOCIAL_INSTAGRAM: { status: "READY_TO_ATTACH", path: "assets/images/social/social-instagram.png", aspectRatio: "1:1", idealSize: "240 × 240 px", formats: ["PNG", "WEBP"], fallback: "Instagram logo." },
  ASSET_SOCIAL_LINKEDIN: { status: "READY_TO_ATTACH", path: "assets/images/social/social-linkedin.png", aspectRatio: "1:1", idealSize: "240 × 240 px", formats: ["PNG", "WEBP"], fallback: "LinkedIn logo." },
  ASSET_SOCIAL_WHATSAPP: { status: "READY_TO_ATTACH", path: "assets/images/social/social-whatsapp.png", aspectRatio: "1:1", idealSize: "240 × 240 px", formats: ["PNG", "WEBP"], fallback: "WhatsApp logo." },
  ASSET_ORG_ITERA: { status: "READY_TO_ATTACH", path: "assets/images/organizations/org-itera.png", aspectRatio: "5:3", idealSize: "1000 × 720 px", formats: ["PNG"], fallback: "Institut Teknologi Sumatera logo." },
  ASSET_ORG_SYSLAB: { status: "READY_TO_ATTACH", path: "assets/images/organizations/org-syslab.png", aspectRatio: "5:3", idealSize: "1000 × 720 px", formats: ["PNG"], fallback: "SysLab logo." },
  ASSET_ORG_HMSD: { status: "READY_TO_ATTACH", path: "assets/images/organizations/org-hmsd.png", aspectRatio: "5:3", idealSize: "1000 × 720 px", formats: ["PNG"], fallback: "Himpunan Mahasiswa Sains Data logo." },
  ASSET_HMSD_ACARA: { status: "READY_TO_ATTACH", path: "assets/images/organizations/hmsd-acara1.jpg", aspectRatio: "4:3", idealSize: "1280 × 960 px", formats: ["JPG"], fallback: "Dokumentasi kegiatan HMSD." },
  ASSET_HMSD_DSC: { status: "READY_TO_ATTACH", path: "assets/images/organizations/hmsd-internal-dsc.jpg", aspectRatio: "2:1", idealSize: "1600 × 777 px", formats: ["JPG"], fallback: "Dokumentasi kegiatan internal HMSD." },
  ASSET_HMSD_OLYMPIC: { status: "READY_TO_ATTACH", path: "assets/images/organizations/hmsd-itera-olympic.jpg", aspectRatio: "3:4", idealSize: "960 × 1280 px", formats: ["JPG"], fallback: "Dokumentasi kegiatan HMSD ITERA Olympic." },
  ASSET_HMSD_KADERISASI: { status: "READY_TO_ATTACH", path: "assets/images/organizations/hmsd-kaderisasi.jpg", aspectRatio: "9:16", idealSize: "720 × 1280 px", formats: ["JPG"], fallback: "Dokumentasi kegiatan kaderisasi HMSD." },
  ASSET_HMSD_PEMILIHAN_KETUA: { status: "READY_TO_ATTACH", path: "assets/images/organizations/hmsd-pemilihan-ketua.jpg", aspectRatio: "16:9", idealSize: "1040 × 585 px", formats: ["JPG"], fallback: "Dokumentasi kegiatan HMSD." },
  ASSET_HMSD_RIUH: { status: "READY_TO_ATTACH", path: "assets/images/organizations/hmsd-riuh.jpg", aspectRatio: "4:3", idealSize: "1280 × 960 px", formats: ["JPG"], fallback: "Dokumentasi kegiatan HMSD." },
  ASSET_ORG_SAINS_DATA_2021: { status: "READY_TO_ATTACH", path: "assets/images/organizations/org-sains-data-2021.jpg", aspectRatio: "5:3", idealSize: "1000 × 720 px", formats: ["JPG"], fallback: "Sains Data 2021 logo." }
};

export const CONTACT = {
  email: "mgilangmartiansyah@gmail.com",
  linkedin: "https://www.linkedin.com/in/mgilang-mm/",
  instagram: "https://www.instagram.com/mgilangmartiansyahm/",
  whatsapp: "https://wa.me/6285157725574",
  whatsappNumber: "+62 851-5772-5574",
  instagramHandle: "@mgilangmartiansyah",
  linkedinDisplay: "linkedin.com/in/mgilang-mm",
  location: "Tebet, Jakarta Selatan, Indonesia",
  locationEn: "Tebet, South Jakarta, Indonesia",
  maps: "https://www.google.com/maps/search/?api=1&query=Tebet%2C%20Jakarta%20Selatan%2C%20Indonesia",
  availability: "Terbuka untuk kesempatan magang, proyek, kontrak kerja, dan peluang profesional lainnya."
};

export const EXPERIENCE = [
  {
    type: "Industry",
    period: "10 Jun – 9 Agu 2024",
    logoAssetId: "ASSET_ORG_SYSLAB",
    title: "Analis Data & Staf Entri Data (Magang)",
    photos: [
      { assetId: "ASSET_SYSLAB_BRIEFING", caption: "Briefing laboratorium SysLab", alt: "Dokumentasi briefing selama kegiatan magang di SysLab" },
      { assetId: "ASSET_WATER_SAMPLING_FIELD", caption: "Kegiatan sampling air dan air limbah", alt: "Dokumentasi pengambilan sampel air dan air limbah di lapangan" }
    ],
    organization: "PT SysLab · Bandar Lampung, Indonesia",
    highlights: [
      "Mendukung kegiatan lapangan untuk pengambilan sampel air dan air limbah dengan mendokumentasikan lokasi dan jenis sampel, metode pengambilan, tanggal, waktu, serta pengamatan lapangan menggunakan formulir terstandar.",
      "Mencatat hasil pengukuran kualitas air di lapangan, termasuk pH, oksigen terlarut (DO), konduktivitas, total padatan terlarut (TDS), kekeruhan, suhu, dan salinitas sesuai parameter pada setiap sampel.",
      "Melakukan entri data dan memeriksa kelengkapan serta konsistensi catatan pengambilan sampel; mengorganisasi metadata sampel dan hasil pengukuran untuk mendukung peninjauan laboratorium, pengolahan data, dan laporan teknis."
    ],
    tags: ["Sampling air & air limbah", "Pengumpulan data lapangan", "Entri data", "Validasi data", "Pelaporan teknis"]
  },
  {
    type: "Academic",
    period: "Sep 2025 – Des 2025",
    logoAssetId: "ASSET_ORG_ITERA",
    title: "Asisten Praktikum Deep Learning",
    photos: [{ assetId: "ASSET_PRACTICUM_SESSION", caption: "Sesi praktikum di laboratorium", alt: "Suasana sesi praktikum mahasiswa di laboratorium komputer" }],
    organization: "Program Studi Sains Data · Institut Teknologi Sumatera (ITERA)",
    highlights: [
      "Membimbing dan mengevaluasi lebih dari 60 mahasiswa Sains Data tingkat empat dalam memahami konsep dan arsitektur deep learning, meliputi convolutional neural network (CNN), recurrent neural network (RNN), generative adversarial network (GAN), dan long short-term memory (LSTM); mendukung capaian tingkat keberhasilan mahasiswa sebesar 95%.",
      "Perangkat lunak yang digunakan: Visual Studio Code, Google Colab, Microsoft Word, dan Microsoft Excel."
    ],
    tags: ["CNN", "RNN", "GAN", "LSTM", "Google Colab", "Visual Studio Code"]
  },
  {
    type: "Academic",
    period: "Feb 2025 – Mei 2025",
    logoAssetId: "ASSET_ORG_ITERA",
    title: "Asisten Praktikum Analisis Data Spasial",
    photos: [{ assetId: "ASSET_PRACTICUM_SPATIAL", caption: "Praktikum analisis data spasial", alt: "Suasana praktikum analisis data spasial di laboratorium" }],
    organization: "Program Studi Sains Data · Institut Teknologi Sumatera (ITERA)",
    highlights: [
      "Membimbing lebih dari 50 mahasiswa Sains Data tingkat tiga dalam praktik analisis data spasial, mencakup data raster dan vektor, citra satelit, QGIS dan georeferensi, geoprocessing, Google Earth Engine, analisis menggunakan R dan Python, interpolasi, autokorelasi dan dependensi spasial, klasifikasi, clustering, serta regresi spasial; mendukung capaian tingkat keberhasilan mahasiswa sebesar 95%.",
      "Mendampingi satu kelompok mahasiswa dalam penelitian berjudul Performance Evaluation of Spatial Interpolation Methods for Rainfall Estimation yang dipublikasikan dalam Prosiding Seminar Nasional Sains Data.",
      "Perangkat lunak yang digunakan: QGIS, Google Colab, RStudio, Google Earth Engine, dan Microsoft Excel."
    ],
    tags: ["QGIS", "Google Earth Engine", "R", "Python", "Interpolasi", "Regresi spasial"]
  },
  {
    type: "Academic",
    period: "Agu 2024 – Des 2024",
    logoAssetId: "ASSET_ORG_ITERA",
    title: "Asisten Praktikum Data Mining",
    photos: [{ assetId: "ASSET_PRACTICUM_GROUP", caption: "Dokumentasi kegiatan praktikum", alt: "Dokumentasi kelompok mahasiswa dan asisten praktikum di laboratorium" }],
    organization: "Program Studi Sains Data · Institut Teknologi Sumatera (ITERA)",
    highlights: [
      "Membimbing sekitar 55 mahasiswa dalam memahami konsep data mining dan penerapan tekniknya menggunakan Python.",
      "Merancang dan mengawasi latihan praktikum yang mencakup prapemrosesan data, ekstraksi fitur, dan evaluasi model; menilai proyek serta ujian lisan, dan memberikan pendampingan individual dalam penyelesaian tugas praktikum."
    ],
    tags: ["Python", "Data preprocessing", "Feature extraction", "Model evaluation", "Project assessment"]
  },
  {
    type: "Academic",
    period: "Sep 2024 – Des 2024 · 4 bulan",
    logoAssetId: "ASSET_ORG_ITERA",
    title: "Asisten Praktikum Komputasi Statistik",
    photos: [{ assetId: "ASSET_PRACTICUM_COMSTAT", caption: "Praktikum komputasi statistik", alt: "Dokumentasi kelompok praktikum komputasi statistik" }],
    organization: "Program Studi Sains Data · Institut Teknologi Sumatera (ITERA)",
    highlights: [
      "Membimbing mahasiswa dalam menerapkan metode statistik menggunakan bahasa pemrograman R.",
      "Materi praktikum mencakup regresi linear dan logistik, pengujian hipotesis (t-test dan Chi-Square), serta analisis deret waktu (time series).",
      "Membimbing visualisasi data statistik menggunakan ggplot2 dan base R plotting, serta penggunaan paket tidyverse dan dplyr untuk analisis data.",
      "Memberikan bimbingan dalam penulisan kode dan proses debugging.",
      "Membantu mahasiswa menginterpretasikan hasil analisis statistik agar dapat diterapkan pada penelitian atau studi kasus yang relevan."
    ],
    tags: ["R", "ggplot2", "base R plotting", "tidyverse", "dplyr", "Time series analysis"]
  },
  {
    type: "Academic",
    period: "Sep 2023 – Jan 2024",
    logoAssetId: "ASSET_ORG_ITERA",
    title: "Asisten Praktikum Algoritma Pemrograman (ALPRO)",
    photos: [{ assetId: "ASSET_PRACTICUM_ALPRO", caption: "Praktikum algoritma pemrograman", alt: "Suasana praktikum algoritma pemrograman di laboratorium komputer" }],
    organization: "Program Studi Sains Data · Institut Teknologi Sumatera (ITERA)",
    highlights: [
      "Membimbing 42 mahasiswa dalam memahami konsep dasar algoritma pemrograman serta menyelesaikan tugas dan proyek pemrograman.",
      "Memberikan pendampingan interaktif dan praktik langsung untuk membantu mahasiswa menyelesaikan latihan, memperkuat logika algoritma, dan mengembangkan kemampuan pemecahan masalah."
    ],
    tags: ["Algorithmic thinking", "Programming assignments", "Hands-on mentoring", "Problem-solving"]
  },
  {
    type: "Academic",
    period: "Sep 2023 – Des 2023",
    logoAssetId: "ASSET_ORG_ITERA",
    title: "Asisten Praktikum Struktur Data",
    photos: [{ assetId: "ASSET_PRACTICUM_SESSION", caption: "Pendampingan sesi laboratorium", alt: "Sesi pendampingan mahasiswa di laboratorium komputer" }],
    organization: "Program Studi Sains Data · Institut Teknologi Sumatera (ITERA)",
    highlights: [
      "Mendampingi mahasiswa Sains Data semester tiga dalam mengimplementasikan struktur data dasar menggunakan Python melalui Google Colab.",
      "Memberikan panduan praktik selama sesi laboratorium untuk memperkuat pemahaman dan penerapan konsep struktur data.",
      "Perangkat lunak yang digunakan: Python dan Google Colab."
    ],
    tags: ["Python", "Google Colab", "Data structures", "Laboratory mentoring"]
  },
  {
    type: "Academic",
    period: "Agu 2023 – Des 2023",
    logoAssetId: "ASSET_ORG_ITERA",
    title: "Asisten Praktikum Analisis Data Statistika",
    photos: [{ assetId: "ASSET_PRACTICUM_ADS", caption: "Praktikum analisis data statistika", alt: "Suasana praktikum analisis data statistika di laboratorium komputer" }],
    organization: "Program Studi Sains Data · Institut Teknologi Sumatera (ITERA)",
    highlights: [
      "Memfasilitasi sesi praktikum menggunakan R untuk memperkuat pemahaman mahasiswa terhadap metode statistik dan mendukung performa mereka dalam tugas analisis data.",
      "Mendemonstrasikan uji hipotesis, analisis regresi, dan analisis varians (ANOVA) menggunakan dataset nyata; membimbing eksplorasi data dan pemodelan statistik untuk mengembangkan keterampilan analitis terapan serta pemecahan masalah secara mandiri.",
      "Perangkat lunak yang digunakan: R."
    ],
    tags: ["R", "Hypothesis testing", "Regression", "ANOVA", "Data exploration"]
  },
  {
    type: "Organization",
    period: "Feb 2024 – Feb 2025",
    logoAssetId: "ASSET_ORG_HMSD",
    title: "Staf Departemen Internal",
    photos: [
      { assetId: "ASSET_HMSD_ACARA", caption: "Foto HMSD", alt: "Foto bersama anggota Himpunan Mahasiswa Sains Data di lingkungan ITERA" },
      { assetId: "ASSET_HMSD_DSC", caption: "Foto HMSD", alt: "Dokumentasi kegiatan internal HMSD" },
      { assetId: "ASSET_HMSD_OLYMPIC", caption: "Foto HMSD", alt: "Dokumentasi kegiatan HMSD ITERA Olympic" },
      { assetId: "ASSET_HMSD_KADERISASI", caption: "Foto HMSD", alt: "Dokumentasi kegiatan kaderisasi HMSD" },
      { assetId: "ASSET_HMSD_PEMILIHAN_KETUA", caption: "Foto HMSD", alt: "Dokumentasi kegiatan pemilihan ketua HMSD" },
      { assetId: "ASSET_HMSD_RIUH", caption: "Foto HMSD", alt: "Dokumentasi kegiatan HMSD Riuh" }
    ],
    organization: "Himpunan Mahasiswa Sains Data (HMSD) Adyatama ITERA",
    highlights: [
      "Mengoordinasikan tiga program kerja departemen bersama tim internal yang terdiri dari 10 staf, mulai dari perencanaan hingga pelaksanaan kegiatan.",
      "Berkontribusi dalam pengembangan konsep dan pelaksanaan acara wisuda pertama Program Studi Sains Data, termasuk rangkaian kegiatan pada bulan Juli dan Agustus.",
      "Mengoordinasikan komunikasi dan keterlibatan lebih dari 400 mahasiswa Sains Data serta 110 pengurus himpunan mahasiswa untuk mendukung partisipasi dalam kegiatan program studi.",
      "Mengelola pelaksanaan sesi berbagi bagi mahasiswa yang membahas aspek akademik maupun nonakademik."
    ],
    tags: ["Program coordination", "Team collaboration", "Event management", "Student engagement"]
  }
];

export const HARD_SKILLS = [
  {
    title: "Analisis & Pengelolaan Data",
    description: "Data cleaning, validasi, EDA, dan pelaporan analitis."
  },
  {
    title: "Pemrograman & Pengolahan Data",
    description: "Membangun alur pemrosesan data menggunakan Python, R, dan SQL."
  },
  {
    title: "Analisis Statistik",
    description: "Regresi, uji hipotesis, ANOVA, dan analisis deret waktu."
  },
  {
    title: "Visualisasi Data",
    description: "Menyajikan temuan dengan Tableau, ggplot2, dan base R."
  },
  {
    title: "Machine Learning & NLP",
    description: "Klasifikasi, deep learning, BERTopic, dan analisis teks."
  },
  {
    title: "GIS & Analisis Spasial",
    description: "Analisis geospasial, interpolasi, autokorelasi, dan regresi spasial."
  }
];

export const SOFT_SKILLS = [
  {
    title: "Berpikir Analitis & Kritis",
    description: "Memahami konteks, menguji informasi, dan menarik kesimpulan."
  },
  {
    title: "Pemecahan Masalah",
    description: "Menyusun langkah kerja untuk menyelesaikan tantangan."
  },
  {
    title: "Komunikasi & Pendampingan",
    description: "Menjelaskan konsep teknis dan membimbing mahasiswa."
  },
  {
    title: "Kolaborasi & Koordinasi",
    description: "Bekerja dalam tim dan mengoordinasikan kegiatan."
  },
  {
    title: "Negosiasi & Public Speaking",
    description: "Menyampaikan gagasan dan berinteraksi dengan berbagai pihak."
  },
  {
    title: "Bahasa",
    description: "Bahasa Indonesia (Native) dan English (Limited Working Proficiency)."
  }
];

export const TOOLS = [
  { assetId: "ASSET_TOOL_EXCEL", title: "Microsoft Excel", category: "productivity" },
  { assetId: "ASSET_TOOL_SQL", title: "SQL", category: "data" },
  { assetId: "ASSET_TOOL_PYTHON", title: "Python", category: "programming" },
  { assetId: "ASSET_TOOL_R", title: "R", category: "programming" },
  { assetId: "ASSET_TOOL_WEB_STACK", title: "HTML, CSS & JavaScript", category: "web" },
  { assetId: "ASSET_TOOL_HTML5", title: "HTML5", category: "web" },
  { assetId: "ASSET_TOOL_COLAB", title: "Google Colab", category: "development" },
  { assetId: "ASSET_TOOL_RSTUDIO", title: "RStudio", category: "development" },
  { assetId: "ASSET_TOOL_VSCODE", title: "Visual Studio Code", category: "development" },
  { assetId: "ASSET_TOOL_TABLEAU", title: "Tableau", category: "visualization" },
  { assetId: "ASSET_TOOL_POWER_BI", title: "Power BI", category: "visualization" },
  { assetId: "ASSET_TOOL_LOOKER_STUDIO", title: "Looker Studio", category: "visualization" },
  { assetId: "ASSET_TOOL_QGIS", title: "QGIS", category: "gis" },
  { assetId: "ASSET_TOOL_GEE", title: "Google Earth Engine", category: "gis" },
  { assetId: "ASSET_TOOL_WORD", title: "Microsoft Word", category: "documentation" },
  { assetId: "ASSET_TOOL_POWERPOINT", title: "Microsoft PowerPoint", category: "documentation" },
  { assetId: "ASSET_TOOL_LATEX", title: "LaTeX", category: "documentation" },
  { assetId: "ASSET_TOOL_NOTION", title: "Notion", category: "productivity" }
];

export const AFFILIATIONS = [
  { assetId: "ASSET_ORG_ITERA", title: "Institut Teknologi Sumatera", subtitle: "ITERA", instagramUrl: "https://www.instagram.com/iteraofficial/" },
  { assetId: "ASSET_ORG_SYSLAB", title: "SysLab", subtitle: "Integrated Laboratory Services", instagramUrl: "https://www.instagram.com/syslab.pt/" },
  { assetId: "ASSET_ORG_HMSD", title: "Himpunan Mahasiswa Sains Data", subtitle: "HMSD · ITERA", instagramUrl: "https://www.instagram.com/hmsd.itera/" },
  { assetId: "ASSET_ORG_SAINS_DATA_2021", title: "Sains Data 2021", subtitle: "Program Studi Sains Data", instagramUrl: "https://www.instagram.com/sainsdata_itera/" }
];

export const WORKFLOW_STEPS = [
  { number: "STEP 01", title: "Understand the problem", description: "Menetapkan pertanyaan analisis, konteks penggunaan, unit analisis, batasan, dan kriteria keberhasilan sebelum memilih metode." },
  { number: "STEP 02", title: "Prepare the data", description: "Memeriksa struktur, kualitas, kelengkapan, duplikasi, konsistensi format, dan kesesuaian data dengan tujuan analisis." },
  { number: "STEP 03", title: "Build the model", description: "Memilih metode yang sesuai dengan karakteristik data, membangun pipeline, serta mendokumentasikan parameter dan keputusan teknis." },
  { number: "STEP 04", title: "Evaluate the evidence", description: "Mengevaluasi performa, asumsi, stabilitas, dan keterbatasan model. Hasil harus dibedakan dari hipotesis atau ilustrasi." },
  { number: "STEP 05", title: "Communicate the result", description: "Menyajikan hasil melalui visualisasi, tabel, dan dokumentasi yang presisi agar dapat ditinjau serta digunakan oleh pemangku kepentingan." }
];

export const PROJECTS = [
  {
    id: "bertopic-scientific-text-mining",
    number: "01",
    category: "NLP / TEXT MINING / TUGAS AKHIR",
    type: "nlp",
    title: "Pemetaan Topik & Tren Penelitian HIV",
    fullTitle: "Penerapan Model BERTopic untuk Identifikasi Topik dan Analisis Tren Penelitian HIV pada Literatur Ilmiah",
    subtitle: "Tugas Akhir Sains Data · PubMed · BERTopic · all-MiniLM-L6-v2",
    status: "Completed undergraduate thesis",
    year: "2026",
    assetId: "ASSET_BERTOPIC_TOPIC_MAP",
    imageAlt: "Diagram alur penelitian BERTopic: embedding SBERT, reduksi dimensi UMAP, klasterisasi HDBSCAN, CountVectorizer, dan pembobotan c-TF-IDF",
    detailImageAssetId: "ASSET_BERTOPIC_PIPELINE",
    detailImageAlt: "Alur metodologi penelitian BERTopic dari SBERT hingga c-TF-IDF",
    detailImageTitleId: "Alur metodologi BERTopic",
    detailImageTitleEn: "BERTopic methodology pipeline",
    summary: "Penelitian ini memetakan 8.394 abstrak artikel ilmiah HIV dari PubMed periode 2015–2025 menjadi 13 topik utama dan satu kelompok noise. Model menggunakan Sentence-BERT all-MiniLM-L6-v2, UMAP, HDBSCAN, serta CountVectorizer dan c-TF-IDF. Nilai koherensi topik agregat mencapai 0,8041.",
    challenge: "Pertumbuhan publikasi ilmiah HIV membuat identifikasi tema dominan dan perubahan fokus penelitian sulit dilakukan hanya melalui penelaahan manual. Penelitian ini menyusun pemetaan tematik berbasis kemiripan semantik agar kelompok topik dan perkembangannya dapat dianalisis secara sistematis. Data berasal dari PubMed dan dibatasi pada artikel berbahasa Inggris periode Januari 2015–Desember 2025.",
    method: [
      ["01 · Pengumpulan & seleksi korpus", "Mengambil metadata dan abstrak dari PubMed menggunakan kueri HIV. Dari 99.605 entri awal diperoleh 99.483 abstrak unik. Seleksi berikutnya mempertahankan abstrak 200–250 kata, publikasi 2015–2025, dan jurnal dengan kuartil SJR Q1–Q4; korpus akhir berisi 8.394 artikel."],
      ["02 · Embedding semantik — SBERT", "Abstrak diproses menggunakan Sentence-BERT dengan model all-MiniLM-L6-v2. Masukan dibatasi hingga 512 token, menghasilkan embedding 384 dimensi melalui mean pooling dan cosine similarity. Pembentukan embedding seluruh korpus membutuhkan sekitar 45,5 detik."],
      ["03 · Reduksi dimensi — UMAP", "Embedding 384 dimensi direduksi menjadi tiga dimensi menggunakan UMAP dengan n_neighbors = 9, min_dist = 0,05, dan 500 epoch agar struktur kedekatan lokal dokumen tetap terwakili."],
      ["04 · Klasterisasi — HDBSCAN", "HDBSCAN mengelompokkan dokumen berdasarkan kepadatan dengan min_cluster_size = 80 dan min_samples = 40. Hasilnya berupa 13 kelompok topik utama serta satu kelompok noise/outlier."],
      ["05 · Representasi topik — CountVectorizer & c-TF-IDF", "CountVectorizer menggunakan n-gram (1, 2) untuk membentuk fitur kata dan frasa. Bobot c-TF-IDF kemudian mengekstrak istilah yang paling mewakili setiap klaster."],
      ["06 · Evaluasi & analisis tren", "Kualitas topik dievaluasi menggunakan coherence Cv. Tren penelitian dianalisis dari distribusi dokumen pada setiap topik sepanjang 2015–2025." ]
    ],
    findings: "Model menghasilkan 13 topik utama. Dua topik terbesar adalah virologi molekuler HIV dan mekanisme seluler (2.287 dokumen; 27,25%) serta pencegahan HIV, PrEP, perilaku seksual, dan layanan kesehatan (2.283 dokumen; 27,20%). Nilai coherence Cv agregat adalah 0,8041, dengan rentang nilai topik sekitar 0,69–0,93. Pada UMAP, cross-entropy total tercatat 37,1827 dengan rerata loss 0,0003.",
    impact: "Analisis tren 2015–2025 memperlihatkan kecenderungan relatif menurunnya dominasi kajian virologi molekuler pada akhir periode, sementara topik pencegahan HIV, PrEP, perilaku seksual, dan layanan kesehatan meningkat. Topik klinis seperti resistensi obat, gangguan neurokognitif, koinfeksi, komorbiditas, kanker terkait HIV, kesehatan maternal, dan deteksi molekuler tetap muncul. Pola ini menggambarkan tren publikasi dalam korpus, bukan ukuran langsung kondisi epidemiologi HIV global.",
    tags: ["BERTopic", "HIV literature", "NLP", "Sentence-BERT", "UMAP", "HDBSCAN", "c-TF-IDF", "Python"],
    metrics: [
      ["Korpus", "8.394 abstrak"],
      ["Topik", "13 + noise"],
      ["Coherence Cv", "0,8041"],
      ["Embedding", "±45,5 detik"],
      ["Periode", "2015–2025"],
      ["UMAP loss", "37,1827 total · 0,0003 rata-rata"]
    ],
    topics: [
      { nameId: "Virologi molekuler HIV & mekanisme seluler", nameEn: "HIV molecular virology & cellular mechanisms", count: 2287 },
      { nameId: "Pencegahan HIV, PrEP, perilaku seksual & layanan kesehatan", nameEn: "HIV prevention, PrEP, sexual behavior & healthcare", count: 2283 },
      { nameId: "Resistensi obat HIV & mutasi virus", nameEn: "HIV drug resistance & viral mutations", count: 853 },
      { nameId: "Gangguan neurokognitif terkait HIV", nameEn: "HIV-associated neurocognitive disorders", count: 502 },
      { nameId: "Koinfeksi HIV–HBV/HCV & gangguan hati", nameEn: "HIV–HBV/HCV coinfection & liver disorders", count: 333 },
      { nameId: "Komorbid kardiovaskular & metabolik", nameEn: "Cardiovascular & metabolic comorbidities", count: 247 },
      { nameId: "Koinfeksi HIV–tuberkulosis", nameEn: "HIV–tuberculosis coinfection", count: 240 },
      { nameId: "Kanker terkait HPV/HIV", nameEn: "HPV/HIV-associated cancers", count: 183 },
      { nameId: "Kehamilan, menyusui & transmisi ibu–anak", nameEn: "Pregnancy, breastfeeding & mother-to-child transmission", count: 152 },
      { nameId: "Limfoma & keganasan hematologis", nameEn: "Lymphoma & hematologic malignancies", count: 110 },
      { nameId: "Infeksi jamur oportunistik", nameEn: "Opportunistic fungal infections", count: 109 },
      { nameId: "Pemodelan matematis & estimasi statistik", nameEn: "Mathematical modeling & statistical estimation", count: 98 },
      { nameId: "Deteksi molekuler HIV berbasis biosensor", nameEn: "Biosensor-based molecular HIV detection", count: 94 }
    ],
    resourceLinks: [
      { labelId: "Baca skripsi lengkap (PDF)", labelEn: "Read full thesis (PDF)", url: "assets/documents/bertopic_Final.pdf", showOnCard: true, kind: "pdf" },
      { labelId: "Buka folder BERTopic di Google Drive", labelEn: "Open BERTopic Google Drive folder", url: "https://drive.google.com/drive/folders/1KmAsx649GnGBWn68pJMQtaIk3NwZshwE?usp=sharing", showOnCard: false, kind: "drive" }
    ]
  },
  {
    id: "environmental-data-pipeline",
    showFindings: false,
    showImpact: false,
    showTechnical: false,
    number: "02",
    category: "DATA SCIENCE / ENVIRONMENTAL OPERATIONS",
    type: "data",
    title: "Dokumentasi Sampling & Analisis Data Lingkungan",
    subtitle: "Field measurement · Data quality · Structured reporting",
    status: "Applied data workflow",
    year: "2024",
    assetId: "ASSET_WATER_SAMPLING_FIELD",
    imageAlt: "Dokumentasi kegiatan sampling dan pengukuran air",
    summary: "Pengalaman praktik lapangan yang mempertemukan prosedur sampling, pengukuran parameter, pencatatan terstruktur, dan kebutuhan menjaga keterlacakan data.",
    challenge: "Data lingkungan yang dapat dianalisis membutuhkan prosedur pengambilan sampel dan pencatatan yang konsisten. Kesalahan pada identitas sampel, satuan, waktu, atau kondisi pengukuran dapat memengaruhi interpretasi pada tahap berikutnya.",
    method: [
      ["01 · Field preparation", "Menyiapkan alat ukur, wadah sampel, lembar pencatatan, serta memastikan kebutuhan pengukuran tersedia."],
      ["02 · Sampling & measurement", "Melaksanakan dokumentasi kegiatan sampling dan penggunaan alat ukur lapangan sesuai prosedur kegiatan."],
      ["03 · Structured recording", "Mencatat identitas dan parameter pada lembar kerja agar hasil pengukuran dapat ditelusuri."],
      ["04 · Data validation", "Memeriksa kelengkapan, konsistensi satuan, dan kewajaran data sebelum diringkas."],
      ["05 · Reporting", "Menyusun hasil dalam tabel dan narasi yang memisahkan data observasi, hasil pengukuran, dan interpretasi."]
    ],
    findings: "Dokumentasi yang tersedia memperlihatkan kegiatan lapangan, perangkat pengukuran, dan lembar pencatatan. Nilai hasil pengukuran tidak ditampilkan karena belum tersedia dalam bentuk data terstruktur yang dapat diverifikasi.",
    impact: "Pengalaman ini memperkuat pemahaman bahwa kualitas analisis dimulai dari kualitas proses pengumpulan data, bukan hanya pemilihan model statistik.",
    tags: ["Environmental data", "Data quality", "Fieldwork", "Reporting"],
    metrics: [
      ["Context", "Environmental operations"],
      ["Input", "Field observations"],
      ["Control", "Completeness & consistency"],
      ["Output", "Structured reporting"]
    ]
  },
  {
    id: "mosquito-sound-cnn",
    number: "03",
    category: "MACHINE LEARNING / DEEP LEARNING / STREAMLIT",
    type: "research",
    title: "Klasifikasi Suara Nyamuk Berbasis CNN",
    fullTitle: "Klasifikasi Suara Nyamuk Berbasis CNN (Convolutional Neural Network) untuk Inovasi Pengendalian Hama dan Penyakit",
    subtitle: "Proyek Deep Learning · Artikel Prosiding SainTek 2025 · Aplikasi Streamlit",
    status: "Accepted for SainTek proceedings · ID 167",
    year: "2025",
    assetId: "ASSET_MOSQUID_PROJECT_COVER",
    imageAlt: "Pratinjau aplikasi Mosquid untuk klasifikasi suara nyamuk berbasis CNN",
    detailImageAssetId: "ASSET_MOSQUID_STREAMLIT_SCREENSHOT",
    detailImageAlt: "Tampilan aplikasi Mosquid di Streamlit dengan fitur unggah audio, prediksi spesies, dan visualisasi Mel-spectrogram",
    detailImageTitleId: "Pratinjau aplikasi Mosquid",
    detailImageTitleEn: "Mosquid application preview",
    demoUrl: "https://mosquid1.streamlit.app",
    summary: "Proyek Deep Learning yang mengklasifikasikan suara kepakan sayap tiga spesies nyamuk menggunakan CNN dan fitur MFCC serta Mel-Spectrogram. Model mencapai akurasi keseluruhan 98%; aplikasi Mosquid berbasis Streamlit menyediakan unggah audio, prediksi spesies, dan visualisasi Mel-spectrogram.",
    challenge: "Penyakit seperti DBD, malaria, chikungunya, dan filariasis berkaitan dengan nyamuk vektor. Penelitian ini mengeksplorasi identifikasi spesies melalui pola suara kepakan sayap sebagai pendekatan teknologi untuk mendukung pengendalian vektor. Proyek menggunakan data terbuka Proyek Abuzz yang berisi 1.285 rekaman dari 23 spesies, dengan fokus klasifikasi pada tiga spesies.",
    method: [
      ["01 · Data & pemilihan kelas", "Menggunakan dataset terbuka Proyek Abuzz berisi 1.285 rekaman suara dari 23 spesies. Eksperimen berfokus pada Aedes aegypti, Anopheles stephensi, dan Culex pipiens."],
      ["02 · Preprocessing & augmentasi audio", "Melakukan noise removal, segmentasi audio menjadi potongan 3 detik, menghapus segmen tanpa suara kepakan nyamuk, lalu menerapkan augmentasi berupa noise amplitude 0,005, pitch shifting, time stretching, shifting, volume change, dan reverberation. Audio kemudian dipecah menjadi chunk dengan overlap."],
      ["03 · Ekstraksi fitur", "Mengekstrak Mel-Frequency Cepstral Coefficients (MFCC) dan Mel-Spectrogram untuk menangkap karakteristik frekuensi serta perubahan pola suara dari waktu ke waktu."],
      ["04 · Arsitektur CNN", "Menggunakan lima blok konvolusi dengan filter 32, 64, 128, 256, dan 512; kernel 3×3; aktivasi ReLU; MaxPooling 2×2; regularisasi L2 sebesar 0,01; dropout 0,3–0,45; dense layer 1.200 neuron; dan output softmax tiga kelas."],
      ["05 · Pelatihan & evaluasi", "Pelatihan dilakukan hingga 100 epoch dengan batch size 32 dan early stopping setelah lima epoch tanpa peningkatan. Evaluasi menggunakan akurasi, presisi, recall, F1-score, serta confusion matrix."],
      ["06 · Implementasi aplikasi", "Aplikasi Mosquid berbasis Streamlit menyediakan antarmuka untuk mengunggah audio nyamuk, menampilkan prediksi spesies, dan menyajikan visualisasi Mel-spectrogram."]
    ],
    findings: "Akurasi keseluruhan model mencapai 98% pada 381 sampel evaluasi. Nilai F1-score berada pada kisaran 0,98–0,99 per kelas. Confusion matrix mencatat 131 dari 132 sampel Aedes aegypti, 120 dari 122 Anopheles stephensi, dan 124 dari 127 Culex pipiens terklasifikasi dengan benar. Akurasi akhir pada data pelatihan adalah 0,9787 dan pada validasi 0,9606.",
    impact: "Artikel full paper diterima untuk dipublikasikan pada Prosiding Seminar Nasional Sains dan Teknologi (SainTek) Seri III, Vol. 2 No. 1 (2025), dengan ID Number 167. Proyek ini menunjukkan penerapan deep learning pada sinyal audio dan potensi pemanfaatannya untuk mendukung pengenalan nyamuk vektor. Pengujian pada kondisi lingkungan dan variasi spesies yang lebih luas tetap diperlukan sebagaimana disarankan dalam artikel.",
    tags: ["CNN", "Audio classification", "MFCC", "Mel-Spectrogram", "Streamlit", "One Health", "Publication"],
    metrics: [
      ["Akurasi", "98%"],
      ["F1-score", "0,98–0,99"],
      ["Sampel evaluasi", "381"],
      ["Spesies", "3 kelas"],
      ["Data awal", "1.285 rekaman"],
      ["Pelatihan", "100 epoch · batch 32"]
    ],
    resourceLinks: [
      { labelId: "Baca artikel penelitian (PDF)", labelEn: "Read research paper (PDF)", url: "assets/documents/KlasifikasiSuaraNyamuk.pdf", showOnCard: true, kind: "pdf" },
      { labelId: "Buka folder dokumentasi di Google Drive", labelEn: "Open documentation folder in Google Drive", url: "https://drive.google.com/drive/folders/1oRRMU7lVhWxKyTWd8Hgb6lTCYpWoh4cw?usp=sharing", showOnCard: false, kind: "drive" }
    ]
  }
];

export const PROJECT_SLOTS = [
  { id: "PROJECT_SLOT_03", assetId: "ASSET_PROJECT_EXTRA_01", title: "Additional case study", description: "Slot untuk proyek baru. Tambahkan konteks masalah, metode, hasil terverifikasi, dan dokumentasi visual.", category: "PENDING PROJECT" },
  { id: "PROJECT_SLOT_04", assetId: "ASSET_PROJECT_EXTRA_02", title: "Research / data product", description: "Slot untuk riset, dashboard, pipeline, atau data product berikutnya.", category: "PENDING PROJECT" }
];

export const TOPICS = [
  { id: "T01", name: "Environmental systems", group: "Environment", share: 24, keywords: ["environment", "monitoring", "water", "quality"], description: "Contoh kelompok tema yang menghubungkan pemantauan lingkungan, kualitas air, dan sistem observasi. Label ini hanya untuk demonstrasi interaksi, bukan hasil model aktual." },
  { id: "T02", name: "Machine learning methods", group: "Methods", share: 21, keywords: ["model", "learning", "classification", "validation"], description: "Contoh kelompok metodologis untuk membahas pemodelan, klasifikasi, validasi, dan pemilihan algoritma." },
  { id: "T03", name: "Public health applications", group: "Health", share: 18, keywords: ["health", "disease", "risk", "population"], description: "Contoh kelompok tema aplikasi kesehatan masyarakat dan pendekatan analitik untuk mendukung pengambilan keputusan." },
  { id: "T04", name: "Scientific communication", group: "Research", share: 15, keywords: ["research", "publication", "review", "evidence"], description: "Contoh kelompok tema tentang publikasi ilmiah, tinjauan literatur, dan pengelolaan bukti penelitian." },
  { id: "T05", name: "Spatial analysis", group: "Methods", share: 13, keywords: ["spatial", "location", "mapping", "geography"], description: "Contoh kelompok tema analisis spasial, pemetaan, dan pemanfaatan konteks lokasi." },
  { id: "T06", name: "Statistical inference", group: "Methods", share: 9, keywords: ["statistics", "inference", "estimation", "uncertainty"], description: "Contoh kelompok tema statistik untuk estimasi, inferensi, ketidakpastian, dan interpretasi hasil." }
];

export const GALLERY = [
  { assetId: "ASSET_PRACTICUM_ADS", title: "Praktikum Analisis Data Statistika", caption: "Sesi laboratorium berbasis R", alt: "Mahasiswa mengikuti praktikum Analisis Data Statistika di laboratorium komputer", ratio: "4:3" },
  { assetId: "ASSET_PRACTICUM_SPATIAL", title: "Praktikum Analisis Data Spasial", caption: "Sesi pembelajaran dan pendampingan", alt: "Suasana praktikum Analisis Data Spasial di ruang laboratorium", ratio: "4:3" },
  { assetId: "ASSET_PRACTICUM_ALPRO", title: "Praktikum Algoritma Pemrograman", caption: "Pendampingan praktik pemrograman", alt: "Mahasiswa mengikuti sesi praktikum Algoritma Pemrograman", ratio: "4:3" },
  { assetId: "ASSET_PRACTICUM_SESSION", title: "Sesi Pendampingan Praktikum", caption: "Bimbingan mahasiswa di laboratorium", alt: "Asisten praktikum mendampingi mahasiswa saat kegiatan laboratorium", ratio: "4:3" },
  { assetId: "ASSET_PRACTICUM_COMSTAT", title: "Praktikum Komputasi Statistik", caption: "Dokumentasi bersama peserta praktikum", alt: "Dokumentasi kelompok asisten dan peserta praktikum Komputasi Statistik", ratio: "4:3" },
  { assetId: "ASSET_PRACTICUM_GROUP", title: "Dokumentasi Kelompok Praktikum", caption: "Kolaborasi akademik di laboratorium", alt: "Foto kelompok peserta dan asisten praktikum di laboratorium", ratio: "4:3" },
  { assetId: "ASSET_TEAM_MEETING", title: "Diskusi dan Pendampingan Kelompok", caption: "Diskusi tugas dan pembelajaran", alt: "Mahasiswa berdiskusi dalam kelompok kecil saat sesi pendampingan", ratio: "4:3" },
  { assetId: "ASSET_SYSLAB_BRIEFING", title: "Briefing Laboratorium SysLab", caption: "Magang industri · 2024", alt: "Dokumentasi briefing selama kegiatan magang di SysLab", ratio: "4:3" },
  { assetId: "ASSET_WATER_SAMPLING_FIELD", title: "Pengukuran Lapangan Lingkungan", caption: "Alur sampling air dan air limbah", alt: "Dokumentasi pengukuran lapangan untuk pengambilan sampel air dan air limbah", ratio: "4:3" }
];

export const CREDENTIALS = [
  { assetId: "ASSET_CERTIFICATE_ANALYTICS_STATISTICS", title: "Assistant Practicum", detail: "Analisis Data Statistika · Semester Ganjil 2023/2024", issuer: "Program Studi Sains Data · Fakultas Sains, ITERA", year: "2023/2024", category: "assistantship" },
  { assetId: "ASSET_CERTIFICATE_DATA_STRUCTURES", title: "Assistant Practicum", detail: "Struktur Data · Semester Ganjil 2023/2024", issuer: "Program Studi Sains Data · Fakultas Sains, ITERA", year: "2023/2024", category: "assistantship" },
  { assetId: "ASSET_CERTIFICATE_PROGRAMMING", title: "Assistant Practicum", detail: "Algoritma Pemrograman · Semester Ganjil 2024/2025", issuer: "Program Studi Sains Data · Fakultas Sains, ITERA", year: "2024/2025", category: "assistantship" },
  { assetId: "ASSET_CERTIFICATE_DATA_MINING", title: "Assistant Practicum", detail: "Data Mining · Semester Ganjil 2024/2025", issuer: "Program Studi Sains Data · Fakultas Sains, ITERA", year: "2024/2025", category: "assistantship" },
  { assetId: "ASSET_CERTIFICATE_SPATIAL_DATA", title: "Assistant Practicum", detail: "Analisis Data Spasial · Semester Genap 2024/2025", issuer: "Program Studi Sains Data · Fakultas Sains, ITERA", year: "2024/2025", category: "assistantship" },
  { assetId: "ASSET_CERTIFICATE_DEEP_LEARNING", title: "Assistant Practicum", detail: "Deep Learning · Semester Gasal 2025/2026", issuer: "Program Studi Sains Data · Fakultas Sains, ITERA", year: "2025/2026", category: "assistantship" },
  { assetId: "ASSET_CERTIFICATE_STATISTICS", title: "Sertifikat Asisten Praktikum Komputasi Statistik", detail: "SD3103 Komputasi Statistik · Semester Gasal TA 2024/2025", issuer: "Program Studi Sains Data · Fakultas Sains, ITERA", year: "2024/2025", category: "assistantship" },
  { assetId: "ASSET_INTERNSHIP_CERTIFICATE", title: "Internship Certificate", detail: "Kerja Praktik · 10 Juni–9 Agustus 2024", issuer: "PT SysLab · Bandar Lampung", year: "2024", category: "internship" },
  { assetId: "ASSET_DEGREE_CERTIFICATE_PUBLIC", title: "Ijazah Sarjana Sains Data", detail: "Sarjana Sains Data (S.Si.D.) · Lulus 25 September 2026", issuer: "Institut Teknologi Sumatera", year: "2026", category: "academic" },
  { assetId: "ASSET_INCITE_SCORE_PUBLIC", title: "ITERA English Proficiency Test (InciTe)", detail: "Total score 623 · Test date 9 May 2026", issuer: "Language Center · Institut Teknologi Sumatera", year: "2026", category: "language" },
  { assetId: "ASSET_PUBLICATION_ACCEPTANCE", title: "Article Acceptance Letter", detail: "Klasifikasi Suara Nyamuk Berbasis CNN · Article ID 167", issuer: "Seminar Nasional Sains dan Teknologi (SainTek) Seri III", year: "2025", category: "publication" },
  { assetId: "ASSET_CERTIFICATE_HMSD_INTERNAL", title: "Sertifikat Staf Divisi Internal", detail: "Staf Divisi Internal · Himpunan Mahasiswa Sains Data Adyatama · Periode 2023/2024 · 19 Februari 2024", issuer: "HMSD Adyatama · Institut Teknologi Sumatera (ITERA)", year: "2024", category: "organization" },
  { assetId: "ASSET_PUBLICATION_PROCEEDINGS", title: "Published Proceedings", detail: "SemNas SainTek Seri III · Vol. 2 No. 1 (2025)", issuer: "Prosiding Seminar Nasional Sains dan Teknologi", year: "2025", category: "publication" }
];
