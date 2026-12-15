import {
  AppNotification,
  CampusEvent,
  PressRelease,
  SavedEvent,
  Ticket,
  Transaction,
  User,
} from '../types/unjverse';

export const DEMO_USERS: User[] = [
  {
    id: 'user-tamu-unj',
    name: 'Nadia Putri',
    email: 'nadia.putri@unj.ac.id',
    nim: '1313624001',
    phone: '081234567890',
    role: 'tamu',
    category: 'Mahasiswa UNJ',
    isVerified: true,
    points: 12,
  },
  {
    id: 'user-tamu-umum',
    name: 'Raka Pratama',
    email: 'raka.pratama@gmail.com',
    phone: '081298765432',
    role: 'tamu',
    category: 'Luar UNJ/Umum',
    isVerified: true,
    points: 8,
  },
  {
    id: 'org-bem-unj',
    name: 'BEM UNJ',
    email: 'bem@unj.ac.id',
    username: 'bemunj',
    nim: '1401623010',
    phone: '081122334455',
    role: 'penyelenggara',
    category: 'Internal',
    isVerified: true,
    password: 'unjverse2026',
  },
  {
    id: 'org-external-sevor',
    name: 'Sevora Creative Partner',
    email: 'sevorateam@gmail.com',
    username: 'sevorateam',
    phone: '081355667788',
    role: 'penyelenggara',
    category: 'Eksternal',
    isVerified: true,
    password: 'external2026',
  },
];

// Upcoming events (mulai 17 Desember 2026 ke depan)
export const INITIAL_EVENTS: CampusEvent[] = [
  {
    id: 'evt-kedaulatan-digital-2026',
    title: 'Seminar Nasional: Strategi Penguatan Kedaulatan Digital',
    description:
      'Seminar Nasional yang membahas strategi penguatan kedaulatan digital Indonesia bersama Wakil Menteri Komunikasi dan Digital RI Nezar Patria, S.Fil., M.Sc., M.B.A., Rektor Universitas Airlangga Prof. Dr. Muhammad Madyan, S.E., M.Si., M.Fin, serta Guru Besar Komunikasi Universitas Airlangga Prof. Dr. Henri Subiakto, Drs., S.H., M.Si.',
    category: 'Seminar',
    faculty: 'FIS',
    posterUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_02.08.14_fec1e132.jpeg',
    date: '2026-12-17',
    startTime: '12:30',
    endTime: '16:30',
    location: 'Novotel Jakarta Cikini (Rinjani Ballroom)',
    organizerId: 'org-external-sevor',
    organizerName: 'PPTD, KOMDIGI & BAKTI Komdigi',
    organizerContact: '0811-1002-2007 (Yunita) / sevorateam@gmail.com',
    organizerType: 'Eksternal',
    hasTicket: true,
    ticketTiers: [
      {
        id: 'tier-kedaulatan-reg',
        name: 'Pendaftaran Peserta Umum',
        description: 'Akses penuh seminar nasional di Rinjani Ballroom & e-sertifikat',
        price: 0,
        quota: 250,
        sold: 174,
      },
    ],
    requirements:
      'Terbuka untuk mahasiswa dan umum. Wajib melakukan registrasi online dan hadir 30 menit sebelum acara dimulai.',
    status: 'Published',
    createdAt: '2026-12-01T09:00:00.000Z',
  },
  {
    id: 'evt-bincang-pr-2026',
    title: 'Bincang Public Relations 2026: Komunikasi Krisis Yang Strategis',
    description:
      'Forum diskusi dan talkshow bertajuk "Membangun Kepercayaan Melalui Komunikasi Krisis Yang Strategis" bersama Perhumas Muda Jakarta Raya, menghadirkan Sekar Adisty (Head of Communications & Community PT Blue Bird Tbk), Dr. Firsan Nova (CEO Nexus Risk Mitigation & Strategic Communication), dan Prof. Dr. Dorien Kartikawangi, M.Si. (Dosen Komunikasi FBIS - UAJ).',
    category: 'Talkshow',
    faculty: 'FIS',
    posterUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_02.10.29_66a104fa.jpeg',
    date: '2026-12-18',
    startTime: '12:30',
    endTime: '16:00',
    location: 'Auditorium Yustinus Lt. 15, Unika Atma Jaya',
    organizerId: 'org-external-sevor',
    organizerName: 'Perhumas Muda Jakarta Raya & PRDC UNJ',
    organizerContact: '@perhumasmudajktraya / sevorateam@gmail.com',
    organizerType: 'Eksternal',
    hasTicket: true,
    ticketTiers: [
      {
        id: 'tier-bpr-reg',
        name: 'Tiket Peserta Talkshow',
        description: 'Akses sesi diskusi panel, tanya jawab, & e-sertifikat',
        price: 0,
        quota: 200,
        sold: 142,
      },
    ],
    requirements:
      'Open for Registration untuk mahasiswa komunikasi, praktisi muda, dan umum.',
    status: 'Published',
    createdAt: '2026-12-02T10:00:00.000Z',
  },
  {
    id: 'evt-closing-erafest-2026',
    title: 'Closing EraFest 2026',
    description:
      'Malam puncak persembahan ERA FM UNJ (Educational Radio Universitas Negeri Jakarta) yang menampilkan penampilan spesial dari The Jeblogs, The Skit, Brokenscene, Black Corollas, THRU, dan Lost Control di Naraya Ballroom Hotel Jakarta.',
    category: 'Konser',
    faculty: 'Unit Kemahasiswaan',
    posterUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_02.11.57_a4a623d4.jpeg',
    date: '2026-12-18',
    startTime: '16:00',
    endTime: '22:00',
    location: 'Naraya Ballroom Hotel Jakarta',
    organizerId: 'org-bem-unj',
    organizerName: 'ERA FM UNJ',
    organizerContact: 'erafmunj.com / sevorateam@gmail.com',
    organizerType: 'Internal',
    hasTicket: true,
    ticketTiers: [
      {
        id: 'tier-era-presale',
        name: 'Presale Pass',
        description: 'Akses penuh area konser Closing EraFest 2026',
        price: 85000,
        quota: 300,
        sold: 238,
      },
      {
        id: 'tier-era-reg',
        name: 'Regular Pass',
        description: 'Tiket reguler + wristband resmi ERA Fest 2026',
        price: 120000,
        quota: 150,
        sold: 82,
      },
    ],
    requirements:
      'Terbuka untuk Mahasiswa UNJ dan umum. Wajib menunjukkan QR Ticket saat penukaran wristband.',
    status: 'Published',
    createdAt: '2026-12-03T11:30:00.000Z',
  },
  {
    id: 'evt-pesta-rawamangun-2026',
    title: 'Pesta Rawamangun Vol. 2',
    description:
      'Festival musik mahasiswa persembahan BEM UNJ 2026 di Lapangan Hijau Kampus A UNJ yang dimeriahkan oleh SORE Ze Band, Temu feat. Kimya, Blue & Berry, deffa, serta DJ Dict x Mike. Tersedia Free Milkis untuk setiap pembelian tiket.',
    category: 'Festival',
    faculty: 'Unit Kemahasiswaan',
    posterUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_02.03.29_b09c7573.jpeg',
    date: '2026-12-19',
    startTime: '15:30',
    endTime: '22:00',
    location: 'Lapangan Hijau Kampus A UNJ',
    organizerId: 'org-bem-unj',
    organizerName: 'BEM UNJ',
    organizerContact: '0877-2110-2006 (Ghefira) / sevorateam@gmail.com',
    organizerType: 'Internal',
    hasTicket: true,
    ticketTiers: [
      {
        id: 'tier-pesraw-1pax',
        name: 'Presale 2 (1 Pax)',
        description: '1 tiket masuk festival + Free Milkis setiap pembelian 1 tiket',
        price: 50000,
        quota: 400,
        sold: 312,
      },
      {
        id: 'tier-pesraw-2pax',
        name: 'Presale 2 (2 Pax)',
        description: 'Paket berdua lebih hemat untuk akses Lapangan Hijau Kampus A UNJ',
        price: 84000,
        quota: 150,
        sold: 96,
      },
      {
        id: 'tier-pesraw-5pax',
        name: 'Presale 2 (5 Pax)',
        description: 'Paket rombongan 5 orang + Free Milkis sesuai ketentuan panitia',
        price: 215000,
        quota: 80,
        sold: 41,
      },
    ],
    requirements:
      'Wajib menunjukkan e-ticket UNJVERSE saat masuk gerbang Kampus A UNJ.',
    status: 'Published',
    createdAt: '2026-12-04T09:00:00.000Z',
  },
  {
    id: 'evt-ketika-cinta-2026',
    title: 'Seminar "Ketika Cinta Dikomunikasikan"',
    description:
      'Seminar inspiratif persembahan Elevate Synergy bersama Guest Star Raim Laode dan para pakar pendidikan serta komunikasi: Dr. Antik Bintari, S.IP., M.T, Prof. Dr. Nani Sutarni, M.Pd, Prof. Dr. Endang Rochyadi, M.Pd, Dr. Deden Saepul Hidayat, M.Pd., dan Dr. Dini Handayani, M.Pd. Seluruh peserta mendapatkan Sertifikat Digital & Buku Mengenal IDBC.',
    category: 'Seminar',
    faculty: 'FIP',
    posterUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_02.11.58_86ff2072.jpeg',
    date: '2026-12-22',
    startTime: '08:00',
    endTime: '14:00',
    location: 'Gedung Youth Center Dispora Jawa Barat',
    organizerId: 'org-external-sevor',
    organizerName: 'Elevate Synergy',
    organizerContact: '0831-9553-1199 (Kurnia) / sevorateam@gmail.com',
    organizerType: 'Eksternal',
    hasTicket: true,
    ticketTiers: [
      {
        id: 'tier-cinta-reg',
        name: 'Tiket Investasi Peserta',
        description: 'Akses penuh seminar bersama Raim Laode + Sertifikat Digital & Buku Mengenal IDBC',
        price: 175000,
        quota: 300,
        sold: 189,
      },
    ],
    requirements:
      'Terbuka untuk mahasiswa dan masyarakat umum. Tunjukkan QR Ticket untuk pengambilan buku dan registrasi ulang.',
    status: 'Published',
    createdAt: '2026-12-05T10:30:00.000Z',
  },
];

// Press Release berisi dokumentasi & liputan event yang sudah lewat
export const INITIAL_PRESS_RELEASES: PressRelease[] = [
  {
    id: 'pr-self-legislation-2026',
    title: 'Self Legislation 2026: Manage Your Time, Bright Your Future',
    category: 'Kegiatan',
    imageUrl: '/assets/aistudio/selfleg_e1dda330.jpeg',
    summary:
      'Seminar manajemen waktu dan pengembangan diri bersama Musfiah Saidah, S.Sos, M.Si sukses digelar gratis pada 14 November 2026 di Aula Maftuchah Yusuf UNJ.',
    content:
      'Self Legislation 2026 bertema "Manage Your Time, Bright Your Future" telah sukses diselenggarakan pada Sabtu, 14 November 2026 pukul 09.00–13.20 WIB di Aula Maftuchah Yusuf, Lantai 2 Gedung Dewi Sartika, Universitas Negeri Jakarta.\n\nKegiatan terbuka dan gratis (HTM Free) ini menghadirkan pembicara Musfiah Saidah, S.Sos, M.Si (Academic Content Creator) yang mengupas tuntas strategi mengelola waktu, prioritas akademik, dan produktivitas mahasiswa. Acara dipandu oleh moderator Anindya Aaqila NRP serta MC Mischa Reyhana dan Oliver Rafa A dengan dukungan penuh berbagai media partner dan sponsor kampus.',
    date: '2026-11-14',
    location: 'Aula Maftuchah Yusuf Lt. 2, Gedung Dewi Sartika UNJ',
    authorId: 'org-bem-unj',
    authorName: 'Panitia Self Legislation UNJ',
    status: 'Published',
    createdAt: '2026-11-15T09:00:00.000Z',
  },
  {
    id: 'pr-narasi-2026',
    title: 'NARASI 2026: From Written Words to Visual World bersama Yandy Laurens',
    category: 'Event',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_02.10.30_17509ddd.jpeg',
    summary:
      'PRDC FIS-H UNJ sukses menggelar NARASI 2026 pada 30 Oktober 2026 bersama sutradara Yandy Laurens di Gedung Dewi Sartika UNJ.',
    content:
      'Public Relations and Digital Communication (PRDC) Universitas Negeri Jakarta telah sukses menyelenggarakan NARASI 2026 bertema "From Written Words to Visual World" pada 30 Oktober 2026 di Aula Maftuchah Yusuf, Lantai 2 Gedung Dewi Sartika UNJ.\n\nAcara yang terbuka untuk umum ini menghadirkan sineas dan penulis ternama Yandy Laurens yang membedah proses kreatif pengalihwahanaan karya tulis menjadi film layar lebar seperti Sore, Keluarga Cemara, 1 Kakak 7 Ponakan, dan Jatuh Cinta Seperti di Film-Film. Dipandu moderator Naila Adinniya B. serta MC Satrio Aldi Prabowo dan Beby Rasya, kegiatan ini diikuti antusias ratusan mahasiswa lintas fakultas dan penikmat sinema.',
    date: '2026-10-30',
    location: 'Aula Maftuchah Yusuf Lt. 2, Gedung Dewi Sartika UNJ',
    authorId: 'org-bem-unj',
    authorName: 'PRDC UNJ',
    status: 'Published',
    createdAt: '2026-11-01T10:00:00.000Z',
  },
  {
    id: 'pr-interest-juni-2026',
    title: 'Integrated Public Relation Festival (INTEREST): Berbeda dalam Budaya, Bersatu dalam Harmoni',
    category: 'Kegiatan',
    imageUrl: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_01.45.03_687cd8b1.jpeg',
    summary:
      'Rangkaian pameran fotografi, talk show, fashion show, dan bazar makanan tradisional sukses meramaikan Gedung K FIS-H UNJ pada 15 Juni 2026.',
    content:
      'Integrated Public Relation Festival (INTEREST) bertajuk "Berbeda dalam Budaya, Bersatu dalam Harmoni" telah berlangsung meriah pada 15 Juni 2026 di Gedung K, Fakultas Ilmu Sosial dan Hukum Universitas Negeri Jakarta.\n\nDiselenggarakan oleh PRDC Spotlight bersama tim INTEREST, festival yang gratis dan terbuka untuk umum ini menyajikan pameran fotografi budaya Nusantara, sesi talk show inspiratif, fashion show busana tradisional, serta bazar kuliner khas daerah yang ramai dikunjungi sivitas akademika UNJ dan masyarakat sekitar.',
    date: '2026-06-15',
    location: 'Gedung K, FIS-H Universitas Negeri Jakarta',
    authorId: 'org-bem-unj',
    authorName: 'PRDC Spotlight & INTEREST UNJ',
    status: 'Published',
    createdAt: '2026-06-16T09:00:00.000Z',
  },
];

export const INITIAL_SAVED_EVENTS: SavedEvent[] = [
  {
    id: 'sav-demo-1',
    userId: 'user-tamu-unj',
    eventId: 'evt-bincang-pr-2026',
    savedAt: '2026-12-14T10:00:00.000Z',
  },
];

export const INITIAL_TICKETS: Ticket[] = [
  {
    id: 'TIX-UNJ-2026-001',
    userId: 'user-tamu-unj',
    eventId: 'evt-pesta-rawamangun-2026',
    eventTitle: 'Pesta Rawamangun Vol. 2',
    eventDate: '2026-12-19',
    eventTime: '15:30 - 22:00 WIB',
    eventLocation: 'Lapangan Hijau Kampus A UNJ',
    tierId: 'tier-pesraw-1pax',
    tierName: 'Presale 2 (1 Pax)',
    quantity: 1,
    unitPrice: 50000,
    totalPrice: 50000,
    qrCodeValue: 'UNJVERSE|TIX-UNJ-2026-001|evt-pesta-rawamangun-2026|user-tamu-unj|VALID',
    buyerName: 'Nadia Putri',
    buyerEmail: 'nadia.putri@unj.ac.id',
    buyerPhone: '081234567890',
    status: 'Aktif',
    purchasedAt: '2026-12-13T14:20:00.000Z',
  },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: 'TRX-UNJ-2026-001',
    userId: 'user-tamu-unj',
    eventId: 'evt-pesta-rawamangun-2026',
    type: 'ticket_purchase',
    description: 'Pesta Rawamangun Vol. 2 (Presale 2 1 Pax × 1)',
    amount: 50000,
    paymentMethod: 'GoPay',
    status: 'Berhasil',
    createdAt: '2026-12-13T14:20:00.000Z',
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    userId: 'all',
    title: 'Jadwal Event Desember 2026',
    description:
      'Pendaftaran Seminar Kedaulatan Digital, Bincang PR 2026, Closing EraFest, Pesta Rawamangun Vol. 2, dan Seminar Ketika Cinta Dikomunikasikan sudah dibuka.',
    timestamp: '2 jam lalu',
    isRead: false,
    type: 'schedule',
  },
  {
    id: 'notif-2',
    userId: 'user-tamu-unj',
    title: 'E-Ticket Aktif',
    description:
      'Tiket TIX-UNJ-2026-001 untuk Pesta Rawamangun Vol. 2 siap digunakan.',
    timestamp: 'Kemarin',
    isRead: false,
    type: 'ticket',
  },
  {
    id: 'notif-3',
    userId: 'org-bem-unj',
    title: 'Event Terpublikasi',
    description: 'Pesta Rawamangun Vol. 2 dan Closing EraFest 2026 telah tampil di Beranda UNJVERSE.',
    timestamp: '2 hari lalu',
    isRead: true,
    type: 'publish',
  },
];
