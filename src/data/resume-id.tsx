import { DATA } from "./resume";

/**
 * Indonesian copy for the portfolio.
 * Structure mirrors DATA exactly; only the prose fields are translated.
 * Names, organisations, event titles and tech stack stay as-is.
 */

const DESCRIPTION =
  "Software Engineer & Creative Designer. Mahasiswa Teknik Informatika Universitas Airlangga dengan pengalaman di desain, software engineering, AI, data, dan cybersecurity.";

const SUMMARY =
  "Saya **Vito Aditya**, Software Engineer sekaligus Creative Designer yang sedang menempuh gelar sarjana terapan di [Teknik Informatika Universitas Airlangga](https://unair.ac.id/). Saya punya pengalaman langsung di lima bidang: desain dan kreatif, software engineering, AI dan machine learning, data, serta cybersecurity. Bidang yang paling saya minati adalah software engineering dan creative design, terutama saat keduanya bertemu. Saya juga memahami penggunaan AI yang sedang tren serta tech stack terbaru, sehingga bisa memilih tools yang paling tepat untuk [setiap proyek](/#projects).";

const ROLES = [
  "Software Engineering",
  "Desain & Kreatif",
  "AI & Machine Learning",
  "Data",
  "Cybersecurity",
];

const INTEREST_DESCRIPTIONS = [
  "Sutradara film pendek juara tingkat nasional, juara pertama di Festival Sinemakom 2024.",
  "Dokumentasi event dan karya visual, dari produksi kampus sampai program komunitas.",
  "Graphic & Multimedia Designer bersertifikat BNSP dengan ketertarikan pada tipografi dan motion design.",
  "Camera person intern di TV9 Nusantara, menangani produksi live dan alur kerja broadcasting.",
];

const WORK_TITLES = [
  "Expert Staff Divisi Digital Media & Informasi",
  "Camera Person Intern",
];

const WORK_DESCRIPTIONS = [
  "- Memproduksi konten publikasi digital dan menyelaraskan identitas visual di kanal media sosial resmi himpunan.\n- Mendukung kebutuhan desain grafis lintas divisi serta mengelola alur publikasi program kerja: Biztech 2025, HIMTI Cares Vol. 3, Studi Banding UGM & PENS, Upgrading HIMTI, dan Kuliah Tamu.",
  "- Mengoperasikan kamera broadcast profesional untuk program TV daerah.\n- Berperan sebagai program director (PD) dan switch/vision mixer saat siaran langsung.\n- Mendapatkan pengalaman langsung dalam produksi video live, liputan berita, dan alur kerja broadcasting.",
];

const SKILL_GROUP_TITLES = [
  "LLM, Agen AI & Harness",
  "Software Engineering",
  "Desain & Kreatif",
  "AI & Machine Learning",
  "Data",
  "Cybersecurity",
];


const EDUCATION_DEGREES = [
  "Sarjana Terapan, Teknik Informatika",
  "Multimedia",
];

const PROJECT_DESCRIPTIONS: Record<string, string> = {
  "Pastibelajarin Web":
    "Pasti Belajarin membantu siswa mempersiapkan UTBK. Lewat tryout gratis berisi 30 soal, siswa bisa membaca pembahasan tiap soal dan melihat skor tujuh subtes untuk menentukan materi yang perlu dipelajari.",
  "Rico & Afifa 3D Wedding Invitation":
    "Undangan pernikahan digital bertema adat Jawa: halaman dengan adegan scroll sinematik, ditambah dunia 3D yang bisa dijelajahi langsung di browser. Ada 14 tempat, dari panggung wayang sampai pendopo joglo, lengkap dengan ikan koi yang mendekat saat air disentuh dan gamelan yang bisa dibunyikan.",
  "Mecca Store Marketplace":
    "Marketplace fesyen Mecca Store yang dirancang untuk layar ponsel. Pembeli bisa melihat katalog, berbelanja, melacak pesanan, dan mengajukan retur. Ada fitur pengelolaan toko untuk admin dan pemilik. Dibuat untuk mata kuliah Design Thinking.",
  "NgawiMusical Backend":
    "REST API untuk sistem war tiket konser yang dibangun dengan Go dan Clean Architecture. Menggunakan PostgreSQL untuk stok dan pemesanan, Redis untuk admission/queue, serta MongoDB untuk ulasan.",
  "Kulakan":
    "Aplikasi open source untuk profit dan stok UMKM F&B, dipasang di server sendiri. Dari resep ke stok lewat BOM, hitung HPP otomatis (WAC), pantau profit per menu, sampai rencana belanja yang menyesuaikan kas.",
  "Personal Portfolio (Current)":
    "Website portofolio ini: aplikasi Next.js 16 bilingual dengan Tailwind CSS v4, animasi Motion, dan komponen bergaya Magic UI yang ditulis sendiri.",
  "LiverCheck":
    "Aplikasi klasifikasi penyakit hati berdasarkan Indian Liver Patient Dataset memakai SVM dengan resampling SMOTE, dibungkus antarmuka Streamlit yang interaktif.",
  "SiLestari":
    "Platform kolaboratif berbasis AI untuk melestarikan kosakata daerah di Indonesia. Dibuat agar komunitas bisa mendokumentasikan, menjelajahi, dan menghidupkan kembali kosa kata lokal yang terancam hilang.",
  "TomaCheck":
    "Aplikasi web deteksi kesehatan daun tomat berbasis Fuzzy Sugeno dan image processing dengan OpenCV, dibangun memakai FastAPI dan Next.js untuk mengklasifikasikan kondisi penyakit daun dari area bercak dan perubahan warna.",
  "Srikana Go":
    "Prototipe sistem informasi terintegrasi untuk SWK Srikana Food Walk UNAIR, frontend React 19 + Vite yang mengimplementasikan 11 modul framework web, termasuk SSE, NFC, Geolocation, QR, dan payment gateway.",
  "CreTechin UI Design":
    "Platform EdTech dan marketplace terintegrasi (Creative, Technology, Business) dengan kursus, produk, aset digital, event, dan halaman admin. Dibangun dengan Next.js 14, TypeScript, dan Tailwind CSS.",
  "CreTechin Landing Page":
    "Landing page responsif untuk platform EdTech CreTechin yang menonjolkan fitur pembelajaran, marketplace, dan event dengan micro-interaction yang halus.",
  "Kantongek":
    "Aplikasi manajemen keuangan pribadi untuk Gen-Z Indonesia. Catat pengeluaran, tetapkan anggaran, dan capai target tabungan lewat antarmuka yang ringan dan enak dibaca.",
  "E-Ticketing Helpdesk Mobile App":
    "Aplikasi mobile berbasis Flutter untuk mengelola sistem ticketing helpdesk, dari pembuatan dan penugasan tiket sampai pelacakan penyelesaian.",
  "Personal Portfolio v1":
    "Versi awal website portofolio pribadi untuk menampilkan proyek dan pengalaman, dibangun dengan React, Vite, dan Framer Motion dengan desain interaktif bertema cyber.",
  "Top Elitis Film":
    "Website dinamis untuk menjelajahi film dan serial populer menggunakan TMDB API, dilengkapi hero trending, filter, pencarian, dan modal detail.",
  "Sistem Manajemen Buku":
    "Sistem manajemen buku berbasis Laravel untuk mengelola data buku dan informasi terkait sebagai bagian dari tugas pemrograman web.",
  "Formulir Pendaftaran IMPHNEN":
    "Formulir pendaftaran interaktif untuk tugas workshop desain UI, dengan validasi sisi klien, feedback status, dan tampilan responsif.",
  "Sistem Manajemen Depot":
    "Sistem manajemen depot berbasis Laravel 12 dan MySQL untuk mengelola data master, pengadaan, penerimaan, penjualan, dan kartu stok pada usaha depot makanan.",
  "Sistem Manajemen RSHP":
    "Aplikasi manajemen berbasis web untuk RS Hewan Pendidikan Universitas Airlangga, mencakup alur kerja resepsionis, perawat, dokter, dan pemilik hewan. Dibangun dengan Laravel 11.",
};

const DESIGN_PROJECT_DESCRIPTIONS: Record<string, string> = {
  "CreTechin":
    "Desain UI/UX untuk platform EdTech dan marketplace yang menyatukan pembelajaran kreatif, teknologi, dan bisnis dalam satu tempat, mencakup kursus, produk, aset digital, event, dan alur admin.",
  "TrashQuest":
    "Desain UI/UX untuk aplikasi pemilahan sampah bergaya gamifikasi, mengubah kebiasaan daur ulang harian menjadi quest, poin, dan progres yang membuat pengguna kembali lagi.",
  "Imnvest":
    "Desain UI/UX untuk aplikasi investasi pribadi, berfokus pada alur onboarding yang jelas, ringkasan portofolio, dan data finansial yang mudah dibaca untuk investor pemula.",
};

const HONOR_TITLES = [
  "Finalis, Software Development",
  "Juara 1, Kompetisi Film Pendek Tingkat Nasional",
  "Film Pendek Keluarga Terbaik Juara 3",
];

const HONOR_DESCRIPTIONS = [
  "Finalis di kompetisi Software Development pada IT CONVERT 2026, menunjukkan kemampuan problem-solving dan software engineering di panggung kompetitif.",
  "Juara 1 dalam kompetisi film pendek tingkat nasional FESTIVAL SINEMAKOM, mewakili SMKN 1 Mojokerto. Menjalankan penyutradaraan, sinematografi, dan penyuntingan di panggung nasional yang kompetitif.",
  "Meraih juara 3 Film Pendek Keluarga Terbaik di UNHASY Festival Cinema saat masih bersekolah di SMKN 1 Mojokerto, sebagai penghargaan film nasional yang diraih selama masa SMK.",
];

const CERT_TITLES = [
  "Digital Marketing",
  "Teknik Pengolahan Audio dan Video",
  "Graphic and Multimedia Designer",
];

const CERT_DESCRIPTIONS = [
  "Sertifikat Kompetensi BNSP No. 62090 2431 0 0102466 2024 (No. Reg. TIK 1565 24974 2024), diterbitkan 16 Juli 2024 via LSP Teknologi Digital, berlaku hingga Juli 2027. Unit kompetensi: elemen pemasaran perusahaan, pendekatan calon pelanggan, perencanaan periklanan, strategi kreatif & pembuatan iklan, strategi media & pembelian, rencana aktivitas penjualan, keterampilan menjual, pengoperasian komputer, aplikasi media sosial, dan penelusur web.",
  "Sertifikat Kompetensi No. 0236/RPS/XII/2023 dari Roleplay Studios (KEK Singhasari, Animation Factory). Kompetensi: pra-produksi, produksi, dan pasca-produksi pengolahan audio dan video.",
  "Sertifikat Kompetensi BNSP No. 61929 2166 2 0379 2023 (No. Reg. TIK MM. 1548 00191 2023), diterbitkan 18 Desember 2023 via LSP SMK Negeri 1 Mojokerto, berlaku hingga Desember 2026. Kualifikasi KKNI Level II Multimedia - 15 unit kompetensi: pengetahuan & syarat multimedia, pembuatan dan manipulasi gambar 2D, perekaman bingkai animasi, editing non-linear, hingga integrasi fotografi, audio, dan video dalam sajian multimedia.",
];

const DETAILED_CERT_TITLES = [
  "Belajar Dasar AI",
  "Belajar Dasar Data Science",
  "Belajar Dasar Structured Query Language (SQL)",
  "Junior Web Developer (Vocational School Graduate Academy)",
  "Prompt Engineering untuk Software Developer",
  "Memulai Pemrograman Dengan Java",
  "Junior Web Developer (Vocational School Graduate Academy)",
  "Pemrograman (Micro Skill)",
  "Belajar Penggunaan Generative AI",
  "AI Praktis untuk Produktivitas",
  "Intensive Camp UI/UX Design",
];

const DETAILED_CERT_DESCRIPTIONS = [
  "Sertifikat penyelesaian kelas Dicoding Academy. ID kredensial: KEXL2NED0ZG2, diterbitkan 14 November 2025, berlaku hingga 14 November 2028.",
  "Sertifikat penyelesaian kelas Dicoding Academy. ID kredensial: 6RPNG9358Z2M, diterbitkan 14 November 2025, berlaku hingga 14 November 2028.",
  "Sertifikat penyelesaian kelas Dicoding Academy. ID kredensial: L4PQ2YRLOZO1, diterbitkan 14 November 2025, berlaku hingga 14 November 2028.",
  "Sertifikat pelatihan Vocational School Graduate Academy (VSGA) - tingkat Intermediate. ID kredensial: 19311071840-600. 54 jam pelatihan, 2-16 September 2025, diterbitkan 29 September 2025.",
  "Sertifikat penyelesaian kelas Dicoding Academy. ID kredensial: KEXL20KQWZG2, diterbitkan 24 September 2025, berlaku hingga 24 September 2028.",
  "Sertifikat penyelesaian kelas Dicoding Academy. ID kredensial: 72ZDKED0LPYW, diterbitkan 18 Agustus 2025, berlaku hingga 18 Agustus 2028.",
  "Sertifikat pelatihan Vocational School Graduate Academy (VSGA) - tingkat Fundamental. ID kredensial: 19310734840-1722. 36 jam pelatihan, 7-15 Agustus 2025, diterbitkan 17 Agustus 2025.",
  "Pelatihan Micro Skill tentang konsep pemrograman (Konsep Pemrograman). ID kredensial: 2299793850-6947, diterbitkan Juli 2025.",
  "Sertifikat penyelesaian kelas Dicoding Academy. ID kredensial: JMZVV2G4RZN9, diterbitkan 8 Agustus 2025, berlaku hingga 8 Agustus 2028.",
  "Sertifikat penyelesaian kelas Dicoding Academy. ID kredensial: JMZVV2G3RZN9, diterbitkan 8 Agustus 2025, berlaku hingga 8 Agustus 2028.",
  "Sertifikat penyelesaian bootcamp dengan predikat Excellent. ID kredensial: SSB17E013, diterbitkan 28 Juli 2025. Verifikasi: specialskill.id/sertifikat.",
];

const NAVBAR_LABELS = [
  "Beranda",
  "Tentang",
  "Pengalaman",
  "Proyek",
  "Penghargaan",
  "Kontak",
];

const STAT_LABELS = ["IPK", "Repository Publik", "Penghargaan Film", "Sertifikasi BNSP"];

export const DATA_ID = {
  ...DATA,
  description: DESCRIPTION,
  summary: SUMMARY,
  roles: ROLES,
  skillGroups: DATA.skillGroups.map((group, i) => ({
    ...group,
    title: SKILL_GROUP_TITLES[i] ?? group.title,
  })),
  interests: DATA.interests.map((item, i) => ({
    ...item,
    description: INTEREST_DESCRIPTIONS[i] ?? item.description,
  })),
  work: DATA.work.map((item, i) => ({
    ...item,
    title: WORK_TITLES[i] ?? item.title,
    description: WORK_DESCRIPTIONS[i] ?? item.description,
    end: item.end === "Present" ? "Sekarang" : item.end,
  })),
  education: DATA.education.map((item, i) => ({
    ...item,
    degree: EDUCATION_DEGREES[i] ?? item.degree,
    end: item.end === "May 2024" ? "Mei 2024" : item.end,
  })),
  projects: DATA.projects.map((item) => ({
    ...item,
    description: PROJECT_DESCRIPTIONS[item.title] ?? item.description,
  })),
  designProjects: DATA.designProjects.map((item) => ({
    ...item,
    description: DESIGN_PROJECT_DESCRIPTIONS[item.title] ?? item.description,
  })),
  honors: DATA.honors.map((item, i) => ({
    ...item,
    title: HONOR_TITLES[i] ?? item.title,
    description: HONOR_DESCRIPTIONS[i] ?? item.description,
  })),
  certifications: DATA.certifications.map((item, i) => ({
    ...item,
    title: CERT_TITLES[i] ?? item.title,
    description: CERT_DESCRIPTIONS[i] ?? item.description,
  })),
  detailedCertificates: DATA.detailedCertificates.map((item, i) => ({
    ...item,
    title: DETAILED_CERT_TITLES[i] ?? item.title,
    description: DETAILED_CERT_DESCRIPTIONS[i] ?? item.description,
  })),
  navbar: DATA.navbar.map((item, i) => ({
    ...item,
    label: NAVBAR_LABELS[i] ?? item.label,
  })),
  stats: DATA.stats.map((item, i) => ({
    ...item,
    label: STAT_LABELS[i] ?? item.label,
  })),
  contact: {
    ...DATA.contact,
    social: {
      ...DATA.contact.social,
      email: { ...DATA.contact.social.email, name: "Kirim Email" },
      resume: { ...DATA.contact.social.resume, name: "Lihat CV" },
    },
  },
} as unknown as typeof DATA;
