import p5 from 'p5';
import {
  createElement,
  ArrowLeft,
  ArrowRight,
  Atom,
  Award,
  Bookmark,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Cpu,
  CreditCard,
  Dna,
  Flame,
  FlaskConical,
  Gamepad2,
  Gauge,
  HardDrive,
  Home,
  Info,
  Layers,
  ListChecks,
  Menu,
  Microscope,
  Monitor,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Search,
  Shield,
  Star,
  Sun,
  Target,
  Thermometer,
  Trophy,
  X,
  XCircle,
  Zap,
} from 'lucide';
import { addGamificationEvent } from './gamification.js';

const ICONS = {
  ArrowLeft,
  ArrowRight,
  Atom,
  Award,
  Bookmark,
  BookOpen,
  Calculator,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Cpu,
  CreditCard,
  Dna,
  Flame,
  FlaskConical,
  Gamepad2,
  Gauge,
  HardDrive,
  Home,
  Info,
  Layers,
  ListChecks,
  Menu,
  Microscope,
  Monitor,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Search,
  Shield,
  Star,
  Sun,
  Target,
  Thermometer,
  Trophy,
  X,
  XCircle,
  Zap,
};

export function iconHtml(name, size = 16, extraStyle = '', filled = false) {
  const def = ICONS[name];
  if (!def) return '';
  const el = createElement(def, {
    width: size,
    height: size,
    'stroke-width': 2,
    fill: filled ? 'currentColor' : 'none',
    'aria-hidden': 'true',
  });
  if (extraStyle) {
    el.setAttribute('style', extraStyle);
  }
  return el.outerHTML;
}

export function subjectIconHtml(subjectId, size = 18) {
  switch (subjectId) {
    case 'biology':
      return iconHtml('Microscope', size);
    case 'physics':
      return iconHtml('Gauge', size);
    case 'chemistry':
      return iconHtml('Atom', size);
    case 'informatics':
      return iconHtml('Cpu', size);
    case 'mathematics':
      return iconHtml('Calculator', size);
    default:
      return iconHtml('BookOpen', size);
  }
}

export function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function syncRangeFill(inputEl, color) {
  if (!inputEl) return;
  const min = parseFloat(inputEl.min || '0');
  const max = parseFloat(inputEl.max || '100');
  const val = parseFloat(inputEl.value || '0');
  const pct = max > min ? ((val - min) / (max - min)) * 100 : 0;
  inputEl.style.setProperty('--slider-pct', `${Math.max(0, Math.min(100, pct))}%`);
  if (color) inputEl.style.setProperty('--slider-color', color);
}

export function mountP5(container, sketchFn) {
  const instance = new p5((p) => {
    sketchFn(p, container);
  }, container);

  return () => {
    try {
      instance.remove();
    } catch {
      // Abaikan jika sudah dihapus
    }
  };
}

export const SUBJECTS = [
  {
    id: 'biology',
    name: 'Biologi',
    labTitle: 'Eksplorasi Dunia Fungi',
    grade: 'Kelas X SMA',
    topic: 'Kingdom Fungi: Struktur, Reproduksi & Klasifikasi',
    description:
      'Pelajari anatomi hifa dan miselium, bandingkan daur hidup seksual maupun aseksual, serta telusuri empat divisi utama jamur secara interaktif.',
    experiments: [
      'Anatomi Interaktif Struktur Jamur',
      'Simulasi Daur Reproduksi Seksual & Aseksual',
      'Eksplorasi Klasifikasi Divisi Fungi',
    ],
    primaryHex: '#059669',
    estimatedMinutes: 20,
  },
  {
    id: 'physics',
    name: 'Fisika',
    labTitle: 'Laboratorium Fisika Gerak (GLB & GLBB)',
    grade: 'Kelas X SMA',
    topic: 'Kinematika Gerak Lurus Beraturan & Berubah Beraturan',
    description:
      'Amati gerak benda di lintasan datar secara real-time, atur kecepatan awal serta percepatan, dan analisis grafik posisi-waktu maupun kecepatan-waktu.',
    experiments: [
      'Lintasan Gerak Mobil dengan Satuan SI',
      'Grafik Posisi terhadap Waktu (s-t)',
      'Grafik Kecepatan terhadap Waktu (v-t)',
    ],
    primaryHex: '#2563eb',
    estimatedMinutes: 25,
  },
  {
    id: 'chemistry',
    name: 'Kimia',
    labTitle: 'Laboratorium Atom & Ikatan Kimia',
    grade: 'Kelas X SMA',
    topic: 'Sifat Keperiodikan Unsur, Model Bohr & Ikatan Kimia',
    description:
      'Jelajahi tabel periodik interaktif, visualisasikan kulit elektron model Bohr, dan simulasikan transfer maupun pemakaian bersama elektron.',
    experiments: [
      'Tabel Periodik & Tren Keperiodikan Unsur',
      'Visualisasi Model Atom Bohr',
      'Simulasi Ikatan Ionik & Kovalen',
    ],
    primaryHex: '#d97706',
    estimatedMinutes: 25,
  },
  {
    id: 'informatics',
    name: 'Informatika',
    labTitle: 'Laboratorium Informatika & Komputasi',
    grade: 'Kelas X SMA',
    topic: 'IPO, Sistem Bilangan, Aritmatika Biner & Sistem Komputer',
    description:
      'Pelajari aliran data IPO, konversi sistem bilangan (Desimal, Biner, Oktal, Heksadesimal), operasi biner langkah demi langkah, arsitektur komputer, serta game edukasi interaktif.',
    experiments: [
      'Simulasi Alur Data IPO & Studi Kasus Teknologi',
      'Konversi Sistem Bilangan & Binary Conversion Challenge',
      'Operasi Biner (+, −, ×, ÷) & Binary Operation Battle',
      'Diagram Sistem Komputer, CPU-Memori & Build Your Computer',
    ],
    primaryHex: '#0891b2',
    estimatedMinutes: 30,
  },
  {
    id: 'mathematics',
    name: 'Matematika',
    labTitle: 'Penjelajah Persamaan Kuadrat',
    grade: 'Kelas X SMA',
    topic: 'Fungsi & Persamaan Kuadrat (y = ax² + bx + c)',
    description:
      'Ubah nilai koefisien a, b, dan c untuk melihat pergeseran kurva parabola, titik puncak, sumbu simetri, nilai diskriminan, serta akar real seketika.',
    experiments: [
      'Eksplorasi Grafik Parabola Interaktif',
      'Analisis Diskriminan (D > 0, D = 0, D < 0)',
      'Pelacakan Titik Puncak & Akar Persamaan',
    ],
    primaryHex: '#e11d48',
    estimatedMinutes: 20,
  },
];

export const SUBJECT_MAP = Object.fromEntries(SUBJECTS.map((s) => [s.id, s]));

export const LEARNING_MATERIALS = {
  biology: {
    introduction:
      'Fungi (jamur) merupakan organisme eukariotik heterotrof yang memiliki dinding sel tersusun dari kitin, tidak memiliki klorofil, dan memperoleh nutrisi dengan cara menyerap zat organik dari lingkungan (absorptif). Tubuh jamur multiseluler tersusun atas benang-benang halus disebut hifa yang bercabang membentuk miselium.',
    objectives: [
      'Mengidentifikasi bagian struktur tubuh jamur (spora, tubuh buah, hifa, septa, dan miselium) beserta fungsinya.',
      'Membedakan tahapan reproduksi aseksual (spora/fragmentasi) dan seksual (plasmogami, kariogami, meiosis) pada jamur.',
      'Mengklasifikasikan jamur ke dalam divisi Zygomycota, Ascomycota, Basidiomycota, serta memahami status historis Deuteromycota.',
    ],
    instructions: [
      'Pada tab Struktur Jamur, klik bagian tubuh jamur pada diagram atau daftar komponen untuk melihat nama dan fungsi biologisnya.',
      'Beralih ke tab Simulasi Reproduksi, pilih mode Aseksual atau Seksual, lalu tekan Putar Daur atau Berikutnya untuk menelusuri tiap fase daur hidup.',
      'Buka tab Klasifikasi untuk membandingkan ciri hifa, jenis spora seksual, dan contoh spesies dari tiap divisi fungi.',
    ],
    concepts: [
      {
        title: 'Hifa dan Miselium',
        summary:
          'Hifa adalah filamen seluler penyusun tubuh jamur (dapat bersepta atau senositik/tidak bersepta). Kumpulan hifa yang saling menjalin membentuk miselium untuk memperluas bidang penyerapan nutrisi.',
      },
      {
        title: 'Reproduksi Seksual 3 Tahap',
        summary:
          'Melibatkan fusi sitoplasma dua hifa berbeda jenis (plasmogami) membentuk fase dikariotik (n + n), peleburan inti sel (kariogami) menghasilkan zigot diploid (2n), dan pembelahan meiosis menghasilkan spora haploid (n).',
      },
      {
        title: 'Klasifikasi & Deuteromycota',
        summary:
          'Pengelompokan modern fungi didasarkan pada struktur spora seksual (zigospora, askospora, basidiospora). Deuteromycota adalah kelompok tradisional ("fungi imperfecti") bagi jamur yang dahulu belum diketahui fase seksualnya.',
      },
    ],
    assumptions:
      'Diagram struktur tubuh buah pada simulasi merepresentasikan model umum Basidiomycota bertudung untuk memudahkan identifikasi bagian makroskopis dan mikroskopis dalam pembelajaran SMA Kelas X.',
    references: [
      {
        title: 'Biologi SMA/MA Kelas X Kurikulum Merdeka — Bab Keanekaragaman Hayati & Fungi',
        source: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI',
      },
      {
        title: 'Campbell Biology (12th ed.) — Chapter 31: Fungi',
        source: 'Urry, Cain, Wasserman, Minorsky, & Orr (Pearson)',
      },
    ],
  },
  physics: {
    introduction:
      'Kinematika mempelajari gerak benda tanpa meninjau gaya penyebabnya. Dalam gerak lurus satu dimensi, kita membedakan Gerak Lurus Beraturan (GLB) dengan kecepatan konstan dan Gerak Lurus Berubah Beraturan (GLBB) dengan percepatan konstan menggunakan besaran posisi, perpindahan, kecepatan, dan waktu dalam Satuan Internasional (SI).',
    objectives: [
      'Membedakan karakteristik GLB (a = 0 m/s²) dan GLBB (a ≠ 0 m/s²) melalui pengamatan gerak lintasan.',
      'Menghitung posisi (s) dan kecepatan sesaat (v) benda pada waktu t tertentu menggunakan persamaan kinematika SI.',
      'Menafsirkan kemiringan grafik posisi-waktu (s-t) sebagai kecepatan dan kemiringan grafik kecepatan-waktu (v-t) sebagai percepatan.',
    ],
    instructions: [
      'Atur slider Kecepatan Awal (v₀) dalam satuan m/s, Percepatan (a) dalam m/s², serta Durasi Simulasi (t) dalam sekon.',
      'Tekan Mulai untuk menjalankan animasi mobil pada lintasan meteran dan amati perubahan grafik s-t dan v-t secara real-time.',
      'Gunakan tombol Jeda untuk membaca nilai tepat pada waktu tertentu, ubah kecepatan pemutaran bila perlu, atau tekan Reset untuk percobaan baru.',
    ],
    concepts: [
      {
        title: 'Gerak Lurus Beraturan (GLB)',
        summary:
          'Benda bergerak dengan kecepatan konstan (a = 0). Grafik s-t berbentuk garis lurus miring, sedangkan grafik v-t berupa garis horizontal datar.',
        formulaOrKey: 's = v · t',
      },
      {
        title: 'Gerak Lurus Berubah Beraturan (GLBB)',
        summary:
          'Benda mengalami perubahan kecepatan secara teratur setiap detik akibat percepatan konstan. Grafik s-t berbentuk kurva parabola dan grafik v-t berupa garis lurus miring.',
        formulaOrKey: 'v = v₀ + a·t  |  s = v₀·t + ½·a·t²',
      },
      {
        title: 'Makna Grafik Kinematika',
        summary:
          'Gradien (kemiringan) kurva s-t menyatakan kecepatan sesaat, sedangkan gradien kurva v-t menyatakan percepatan. Luas daerah di bawah kurva v-t sama dengan besar perpindahan.',
      },
    ],
    assumptions:
      'Simulasi memodelkan gerak satu dimensi tanpa gaya gesek udara maupun hambatan gulir roda, dengan percepatan tetap selama durasi pengamatan.',
    references: [
      {
        title: 'Fisika untuk SMA/MA Kelas X — Kinematika Gerak Lurus',
        source: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI',
      },
      {
        title: 'Fundamentals of Physics (11th ed.) — Motion Along a Straight Line',
        source: 'Halliday, Resnick, & Walker',
      },
    ],
  },
  chemistry: {
    introduction:
      'Sifat kimia suatu unsur ditentukan oleh jumlah elektron valensi pada kulit terluarnya. Kecenderungan jari-jari atom, energi ionisasi, afinitas elektron, dan keelektronegatifan berubah secara teratur dalam tabel periodik serta menentukan apakah dua atom membentuk ikatan ionik (serah-terima elektron) atau ikatan kovalen (pemakaian bersama elektron).',
    objectives: [
      'Menentukan konfigurasi elektron per kulit dan jumlah elektron valensi dari unsur-unsur golongan utama.',
      'Menjelaskan tren sifat keperiodikan unsur (jari-jari atom, energi ionisasi, keelektronegatifan, dan afinitas elektron) dalam satu periode maupun satu golongan.',
      'Membandingkan mekanisme pembentukan ikatan ionik (NaCl, MgO) dan ikatan kovalen (H₂, H₂O) menuju kestabilan oktet/duplet.',
    ],
    instructions: [
      'Pada bagian Tabel Periodik & Model Bohr, klik unsur untuk melihat nomor atom, konfigurasi elektron, elektron valensi, serta visualisasi inti dan kulit elektron.',
      'Gunakan pemilih tren periodik untuk melihat pola kenaikan atau penurunan sifat unsur pada periode dan golongan.',
      'Masuk ke tab Simulasi Ikatan Kimia, pilih pasangan senyawa (NaCl, MgO, H₂, atau H₂O), lalu jalankan tahap pembentukan ikatan.',
    ],
    concepts: [
      {
        title: 'Konfigurasi Bohr & Elektron Valensi',
        summary:
          'Elektron mengisi kulit K (maks. 2), L (maks. 8), M, dan seterusnya. Elektron di kulit terluar disebut elektron valensi yang berperan langsung dalam reaksi kimia.',
      },
      {
        title: 'Tren Keperiodikan Unsur',
        summary:
          'Dalam satu periode (kiri ke kanan), jari-jari atom mengecil sedangkan energi ionisasi dan keelektronegatifan cenderung meningkat karena muatan inti efektif bertambah.',
      },
      {
        title: 'Ikatan Ionik vs Kovalen',
        summary:
          'Ikatan ionik terjadi antara atom logam (melepas elektron → kation) dan nonlogam (menerima elektron → anion). Ikatan kovalen terbentuk melalui pemakaian bersama pasangan elektron antaratom nonlogam.',
      },
    ],
    assumptions:
      'Visualisasi atom menggunakan model kulit Bohr dua dimensi yang disederhanakan untuk tujuan edukasi Kelas X, bukan representasi fungsi gelombang orbital mekanika kuantum.',
    references: [
      {
        title: 'Kimia SMA/MA Kelas X — Struktur Atom, Sistem Periodik, dan Ikatan Kimia',
        source: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI',
      },
      {
        title: 'Chemistry: The Central Science (14th ed.) — Periodic Properties & Chemical Bonding',
        source: 'Brown, LeMay, Bursten, Murphy, & Woodward',
      },
    ],
  },
  informatics: {
    introduction:
      'Informatika SMA Kelas X memadukan cara kerja perangkat keras-lunak komputer dan representasi data digital. Setiap sistem komputasi bekerja mengikuti alur Input → Process → Output → Storage (IPOS), mengolah informasi dalam bentuk sistem bilangan (biner, oktal, desimal, heksadesimal), dan mengeksekusi operasi aritmatika biner melalui komponen CPU, RAM, serta ROM.',
    objectives: [
      'Menguraikan aliran Input, Process, Output, dan Storage (IPOS) serta peran Hardware, Software, dan Brainware.',
      'Mengonversi bilangan antar basis Desimal (10), Biner (2), Oktal (8), dan Heksadesimal (16) beserta nilai tempatnya.',
      'Menyelesaikan penjumlahan, pengurangan, perkalian, dan pembagian bilangan biner lengkap dengan konsep carry dan borrow.',
      'Menjelaskan cara kerja CPU (CU, ALU, Register), fungsi RAM serta ROM, dan interaksi komponen sistem komputer.',
    ],
    instructions: [
      'Pada Tab Alur Kerja IPO, uji masukan nilai A & B serta pilih studi kasus Kalkulator, ATM, atau Sensor Suhu.',
      'Pada Tab Sistem Bilangan, masukkan angka pada kalkulator konversi untuk melihat nilai tempat, langkah perhitungan, lalu mainkan Binary Conversion Challenge.',
      'Pada Tab Aritmatika Biner, amati proses carry dan borrow bit demi bit, kerjakan latihan bertahap, dan taklukkan Binary Operation Battle.',
      'Pada Tab Sistem Komputer, klik diagram komponen, jalankan simulasi siklus CPU Fetch-Decode-Execute, dan rakit komputer di game Build Your Computer.',
    ],
    concepts: [
      {
        title: 'Sistem Bilangan (Basis 2, 8, 10, 16)',
        summary:
          'Komputer memproses seluruh data sebagai bit biner (basis 2). Oktal (basis 8 = 3 bit) dan Heksadesimal (basis 16 = 4 bit) digunakan untuk meringkas representasi biner panjang pada alamat memori maupun warna RGB.',
      },
      {
        title: 'Aritmatika Biner & Carry/Borrow',
        summary:
          'ALU di dalam CPU menghitung operasi biner: 1 + 1 = 10₂ (tulis 0, simpan carry 1), sedangkan pengurangan 0 − 1 meminjam nilai 2 (borrow 1) dari posisi bit di sebelah kirinya.',
      },
      {
        title: 'Arsitektur IPOS, CPU & Memori',
        summary:
          'Hardware (Input, CPU [CU, ALU, Register], RAM/ROM, Storage, Output), Software (OS & aplikasi), dan Brainware (pengguna) bekerja terpadu menjalankan siklus Fetch → Decode → Execute → Store.',
      },
    ],
    assumptions:
      'Kalkulator sistem bilangan dan operasi biner beroperasi pada bilangan bulat positif hingga 12–16 bit agar visualisasi nilai tempat, carry, dan borrow tetap jernih bagi pembelajaran Kelas X.',
    references: [
      {
        title: 'Informatika SMA/MA Kelas X Kurikulum Merdeka — Sistem Komputer & Berpikir Komputasional',
        source: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI',
      },
      {
        title: 'Computer Science: An Overview (13th ed.)',
        source: 'J. Glenn Brookshear & Dennis Brylow',
      },
    ],
  },
  mathematics: {
    introduction:
      'Persamaan kuadrat merupakan persamaan polinomial berderajat dua dengan bentuk umum fungsi f(x) = ax² + bx + c (di mana a ≠ 0). Grafik fungsi kuadrat selalu berbentuk parabola yang arah bukaan, posisi titik puncak, sumbu simetri, serta banyaknya akar realnya ditentukan secara eksak oleh koefisien a, b, dan c.',
    objectives: [
      'Menganalisis pengaruh koefisien a, b, dan c terhadap bentuk dan posisi grafik parabola y = ax² + bx + c.',
      'Menghitung nilai diskriminan D = b² − 4ac untuk menentukan banyaknya akar real persamaan kuadrat.',
      'Menentukan koordinat titik puncak (-b/2a, f(-b/2a)) dan persamaan garis sumbu simetri x = -b/2a.',
    ],
    instructions: [
      'Geser slider koefisien a, b, dan c (nilai a otomatis dijaga agar tidak bernilai nol sehingga kurva tetap merupakan persamaan kuadrat).',
      'Amati perubahan grafik parabola, garis sumbu simetri putus-putus, titik puncak, serta titik potong sumbu-X secara langsung.',
      'Coba atur parameter hingga memperoleh kondisi D > 0, D = 0, dan D < 0, lalu periksa hasil perhitungan akar di panel analisis.',
    ],
    concepts: [
      {
        title: 'Peran Koefisien a, b, dan c',
        summary:
          'Koefisien a menentukan arah bukaan (a > 0 ke atas, a < 0 ke bawah) dan kelengkungan parabola; b menggeser sumbu simetri secara horizontal; c menentukan titik potong sumbu-Y di (0, c).',
      },
      {
        title: 'Diskriminan & Akar Real',
        summary:
          'Nilai D = b² − 4ac menentukan kedudukan parabola terhadap sumbu-X: D > 0 memotong di dua titik, D = 0 menyinggung di satu titik, dan D < 0 tidak memotong sumbu-X.',
        formulaOrKey: 'x = (-b ± √D) / (2a)',
      },
      {
        title: 'Titik Puncak & Sumbu Simetri',
        summary:
          'Sumbu simetri membagi parabola menjadi dua bagian identik melalui absis xp = -b/(2a), dengan nilai ekstrem yp = a(xp)² + b(xp) + c.',
        formulaOrKey: 'xp = -b / (2a)',
      },
    ],
    assumptions:
      'Nilai a dibatasi agar selalu memenuhi |a| ≥ 0,5 (a ≠ 0) karena apabila a = 0 maka fungsi berubah menjadi persamaan garis lurus (linear), bukan kuadrat.',
    references: [
      {
        title: 'Matematika SMA/MA Kelas X Kurikulum Merdeka — Fungsi Kuadrat',
        source: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi RI',
      },
      {
        title: 'Algebra and Trigonometry — Quadratic Functions and Their Graphs',
        source: 'OpenStax Rice University',
      },
    ],
  },
};

export const QUIZ_QUESTIONS = {
  biology: [
    {
      id: 'bio-1',
      conceptTag: 'Karakteristik Fungi',
      question:
        'Mengapa jamur (Fungi) tidak dimasukkan ke dalam kingdom Plantae meskipun sebagian besar hidup menempel pada substrat seperti tumbuhan?',
      options: [
        'Jamur memiliki dinding sel dari kitin, tidak berklorofil, dan bersifat heterotrof absorptif',
        'Jamur selalu bersifat uniseluler dan tidak memiliki inti sel sejati',
        'Jamur mampu melakukan fotosintesis hanya pada malam hari',
        'Jamur bernapas menggunakan stomata pada bagian tudungnya',
      ],
      correctIndex: 0,
      explanation:
        'Berbeda dari tumbuhan yang berdinding sel selulosa dan berklorofil (autotrof), jamur memiliki dinding sel dari kitin serta memperoleh makanan secara heterotrof dengan menyerap zat organik terlarut.',
    },
    {
      id: 'bio-2',
      conceptTag: 'Struktur Hifa',
      question:
        'Fungsi utama jalinan benang miselium yang tumbuh menyebar di dalam substrat (seperti kayu lapuk atau tanah) adalah...',
      options: [
        'Menghasilkan spora seksual secara langsung di udara terbuka',
        'Memperluas permukaan penyerapan air dan nutrisi hasil penguraian enzimatis',
        'Melindungi tubuh buah dari paparan sinar ultraviolet',
        'Mengangkut gas oksigen dari tudung menuju spora',
      ],
      correctIndex: 1,
      explanation:
        'Miselium adalah kumpulan hifa vegetatif yang bercabang luas untuk mensekresikan enzim pencernaan ekstraseluler dan menyerap nutrien dari substrat.',
    },
    {
      id: 'bio-3',
      conceptTag: 'Reproduksi Seksual',
      question:
        'Pada siklus reproduksi seksual jamur tingkat tinggi (Ascomycota & Basidiomycota), fase ketika dua sitoplasma hifa telah menyatu tetapi kedua inti sel haploid belum melebur disebut...',
      options: [
        'Fase diploid (2n) pasca-kariogami',
        'Fase dikariotik (n + n) setelah plasmogami',
        'Fase konidiospora aseksual',
        'Fase fragmentasi miselium primer',
      ],
      correctIndex: 1,
      explanation:
        'Plasmogami menyatukan sitoplasma dua hifa kompatibel tanpa langsung menyatukan nukleusnya, sehingga terbentuk sel berinti dua (dikariotik, n + n) sebelum tahap kariogami.',
    },
    {
      id: 'bio-4',
      conceptTag: 'Klasifikasi Fungi',
      question:
        'Jamur tempe (Rhizopus oryzae) memiliki hifa tidak bersepta (senositik) dan menghasilkan spora seksual hasil peleburan dua gametangium. Jamur ini termasuk divisi...',
      options: ['Ascomycota', 'Basidiomycota', 'Zygomycota', 'Deuteromycota'],
      correctIndex: 2,
      explanation:
        'Rhizopus oryzae merupakan anggota Zygomycota yang berciri khas hifa senositik (tidak bersepta) dan membentuk zigospora saat reproduksi seksual.',
    },
    {
      id: 'bio-5',
      conceptTag: 'Deuteromycota',
      question:
        'Dalam sistem klasifikasi klasik, mengapa beberapa spesies jamur pernah dikelompokkan ke dalam divisi Deuteromycota ("fungi imperfecti")?',
      options: [
        'Karena jamur tersebut tidak memiliki dinding sel maupun hifa',
        'Karena jamur tersebut hanya ditemukan di perairan laut dalam',
        'Karena cara reproduksi seksualnya belum teramati atau belum diketahui',
        'Karena jamur tersebut merupakan hasil simbiosis dengan bakteri hijau-biru',
      ],
      correctIndex: 2,
      explanation:
        'Deuteromycota adalah takson tradisional untuk menampung jamur yang hanya diketahui reproduksi aseksualnya. Apabila fase seksualnya ditemukan melalui riset lanjutan, jamur tersebut dipindahkan ke Ascomycota atau Basidiomycota.',
    },
  ],
  physics: [
    {
      id: 'phy-1',
      conceptTag: 'GLB',
      question:
        'Sebuah kendaraan bergerak lurus beraturan (GLB) dengan kecepatan tetap 12 m/s selama 15 sekon. Berapakah perpindahan yang ditempuh kendaraan tersebut?',
      options: ['120 meter', '150 meter', '180 meter', '225 meter'],
      correctIndex: 2,
      explanation:
        'Pada GLB (a = 0), perpindahan dihitung dengan s = v × t = 12 m/s × 15 s = 180 meter.',
    },
    {
      id: 'phy-2',
      conceptTag: 'GLBB',
      question:
        'Jika sebuah benda mula-mula bergerak dengan kecepatan awal v₀ = 4 m/s dan mengalami percepatan tetap a = 2 m/s², berapakah kecepatannya setelah t = 5 sekon?',
      options: ['10 m/s', '14 m/s', '20 m/s', '29 m/s'],
      correctIndex: 1,
      explanation:
        'Menggunakan persamaan GLBB v = v₀ + a·t, diperoleh v = 4 + (2 × 5) = 14 m/s.',
    },
    {
      id: 'phy-3',
      conceptTag: 'Grafik s-t',
      question:
        'Bagaimana bentuk grafik posisi terhadap waktu (s-t) untuk benda yang bergerak lurus berubah beraturan (GLBB) dengan percepatan positif konstan?',
      options: [
        'Garis lurus horizontal sejajar sumbu waktu',
        'Garis lurus miring ke atas dengan gradien konstan',
        'Kurva parabola melengkung ke atas karena posisi sebanding dengan t²',
        'Garis zig-zag naik turun secara periodik',
      ],
      correctIndex: 2,
      explanation:
        'Karena persamaan posisi GLBB adalah s = v₀t + ½at² (fungsi kuadrat terhadap t), grafik s-t membentuk kurva parabola.',
    },
    {
      id: 'phy-4',
      conceptTag: 'Grafik v-t',
      question:
        'Dalam grafik kecepatan terhadap waktu (v-t), besaran fisika apa yang diwakili oleh kemiringan (gradien) garis grafik tersebut?',
      options: [
        'Jarak tempuh total',
        'Percepatan benda',
        'Kecepatan rata-rata',
        'Massa jenis benda',
      ],
      correctIndex: 1,
      explanation:
        'Gradien grafik v-t adalah Δv / Δt, yang secara definisi merupakan percepatan (a). Sedangkan luas daerah di bawah grafik v-t adalah perpindahan (s).',
    },
    {
      id: 'phy-5',
      conceptTag: 'Perlambatan GLBB',
      question:
        'Sebuah mobil melaju dengan kecepatan awal 20 m/s lalu direm hingga mengalami percepatan -4 m/s². Berapa jarak yang ditempuh mobil dalam 3 sekon pertama pengereman?',
      options: ['42 meter', '48 meter', '60 meter', '78 meter'],
      correctIndex: 0,
      explanation:
        'Dengan s = v₀t + ½at², maka s = (20 × 3) + ½(-4)(3²) = 60 - 18 = 42 meter.',
    },
  ],
  chemistry: [
    {
      id: 'chem-1',
      conceptTag: 'Konfigurasi & Valensi',
      question:
        'Unsur Magnesium (₁₂Mg) memiliki nomor atom 12. Berdasarkan model kulit Bohr, bagaimana konfigurasi elektron dan jumlah elektron valensinya?',
      options: [
        '2 · 8 · 2 dengan 2 elektron valensi',
        '2 · 6 · 4 dengan 4 elektron valensi',
        '2 · 8 · 8 dengan 8 elektron valensi',
        '2 · 10 dengan 10 elektron valensi',
      ],
      correctIndex: 0,
      explanation:
        'Kulit K terisi maksimal 2 elektron, kulit L terisi maksimal 8 elektron, dan sisa 2 elektron menempati kulit M sebagai elektron valensi (konfigurasi 2 · 8 · 2).',
    },
    {
      id: 'chem-2',
      conceptTag: 'Sifat Keperiodikan',
      question:
        'Dalam satu periode dari kiri ke kanan (misalnya dari Na ke Cl pada Periode 3), mengapa jari-jari atom cenderung mengecil?',
      options: [
        'Jumlah kulit elektron bertambah banyak sehingga atom mengerut',
        'Muatan inti positif bertambah pada jumlah kulit yang sama sehingga tarikan terhadap elektron makin kuat',
        'Jumlah neutron di inti berkurang drastis',
        'Elektron valensi berpindah keluar dari atom',
      ],
      correctIndex: 1,
      explanation:
        'Unsur seperiode memiliki jumlah kulit elektron yang sama, tetapi nomor atom (jumlah proton di inti) meningkat sehingga tarikan elektrostatik inti terhadap kulit terluar lebih kuat dan jari-jari mengecil.',
    },
    {
      id: 'chem-3',
      conceptTag: 'Ikatan Ionik',
      question:
        'Pada pembentukan garam dapur (NaCl), apa yang terjadi antara atom Natrium (₁₁Na) dan Klorin (₁₇Cl)?',
      options: [
        'Na dan Cl memakai bersama dua pasang elektron valensi',
        'Cl melepaskan 1 elektron kepada Na sehingga terbentuk ion Na⁻ dan Cl⁺',
        'Na melepas 1 elektron ke Cl sehingga terbentuk kation Na⁺ dan anion Cl⁻ yang tarik-menarik elektrostatis',
        'Kedua atom saling bertukar proton di dalam intinya',
      ],
      correctIndex: 2,
      explanation:
        'Na (2·8·1) lebih stabil jika melepas 1 elektron menjadi Na⁺ (2·8), sedangkan Cl (2·8·7) menangkap 1 elektron menjadi Cl⁻ (2·8·8). Gaya tarik elektrostatis antarion membentuk ikatan ionik.',
    },
    {
      id: 'chem-4',
      conceptTag: 'Ikatan Kovalen',
      question:
        'Mengapa dua atom Hidrogen (₁H) membentuk molekul H₂ melalui ikatan kovalen, bukan ikatan ionik?',
      options: [
        'Kedua atom H memiliki keelektronegatifan yang sama sehingga lebih stabil dengan memakai bersama sepasang elektron untuk mencapai konfigurasi duplet',
        'Hidrogen merupakan logam alkali yang sangat reaktif terhadap sesamanya',
        'Satu atom H memiliki tujuh elektron valensi yang siap dilepaskan',
        'Proton pada inti H saling menarik satu sama lain',
      ],
      correctIndex: 0,
      explanation:
        'Kedua atom H identik dan memiliki tarikan elektron yang sama kuat (selisih keelektronegatifan = 0), sehingga keduanya berbagi sepasang elektron bersama agar masing-masing mencapai aturan duplet (2 elektron).',
    },
    {
      id: 'chem-5',
      conceptTag: 'Ikatan pada MgO',
      question:
        'Dalam senyawa Magnesium Oksida (MgO), berapa banyak elektron yang ditransfer dari setiap atom Mg (₁₂Mg) ke atom O (₈O)?',
      options: [
        '1 elektron',
        '2 elektron sehingga terbentuk ion Mg²⁺ dan O²⁻',
        '4 elektron secara bersamaan',
        'Tidak ada transfer elektron karena keduanya unsur nonlogam',
      ],
      correctIndex: 1,
      explanation:
        'Atom Mg (2·8·2) melepas 2 elektron valensinya agar mencapai oktet menjadi Mg²⁺, dan diterima oleh atom O (2·6) agar menjadi ion oksida O²⁻ (2·8).',
    },
  ],
  informatics: [
    {
      id: 'inf-1',
      conceptTag: 'Model IPO',
      question:
        'Saat siswa mengetikkan angka "12" dan "4" lalu memilih tombol "+" pada kalkulator hingga muncul "16" di layar, tahapan Process terjadi ketika...',
      options: [
        'Jari menekan tombol angka 1 dan 2 pada keypad',
        'Layar LCD menampilkan karakter angka 16',
        'Unit logika aritmetika (ALU) menjumlahkan nilai 12 dan 4 sesuai instruksi operasi tambah',
        'Baterai kalkulator mengisi daya panel surya',
      ],
      correctIndex: 2,
      explanation:
        'Menekan tombol adalah tahap Input, layar LCD adalah tahap Output, sedangkan penjumlahan kedua nilai oleh ALU merupakan tahap Process.',
    },
    {
      id: 'inf-2',
      conceptTag: 'Studi Kasus ATM',
      question:
        'Pada mesin ATM, ketika nasabah memasukkan kartu dan PIN kemudian mesin memeriksa kecocokan PIN dengan basis data bank sebelum mengizinkan penarikan tunai, fungsi pemeriksaan PIN tersebut termasuk tahap...',
      options: ['Output fisik', 'Process (validasi logika)', 'Input mekanis', 'Penyimpanan permanen kertas'],
      correctIndex: 1,
      explanation:
        'Validasi atau pembandingan PIN terhadap data tersimpan adalah operasi logika komputasi yang berlangsung pada tahap Process.',
    },
    {
      id: 'inf-3',
      conceptTag: 'Sensor Suhu Digital',
      question:
        'Manakah urutan komponen IPO yang paling tepat untuk sebuah termometer ruangan digital?',
      options: [
        'Input: layar angka · Process: baterai · Output: termistor',
        'Input: termistor pendeteksi panas · Process: mikrokontroler mengonversi sinyal analog ke suhu °C · Output: layar LCD menampilkan angka suhu',
        'Input: kipas pendingin · Process: layar LCD · Output: kabel USB',
        'Input: angka suhu · Process: tombol reset · Output: panas ruangan',
      ],
      correctIndex: 1,
      explanation:
        'Sensor termistor menerima besaran fisik suhu sebagai Input, mikrokontroler menghitung nilai suhu dalam Process, dan layar LCD menampilkannya sebagai Output.',
    },
    {
      id: 'inf-4',
      conceptTag: 'Penanganan Kesalahan Algoritma',
      question:
        'Dalam sistem komputasi yang baik, apa yang harus dilakukan tahap Process apabila pengguna memberikan Input pembagian dengan angka nol (misalnya 10 ÷ 0)?',
      options: [
        'Menghasilkan angka acak agar program tetap berjalan',
        'Mematikan seluruh perangkat keras komputer secara paksa',
        'Mendeteksi kondisi tak terdefinisi dan mengirimkan pesan galat yang jelas ke tahap Output',
        'Mengubah tanda pembagian menjadi perkalian secara diam-diam',
      ],
      correctIndex: 2,
      explanation:
        'Pembagian dengan nol tidak terdefinisi secara matematis. Algoritma yang aman harus melakukan pengecekan kondisi (validasi) pada tahap Process dan menyampaikan pesan kesalahan informatif.',
    },
    {
      id: 'inf-5',
      conceptTag: 'Konsep Algoritma',
      question:
        'Mengapa urutan langkah instruksi (algoritma) pada tahap Process sangat menentukan kebenaran Output sebuah program?',
      options: [
        'Karena komputer hanya mengeksekusi instruksi secara tepat dan berurutan sesuai logika yang diprogram',
        'Karena tahap Input tidak pernah memengaruhi hasil akhir',
        'Karena layar Output dapat memperbaiki kesalahan logika secara otomatis',
        'Karena semua operasi aritmetika selalu bersifat komutatif termasuk pembagian',
      ],
      correctIndex: 0,
      explanation:
        'Komputer bekerja secara deterministik mengikuti urutan algoritma. Kesalahan urutan atau operator pada tahap Process akan menghasilkan keluaran yang salah (Garbage In / Wrong Logic, Garbage Out).',
    },
    {
      id: 'inf-6',
      conceptTag: 'Sistem Bilangan',
      question:
        'Berapakah representasi bilangan biner (basis 2) dan heksadesimal (basis 16) dari bilangan desimal 45₁₀?',
      options: [
        '101101₂ dan 2D₁₆',
        '101011₂ dan 2B₁₆',
        '110101₂ dan 35₁₆',
        '101110₂ dan 2E₁₆',
      ],
      correctIndex: 0,
      explanation:
        '45 = 32 + 8 + 4 + 1 = 101101₂. Jika dikelompokkan 4 bit dari kanan: 0010 (2) dan 1101 (13 = D), sehingga dalam heksadesimal bernilai 2D₁₆.',
    },
    {
      id: 'inf-7',
      conceptTag: 'Aritmatika Biner',
      question:
        'Berapakah hasil penjumlahan bilangan biner 1011₂ + 111₂ beserta nilai desimal pembandingnya?',
      options: [
        '10010₂ (18₁₀)',
        '10001₂ (17₁₀)',
        '11010₂ (26₁₀)',
        '10100₂ (20₁₀)',
      ],
      correctIndex: 0,
      explanation:
        '1011₂ bernilai 11₁₀ dan 111₂ bernilai 7₁₀. Penjumlahannya adalah 11 + 7 = 18₁₀ = 10010₂ dengan carry berantai dari bit paling kanan.',
    },
    {
      id: 'inf-8',
      conceptTag: 'Sistem Komputer',
      question:
        'Manakah perbedaan yang paling tepat antara memori RAM dan ROM pada sebuah sistem komputer?',
      options: [
        'RAM bersifat volatile untuk data kerja yang sedang aktif, sedangkan ROM bersifat non-volatile berisi firmware awal saat komputer menyala',
        'RAM hanya bisa dibaca sekali oleh pabrik, sedangkan ROM dipakai menyimpan video berkapasitas terabita',
        'RAM adalah bagian dari perangkat lunak, sedangkan ROM adalah bagian dari brainware',
        'RAM bekerja lebih lambat daripada hard disk, sedangkan ROM mengeksekusi perhitungan ALU',
      ],
      correctIndex: 0,
      explanation:
        'RAM (Random Access Memory) menyimpan program/data aktif sementara dan isinya hilang saat daya mati (volatile), sedangkan ROM menyimpan instruksi permanen seperti BIOS/UEFI untuk memulai sistem.',
    },
  ],
  mathematics: [
    {
      id: 'math-1',
      conceptTag: 'Syarat Persamaan Kuadrat',
      question:
        'Mengapa pada bentuk umum persamaan kuadrat y = ax² + bx + c disyaratkan bahwa nilai koefisien a ≠ 0?',
      options: [
        'Agar grafik parabola selalu memotong sumbu-X di dua titik',
        'Karena jika a = 0, suku x² hilang sehingga persamaannya menjadi persamaan linear (garis lurus), bukan kuadrat',
        'Karena nilai diskriminan selalu menjadi negatif jika a = 0',
        'Agar titik puncak selalu berada di kuadran pertama',
      ],
      correctIndex: 1,
      explanation:
        'Suku ax² adalah penciri derajat dua. Apabila a = 0, persamaan menyusut menjadi y = bx + c yang grafiknya berupa garis lurus.',
    },
    {
      id: 'math-2',
      conceptTag: 'Diskriminan',
      question:
        'Diketahui fungsi kuadrat y = x² − 6x + 9. Tanpa menggambar grafiknya terlebih dahulu, bagaimana kedudukan kurva terhadap sumbu-X berdasarkan nilai diskriminan (D)?',
      options: [
        'Memotong sumbu-X di dua titik berbeda karena D > 0',
        'Menyinggung sumbu-X di tepat satu titik karena D = 0',
        'Tidak memotong maupun menyinggung sumbu-X karena D < 0',
        'Selalu membuka ke bawah karena nilai b negatif',
      ],
      correctIndex: 1,
      explanation:
        'D = b² − 4ac = (-6)² − 4(1)(9) = 36 − 36 = 0. Karena D = 0, parabola menyinggung sumbu-X di tepat satu titik (x = 3).',
    },
    {
      id: 'math-3',
      conceptTag: 'Titik Puncak & Sumbu Simetri',
      question:
        'Tentukan koordinat titik puncak (ekstrem) dari fungsi kuadrat y = 2x² − 8x + 5.',
      options: ['(2, -3)', '(-2, 29)', '(4, 5)', '(2, 3)'],
      correctIndex: 0,
      explanation:
        'Sumbu simetri x = -b / (2a) = -(-8) / (2 × 2) = 8 / 4 = 2. Substitusi x = 2 menghasilkan y = 2(2²) − 8(2) + 5 = 8 − 16 + 5 = -3. Jadi titik puncaknya adalah (2, -3).',
    },
    {
      id: 'math-4',
      conceptTag: 'Pengaruh Koefisien a & c',
      question:
        'Jika koefisien a diubah dari +1 menjadi -2 sementara b = 0 dan c = 4 tetap, perubahan apa yang terjadi pada grafik parabola?',
      options: [
        'Parabola berbalik membuka ke bawah dan kurvanya menjadi lebih sempit (curam), dengan titik potong sumbu-Y tetap di (0, 4)',
        'Parabola bergeser ke kiri sejauh 2 satuan dan membuka ke atas',
        'Titik potong sumbu-Y berpindah ke (0, -2)',
        'Parabola berubah menjadi garis lurus horizontal',
      ],
      correctIndex: 0,
      explanation:
        'Tanda negatif pada a membalik arah bukaan menjadi ke bawah, nilai |a| yang makin besar membuat kurva lebih ramping, dan nilai c = 4 mempertahankan perpotongan sumbu-Y di (0, 4).',
    },
    {
      id: 'math-5',
      conceptTag: 'Akar Persamaan Kuadrat',
      question:
        'Berapakah akar-akar real dari persamaan kuadrat x² − 5x + 6 = 0?',
      options: [
        'x = -2 dan x = -3',
        'x = 2 dan x = 3',
        'x = 1 dan x = 6',
        'Tidak memiliki akar real',
      ],
      correctIndex: 1,
      explanation:
        'Dengan rumus kuadratik atau pemfaktoran (x − 2)(x − 3) = 0, diperoleh D = (-5)² − 4(1)(6) = 1 > 0 dengan dua akar real x = 2 dan x = 3.',
    },
  ],
};

// LocalStorage Persistence
const STORAGE_KEY = 'edulab_interactive_progress_v1';

const DEFAULT_PROGRESS = {
  visitedLabs: [],
  recentLabs: [],
  bookmarks: [],
  completedExperiments: {
    biology: false,
    physics: false,
    chemistry: false,
    informatics: false,
    mathematics: false,
  },
  quizScores: {},
  theme: 'light',
};

export function loadProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_PROGRESS);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_PROGRESS),
      ...parsed,
      completedExperiments: {
        ...DEFAULT_PROGRESS.completedExperiments,
        ...(parsed.completedExperiments || {}),
      },
      quizScores: {
        ...(parsed.quizScores || {}),
      },
    };
  } catch {
    return structuredClone(DEFAULT_PROGRESS);
  }
}

export function saveProgress(progress) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }
}

export function recordLabVisit(current, subjectId) {
  const visitedLabs = current.visitedLabs.includes(subjectId)
    ? current.visitedLabs
    : [...current.visitedLabs, subjectId];
  const recentLabs = [subjectId, ...current.recentLabs.filter((id) => id !== subjectId)].slice(0, 4);
  const next = { ...current, visitedLabs, recentLabs };
  saveProgress(next);
  return next;
}

export function toggleBookmarkProgress(current, subjectId) {
  const exists = current.bookmarks.includes(subjectId);
  const bookmarks = exists
    ? current.bookmarks.filter((id) => id !== subjectId)
    : [...current.bookmarks, subjectId];
  const next = { ...current, bookmarks };
  saveProgress(next);
  return next;
}

export function markExperimentCompleted(current, subjectId) {
  if (current.completedExperiments[subjectId]) return current;
  const next = {
    ...current,
    completedExperiments: {
      ...current.completedExperiments,
      [subjectId]: true,
    },
  };
  saveProgress(next);
  return next;
}

export function saveQuizResult(current, subjectId, score, total) {
  const prevBest = current.quizScores[subjectId]?.score ?? -1;
  const bestScore = Math.max(prevBest, score);
  const next = {
    ...current,
    quizScores: {
      ...current.quizScores,
      [subjectId]: {
        score: bestScore,
        total,
        updatedAt: new Date().toISOString(),
      },
    },
  };
  saveProgress(next);
  return next;
}

export function calculateOverallCompletion(progress) {
  const subjects = ['biology', 'physics', 'chemistry', 'informatics', 'mathematics'];
  let completedCount = 0;
  const totalMilestones = subjects.length * 2;
  for (const id of subjects) {
    if (progress.completedExperiments[id]) completedCount += 1;
    const quiz = progress.quizScores[id];
    if (quiz && quiz.score >= Math.ceil(quiz.total * 0.6)) completedCount += 1;
  }
  return {
    percent: Math.round((completedCount / totalMilestones) * 100),
    completedCount,
    totalMilestones,
  };
}

/**
 * Membangun kerangka Laboratorium Virtual standar (Header, Tujuan/Petunjuk,
 * Wadah Simulasi Utama, Konsep Ilmiah, Asumsi & Referensi, serta Kuis Evaluasi).
 */
export function renderLabShell(rootEl, ctx, mountSimulationFn) {
  const { subjectId, getState, actions } = ctx;
  const subject = SUBJECT_MAP[subjectId];
  const material = LEARNING_MATERIALS[subjectId];
  const questions = QUIZ_QUESTIONS[subjectId] || [];

  const progress = getState().progress;
  const isBookmarked = progress.bookmarks.includes(subjectId);
  const isCompleted = progress.completedExperiments[subjectId];

  rootEl.innerHTML = `
    <div class="page-container animate-enter">
      <div class="lab-header">
        <div class="lab-header-top">
          <button type="button" class="btn btn-secondary btn-sm" id="lab-back-btn">
            ${iconHtml('ArrowLeft', 14)}
            <span>Kembali ke Beranda</span>
          </button>

          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="btn btn-secondary btn-sm ${isBookmarked ? 'is-active' : ''}" id="lab-bookmark-btn" aria-pressed="${isBookmarked}">
              ${iconHtml('Bookmark', 14, '', isBookmarked)}
              <span id="lab-bookmark-label">${isBookmarked ? 'Tersimpan di Favorit' : 'Simpan Favorit'}</span>
            </button>
            <button type="button" class="btn btn-secondary btn-sm ${isCompleted ? 'is-active' : ''}" id="lab-complete-btn">
              ${iconHtml('CheckCircle2', 14)}
              <span id="lab-complete-label">${isCompleted ? 'Eksperimen Selesai' : 'Tandai Selesai'}</span>
            </button>
          </div>
        </div>

        <div class="lab-title-row">
          <div class="subject-icon-box accent-box-${subjectId}">
            ${subjectIconHtml(subjectId, 22)}
          </div>
          <div>
            <div class="subject-card-meta">
              <span class="accent-${subjectId}" style="font-weight:600;">${escapeHtml(subject.name)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(subject.grade)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(subject.topic)}</span>
            </div>
            <h1 class="lab-title">${escapeHtml(subject.labTitle)}</h1>
            <p class="lab-intro">${escapeHtml(material.introduction)}</p>
          </div>
        </div>

        <div style="margin-top:16px;">
          <button type="button" class="btn btn-secondary btn-sm" id="lab-guide-toggle" aria-expanded="false">
            ${iconHtml('ListChecks', 15, 'color:var(--accent-blue-text);')}
            <span>Tujuan Pembelajaran &amp; Petunjuk Eksperimen</span>
            <span id="lab-guide-chevron">${iconHtml('ChevronDown', 15)}</span>
          </button>

          <div id="lab-guide-panel" class="card guide-panel hidden">
            <div>
              <h2 style="font-size:14px;font-weight:600;">Tujuan Pembelajaran</h2>
              <ul style="margin:10px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px;font-size:13px;color:var(--text-secondary);">
                ${material.objectives
                  .map(
                    (obj, idx) => `
                  <li style="display:flex;gap:10px;align-items:flex-start;">
                    <span class="font-mono" style="font-size:12px;font-weight:600;color:var(--accent-blue-text);margin-top:2px;">0${idx + 1}</span>
                    <span>${escapeHtml(obj)}</span>
                  </li>
                `
                  )
                  .join('')}
              </ul>
            </div>
            <div>
              <h2 style="font-size:14px;font-weight:600;">Langkah Percobaan</h2>
              <ol style="margin:10px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:8px;font-size:13px;color:var(--text-secondary);">
                ${material.instructions
                  .map(
                    (step, idx) => `
                  <li style="display:flex;gap:10px;align-items:flex-start;">
                    <span class="font-mono" style="font-size:12px;font-weight:600;color:var(--text-muted);margin-top:2px;">${idx + 1}.</span>
                    <span>${escapeHtml(step)}</span>
                  </li>
                `
                  )
                  .join('')}
              </ol>
            </div>
          </div>
        </div>
      </div>

      <section id="lab-sim-mount" aria-label="Simulasi interaktif ${escapeHtml(subject.name)}"></section>

      <section class="lab-grid-12">
        <div class="card col-span-8">
          <div style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;">
            ${iconHtml('BookOpen', 16, 'color:var(--accent-blue-text);')}
            <h2>Konsep Ilmiah Utama</h2>
          </div>
          <div style="margin-top:16px;display:flex;flex-direction:column;gap:14px;">
            ${material.concepts
              .map(
                (c, i) => `
              <div style="${i > 0 ? 'padding-top:14px;border-top:1px solid var(--border-hairline);' : ''}">
                <div style="display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px;">
                  <h3 style="font-size:14px;font-weight:600;">${escapeHtml(c.title)}</h3>
                  ${
                    c.formulaOrKey
                      ? `<code class="font-mono" style="font-size:12px;font-weight:600;color:var(--accent-blue-text);">${escapeHtml(c.formulaOrKey)}</code>`
                      : ''
                  }
                </div>
                <p style="margin-top:6px;font-size:13px;line-height:1.65;color:var(--text-secondary);">${escapeHtml(c.summary)}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="col-span-4" style="display:flex;flex-direction:column;gap:20px;">
          <div class="card">
            <div style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;">
              ${iconHtml('Info', 16, 'color:var(--text-muted);')}
              <h2>Asumsi &amp; Penyederhanaan Model</h2>
            </div>
            <p style="margin-top:10px;font-size:13px;line-height:1.65;color:var(--text-secondary);">${escapeHtml(material.assumptions)}</p>
          </div>

          <div class="card">
            <h2 style="font-size:14px;font-weight:600;">Sumber &amp; Referensi Belajar</h2>
            <ul style="margin:12px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:12px;font-size:12px;">
              ${material.references
                .map(
                  (ref) => `
                <li>
                  <p style="font-weight:600;color:var(--text-primary);">${escapeHtml(ref.title)}</p>
                  <p style="margin-top:2px;color:var(--text-muted);">${escapeHtml(ref.source)}</p>
                </li>
              `
                )
                .join('')}
            </ul>
          </div>
        </div>
      </section>

      <section id="lab-quiz-mount" class="card" aria-labelledby="quiz-heading"></section>
    </div>
  `;

  rootEl.querySelector('#lab-back-btn').addEventListener('click', () => {
    actions.navigate('home');
  });

  const bookmarkBtn = rootEl.querySelector('#lab-bookmark-btn');
  bookmarkBtn.addEventListener('click', () => {
    const nextProgress = actions.toggleBookmark(subjectId);
    const active = nextProgress.bookmarks.includes(subjectId);
    bookmarkBtn.classList.toggle('is-active', active);
    bookmarkBtn.setAttribute('aria-pressed', String(active));
    bookmarkBtn.innerHTML = `${iconHtml('Bookmark', 14, '', active)}<span>${
      active ? 'Tersimpan di Favorit' : 'Simpan Favorit'
    }</span>`;
  });

  const completeBtn = rootEl.querySelector('#lab-complete-btn');
  completeBtn.addEventListener('click', () => {
    actions.markCompleted(subjectId);
    addGamificationEvent({ type: 'lab_complete', subjectId });
    completeBtn.classList.add('is-active');
    const lbl = rootEl.querySelector('#lab-complete-label');
    if (lbl) lbl.textContent = 'Eksperimen Selesai';
  });

  const guideToggle = rootEl.querySelector('#lab-guide-toggle');
  const guidePanel = rootEl.querySelector('#lab-guide-panel');
  const guideChevron = rootEl.querySelector('#lab-guide-chevron');
  guideToggle.addEventListener('click', () => {
    const isHidden = guidePanel.classList.toggle('hidden');
    guideToggle.setAttribute('aria-expanded', String(!isHidden));
    guideChevron.innerHTML = iconHtml(isHidden ? 'ChevronDown' : 'ChevronUp', 15);
  });

  // Mount Simulasi Interaktif
  const simMount = rootEl.querySelector('#lab-sim-mount');
  const simCleanup = mountSimulationFn(simMount, () => {
    actions.markCompleted(subjectId);
    addGamificationEvent({ type: 'lab_complete', subjectId });
    completeBtn.classList.add('is-active');
    const lbl = rootEl.querySelector('#lab-complete-label');
    if (lbl) lbl.textContent = 'Eksperimen Selesai';
  });

  // Mount Kuis Evaluasi
  const quizMount = rootEl.querySelector('#lab-quiz-mount');
  mountQuiz(quizMount, subject.name, questions, getState().progress.quizScores[subjectId], (score, total) => {
    actions.saveQuizScore(subjectId, score, total);
    addGamificationEvent({ type: 'quiz_complete', subjectId, score, total });
  });

  return () => {
    if (typeof simCleanup === 'function') {
      simCleanup();
    }
  };
}

function mountQuiz(container, subjectName, questions, initialBest, onComplete) {
  let currentIndex = 0;
  let selectedAnswers = {};
  let submittedCurrent = false;
  let isFinished = false;
  let bestScore = initialBest;

  function render() {
    if (!questions.length) {
      container.innerHTML = '<p style="font-size:14px;color:var(--text-secondary);">Belum ada soal kuis tersedia.</p>';
      return;
    }

    if (isFinished) {
      const totalCorrect = questions.reduce(
        (acc, q, idx) => (selectedAnswers[idx] === q.correctIndex ? acc + 1 : acc),
        0
      );
      const pct = Math.round((totalCorrect / questions.length) * 100);
      const passed = pct >= 60;

      container.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:16px;padding-bottom:18px;border-bottom:1px solid var(--border-hairline);">
          <div style="display:flex;align-items:flex-start;gap:12px;">
            <div class="subject-icon-box ${passed ? 'accent-box-biology' : 'accent-box-chemistry'}">
              ${iconHtml('Award', 20)}
            </div>
            <div>
              <p style="font-size:12px;color:var(--text-muted);">Hasil Evaluasi · ${escapeHtml(subjectName)}</p>
              <h3 class="tabular-nums" style="margin-top:2px;font-size:20px;font-weight:700;">
                Skor Akhir: ${totalCorrect} / ${questions.length} (${pct}%)
              </h3>
              <p style="margin-top:6px;font-size:13px;color:var(--text-secondary);max-width:60ch;">
                ${
                  passed
                    ? 'Pemahaman konseptual Anda sudah baik. Anda dapat mengulang kuis untuk skor sempurna atau melanjutkan ke laboratorium lain.'
                    : 'Beberapa konsep masih perlu diperkuat. Coba ulangi eksperimen di atas lalu kerjakan kembali kuis ini.'
                }
              </p>
            </div>
          </div>

          <button type="button" class="btn btn-primary btn-sm" id="quiz-retry-btn">
            ${iconHtml('RotateCcw', 14)}
            <span>Ulangi Kuis</span>
          </button>
        </div>

        <div style="margin-top:18px;display:flex;flex-direction:column;gap:10px;">
          <p style="font-size:12px;font-weight:600;color:var(--text-muted);">Ringkasan Jawaban</p>
          ${questions
            .map((q, idx) => {
              const ok = selectedAnswers[idx] === q.correctIndex;
              return `
                <div class="subcard">
                  <div style="display:flex;align-items:flex-start;gap:10px;">
                    <span style="margin-top:2px;color:${ok ? 'var(--emerald-text)' : 'var(--rose-text)'};">
                      ${iconHtml(ok ? 'CheckCircle2' : 'XCircle', 16)}
                    </span>
                    <div style="font-size:13px;">
                      <p style="font-weight:600;">${idx + 1}. ${escapeHtml(q.question)}</p>
                      <p style="margin-top:4px;font-size:12px;color:var(--text-secondary);">
                        <strong>${ok ? 'Benar' : 'Kurang tepat'}</strong> · Jawaban benar: ${escapeHtml(q.options[q.correctIndex])}
                      </p>
                      <p style="margin-top:4px;font-size:12px;color:var(--text-muted);line-height:1.55;">
                        ${escapeHtml(q.explanation)}
                      </p>
                    </div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      `;

      container.querySelector('#quiz-retry-btn').addEventListener('click', () => {
        currentIndex = 0;
        selectedAnswers = {};
        submittedCurrent = false;
        isFinished = false;
        render();
      });
      return;
    }

    const q = questions[currentIndex];
    const chosen = selectedAnswers[currentIndex];
    const isCorrect = chosen === q.correctIndex;

    container.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding-bottom:14px;border-bottom:1px solid var(--border-hairline);">
        <div>
          <p style="font-size:12px;color:var(--text-muted);">Uji Pemahaman Konsep · ${escapeHtml(q.conceptTag)}</p>
          <h3 id="quiz-heading" style="margin-top:2px;font-size:18px;font-weight:600;">Kuis ${escapeHtml(subjectName)}</h3>
        </div>
        <div class="tabular-nums" style="font-size:12px;color:var(--text-muted);display:flex;gap:8px;">
          <span>Soal ${currentIndex + 1} dari ${questions.length}</span>
          ${
            bestScore
              ? `<span aria-hidden="true">·</span><span>Skor terbaik: ${bestScore.score}/${bestScore.total}</span>`
              : ''
          }
        </div>
      </div>

      <div style="margin-top:18px;">
        <p style="font-size:15px;font-weight:600;line-height:1.6;">${currentIndex + 1}. ${escapeHtml(q.question)}</p>

        <div class="quiz-options" role="radiogroup" aria-label="Pilihan jawaban">
          ${q.options
            .map((opt, idx) => {
              const letter = String.fromCharCode(65 + idx);
              const selected = chosen === idx;
              const correctOpt = idx === q.correctIndex;
              let cls = 'quiz-option-btn';
              if (submittedCurrent) {
                if (correctOpt) cls += ' is-correct';
                else if (selected) cls += ' is-wrong';
              } else if (selected) {
                cls += ' is-selected';
              }
              return `
                <button
                  type="button"
                  role="radio"
                  aria-checked="${selected}"
                  ${submittedCurrent ? 'disabled' : ''}
                  data-opt="${idx}"
                  class="${cls}"
                >
                  <span class="quiz-letter">${letter}</span>
                  <span style="flex:1;">${escapeHtml(opt)}</span>
                  ${
                    submittedCurrent && correctOpt
                      ? `<span style="color:var(--emerald-text);">${iconHtml('CheckCircle2', 16)}</span>`
                      : submittedCurrent && selected && !correctOpt
                      ? `<span style="color:var(--rose-text);">${iconHtml('XCircle', 16)}</span>`
                      : ''
                  }
                </button>
              `;
            })
            .join('')}
        </div>

        ${
          submittedCurrent
            ? `
          <div class="quiz-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}">
            <p style="font-weight:700;">${isCorrect ? 'Jawaban Benar' : 'Jawaban Belum Tepat'}</p>
            <p style="margin-top:4px;color:var(--text-secondary);">${escapeHtml(q.explanation)}</p>
          </div>
        `
            : ''
        }

        <div style="margin-top:18px;display:flex;align-items:center;justify-content:space-between;gap:12px;">
          <div style="display:flex;gap:6px;" aria-hidden="true">
            ${questions
              .map(
                (item, idx) => `
              <span style="height:6px;border-radius:999px;width:${
                idx === currentIndex ? '24px' : selectedAnswers[idx] !== undefined ? '12px' : '8px'
              };background:${
                idx === currentIndex
                  ? 'var(--accent-blue)'
                  : selectedAnswers[idx] !== undefined
                  ? 'var(--text-muted)'
                  : 'var(--border-hairline)'
              };"></span>
            `
              )
              .join('')}
          </div>

          ${
            !submittedCurrent
              ? `<button type="button" id="quiz-check-btn" class="btn btn-primary btn-sm" ${
                  chosen === undefined ? 'disabled' : ''
                }>Periksa Jawaban</button>`
              : `<button type="button" id="quiz-next-btn" class="btn btn-primary btn-sm">
                  <span>${currentIndex < questions.length - 1 ? 'Soal Berikutnya' : 'Lihat Hasil Akhir'}</span>
                  ${iconHtml('ArrowRight', 14)}
                </button>`
          }
        </div>
      </div>
    `;

    container.querySelectorAll('[data-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (submittedCurrent) return;
        selectedAnswers[currentIndex] = Number(btn.getAttribute('data-opt'));
        render();
      });
    });

    const checkBtn = container.querySelector('#quiz-check-btn');
    if (checkBtn) {
      checkBtn.addEventListener('click', () => {
        if (selectedAnswers[currentIndex] === undefined) return;
        submittedCurrent = true;
        render();
      });
    }

    const nextBtn = container.querySelector('#quiz-next-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentIndex < questions.length - 1) {
          currentIndex += 1;
          submittedCurrent = false;
          render();
        } else {
          const totalCorrect = questions.reduce(
            (acc, qItem, idx) => (selectedAnswers[idx] === qItem.correctIndex ? acc + 1 : acc),
            0
          );
          bestScore = {
            score: Math.max(bestScore?.score ?? -1, totalCorrect),
            total: questions.length,
          };
          onComplete(totalCorrect, questions.length);
          isFinished = true;
          render();
        }
      });
    }
  }

  render();
}
