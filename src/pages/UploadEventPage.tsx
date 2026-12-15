import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  ImagePlus,
  KeyRound,
  ShieldAlert,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { useUnjverse } from '../context/UnjverseContext';
import { EventCategory, PenyelenggaraCategory } from '../types/unjverse';
import { formatRupiah, isValidEmail } from '../utils/formatters';

type UploadStage =
  | 'choose-type'
  | 'auth-nim'
  | 'auth-email'
  | 'verify-account'
  | 'event-form'
  | 'payment'
  | 'published';

const PRESET_POSTERS = [
  {
    label: 'Poster Kampus UNJ',
    url: '/src/assets/images/hero_campus_unj_1797352393297.jpg',
  },
  {
    label: 'Poster Festival Musik',
    url: '/src/assets/images/poster_art_music_1797352394076.jpg',
  },
  {
    label: 'Poster Seminar Auditorium',
    url: '/src/assets/images/poster_seminar_pendidikan_1797352395162.jpg',
  },
  {
    label: 'Poster Workshop Kreatif',
    url: '/src/assets/images/poster_workshop_kewirausahaan_1797352394621.jpg',
  },
];

export const UploadEventPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const editEventId = searchParams.get('edit');
  const navigate = useNavigate();

  const {
    currentUser,
    events,
    registerOrganizerForUpload,
    publishOrSaveEvent,
    showToast,
  } = useUnjverse();

  const editingEvent = useMemo(
    () => (editEventId ? events.find((e) => e.id === editEventId) : undefined),
    [editEventId, events]
  );

  const canEditExisting =
    editingEvent &&
    currentUser?.role === 'penyelenggara' &&
    editingEvent.organizerId === currentUser.id;

  const [stage, setStage] = useState<UploadStage>(() => {
    if (canEditExisting) return 'event-form';
    if (currentUser?.role === 'penyelenggara' && currentUser.isVerified) {
      return 'event-form';
    }
    return 'choose-type';
  });

  const [userType, setUserType] = useState<PenyelenggaraCategory>(
    currentUser?.role === 'penyelenggara'
      ? (currentUser.category as PenyelenggaraCategory)
      : 'Internal'
  );

  // Auth fields for Jalur B (separate NIM vs Email flows)
  const [authName, setAuthName] = useState(currentUser?.name || '');
  const [authNim, setAuthNim] = useState(currentUser?.nim || '');
  const [authEmail, setAuthEmail] = useState(currentUser?.email || '');
  const [authPhone, setAuthPhone] = useState(currentUser?.phone || '');
  const [verifyCodeDemo] = useState('772026');
  const [verifyInput, setVerifyInput] = useState('');

  // Event Form fields (preserved across Pemeriksaan Data failures)
  const [title, setTitle] = useState(editingEvent?.title || '');
  const [category, setCategory] = useState<EventCategory>(
    editingEvent?.category || 'Seminar'
  );
  const [description, setDescription] = useState(editingEvent?.description || '');
  const [date, setDate] = useState(editingEvent?.date || '2026-12-22');
  const [startTime, setStartTime] = useState(editingEvent?.startTime || '09:00');
  const [endTime, setEndTime] = useState(editingEvent?.endTime || '12:00');
  const [location, setLocation] = useState(editingEvent?.location || '');
  const [organizerName, setOrganizerName] = useState(
    editingEvent?.organizerName || currentUser?.name || ''
  );
  const [organizerContact, setOrganizerContact] = useState(
    editingEvent?.organizerContact || currentUser?.email || ''
  );
  const [posterUrl, setPosterUrl] = useState(editingEvent?.posterUrl || '');
  const [hasTicket, setHasTicket] = useState<boolean>(
    editingEvent?.hasTicket ?? true
  );
  const [ticketPrice, setTicketPrice] = useState<string>(
    editingEvent?.ticketTiers[0]?.price !== undefined
      ? String(editingEvent.ticketTiers[0].price)
      : '25000'
  );
  const [quota, setQuota] = useState<string>(
    editingEvent?.ticketTiers[0]?.quota !== undefined
      ? String(editingEvent.ticketTiers[0].quota)
      : '150'
  );
  const [requirements, setRequirements] = useState(
    editingEvent?.requirements || 'Terbuka untuk mahasiswa UNJ dan peserta terdaftar.'
  );

  const [missingFields, setMissingFields] = useState<string[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('QRIS UNJVERSE (Simulasi)');
  const [publishedEventId, setPublishedEventId] = useState<string | null>(null);

  const publicationFee = userType === 'Internal' ? 25000 : 150000;

  // Step 1: Choose Jenis Pengguna (Mahasiswa UNJ vs External)
  const handleSelectUserType = (type: PenyelenggaraCategory) => {
    setUserType(type);
    setErrorMsg(null);
    if (type === 'Internal') {
      setStage('auth-nim');
    } else {
      setStage('auth-email');
    }
  };

  // Step 2a: Login dengan NIM (Mahasiswa UNJ)
  const handleNimLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!authName.trim()) {
      setErrorMsg('Nama organisasi / mahasiswa UNJ wajib diisi.');
      return;
    }
    if (!authNim.trim() || authNim.trim().length < 8) {
      setErrorMsg('NIM wajib diisi minimal 8 digit angka.');
      return;
    }
    if (!isValidEmail(authEmail)) {
      setErrorMsg('Email aktif UNJ wajib diisi dengan format benar.');
      return;
    }
    if (!authPhone.trim()) {
      setErrorMsg('Nomor handphone wajib diisi.');
      return;
    }
    setStage('verify-account');
  };

  // Step 2b: Login dengan Email (External)
  const handleEmailLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!authName.trim()) {
      setErrorMsg('Nama instansi / penyelenggara eksternal wajib diisi.');
      return;
    }
    if (!isValidEmail(authEmail)) {
      setErrorMsg('Format email tidak valid.');
      return;
    }
    if (!authPhone.trim()) {
      setErrorMsg('Nomor handphone / WhatsApp narahubung wajib diisi.');
      return;
    }
    setStage('verify-account');
  };

  // Step 3: Verifikasi Akun -> masuk ke Formulir Event
  const handleVerifyAccount = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (verifyInput.trim() !== verifyCodeDemo) {
      setErrorMsg(
        `Kode verifikasi akun tidak valid. Masukkan kode verifikasi: ${verifyCodeDemo}`
      );
      return;
    }
    const verifiedUser = registerOrganizerForUpload({
      category: userType,
      name: authName,
      nim: userType === 'Internal' ? authNim : undefined,
      email: authEmail,
      phone: authPhone,
    });
    if (!organizerName) setOrganizerName(verifiedUser.name);
    if (!organizerContact) setOrganizerContact(`${verifiedUser.email} / ${verifiedUser.phone}`);
    showToast('Akun penyelenggara terverifikasi!');
    setStage('event-form');
  };

  const handlePosterUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPosterUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // Step 4: Pemeriksaan Data -> Decision "Data lengkap?"
  const handleInspectEventForm = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const missing: string[] = [];
    if (!title.trim()) missing.push('Nama Event');
    if (!description.trim()) missing.push('Deskripsi Event');
    if (!date.trim()) missing.push('Tanggal Pelaksanaan');
    if (!startTime.trim()) missing.push('Waktu Mulai');
    if (!endTime.trim()) missing.push('Waktu Selesai');
    if (!location.trim()) missing.push('Lokasi');
    if (!organizerName.trim()) missing.push('Nama Penyelenggara');
    if (!organizerContact.trim()) missing.push('Kontak Penyelenggara');
    if (!posterUrl.trim()) missing.push('Poster Event');
    if (!requirements.trim()) missing.push('Persyaratan Peserta');
    const parsedQuota = parseInt(quota, 10);
    if (isNaN(parsedQuota) || parsedQuota <= 0) missing.push('Jumlah Kuota (> 0)');
    const parsedPrice = parseInt(ticketPrice, 10);
    if (hasTicket && (isNaN(parsedPrice) || parsedPrice < 0)) {
      missing.push('Harga Tiket');
    }

    if (missing.length > 0) {
      setMissingFields(missing);
      setErrorMsg(
        'Pemeriksaan Data: Data belum lengkap! Lengkapi kolom yang ditandai di bawah sebelum melanjutkan.'
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setMissingFields([]);

    if (canEditExisting && editingEvent) {
      const res = publishOrSaveEvent(
        {
          title: title.trim(),
          category,
          description: description.trim(),
          date,
          startTime,
          endTime,
          location: location.trim(),
          organizerName: organizerName.trim(),
          organizerContact: organizerContact.trim(),
          organizerType: userType,
          posterUrl,
          hasTicket,
          ticketTiers: hasTicket
            ? [
                {
                  id: editingEvent.ticketTiers[0]?.id || `tier-${Date.now()}`,
                  name: editingEvent.ticketTiers[0]?.name || 'Regular Pass',
                  description:
                    editingEvent.ticketTiers[0]?.description ||
                    'Tiket resmi peserta event',
                  price: parsedPrice || 0,
                  quota: parsedQuota,
                  sold: editingEvent.ticketTiers[0]?.sold || 0,
                },
              ]
            : [],
          requirements: requirements.trim(),
          status: 'Published',
        },
        editingEvent.id
      );
      if (res.success && res.event) {
        setPublishedEventId(res.event.id);
        setStage('published');
      }
      return;
    }

    // Data lengkap -> lanjut ke Pembayaran Publikasi sesuai Flowchart
    setStage('payment');
  };

  // Step 5: Pembayaran -> Decision "Pembayaran Berhasil?"
  const handlePublicationPayment = (simulateSuccess: boolean) => {
    setErrorMsg(null);
    const parsedQuota = parseInt(quota, 10) || 100;
    const parsedPrice = parseInt(ticketPrice, 10) || 0;

    const result = publishOrSaveEvent(
      {
        title: title.trim(),
        category,
        description: description.trim(),
        date,
        startTime,
        endTime,
        location: location.trim(),
        organizerName: organizerName.trim(),
        organizerContact: organizerContact.trim(),
        organizerType: userType,
        posterUrl,
        hasTicket,
        ticketTiers: hasTicket
          ? [
              {
                id: `tier-${Date.now()}`,
                name: parsedPrice === 0 ? 'Tiket Gratis' : 'Regular Pass',
                description: 'Akses penuh ke seluruh rangkaian event',
                price: parsedPrice,
                quota: parsedQuota,
                sold: 0,
              },
            ]
          : [],
        requirements: requirements.trim(),
        status: 'Published',
      },
      undefined,
      simulateSuccess,
      paymentMethod,
      publicationFee
    );

    if (!result.success || !result.event) {
      setErrorMsg(
        result.error ||
          'Pembayaran gagal. Event belum dipublikasikan, silakan coba kembali.'
      );
      return;
    }

    setPublishedEventId(result.event.id);
    setStage('published');
  };

  return (
    <AppShell>
      <div className="max-w-3xl mx-auto pb-10 space-y-5">
        {stage !== 'published' && (
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('/home')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#085E45] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Home
            </button>
            <span className="text-xs font-bold text-[#085E45]">
              {canEditExisting ? 'Kelola Event Saya' : 'Alur Publikasi Event'}
            </span>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm space-y-1.5"
          >
            <div className="flex items-start gap-2 font-bold">
              <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
              <span>{errorMsg}</span>
            </div>
            {missingFields.length > 0 && (
              <p className="pl-7 text-xs">
                Bagian belum lengkap: <strong>{missingFields.join(', ')}</strong>
              </p>
            )}
          </div>
        )}

        {/* STAGE 1: Decision "Jenis Pengguna?" */}
        {stage === 'choose-type' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#085E45]/10 space-y-6">
            <div>
              <p className="text-xs font-bold text-[#085E45]">Upload Event</p>
              <h1 className="font-display font-extrabold text-2xl text-[#0B2E22] mt-1">
                Pilih Jenis Penyelenggara
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Sesuai alur publikasi UNJVERSE, pilih kategori penyelenggara untuk
                menjalani jalur verifikasi yang sesuai.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => handleSelectUserType('Internal')}
                className="text-left p-5 rounded-2xl border-2 border-[#085E45]/20 hover:border-[#085E45] bg-[#F7F8F4] hover:bg-[#eef5f0] transition-all space-y-2 cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-[#085E45] text-[#F7DC3D] flex items-center justify-center">
                  <UserCheck className="w-5 h-5" />
                </div>
                <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                  Mahasiswa UNJ
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Jalur Internal (BEM, BEMP, UKM, Komunitas Mahasiswa). Masuk
                  menggunakan NIM dan verifikasi akun mahasiswa.
                </p>
              </button>

              <button
                type="button"
                onClick={() => handleSelectUserType('Eksternal')}
                className="text-left p-5 rounded-2xl border-2 border-[#F7DC3D]/60 hover:border-[#085E45] bg-[#F7DC3D]/15 hover:bg-[#F7DC3D]/25 transition-all space-y-2 cursor-pointer"
              >
                <div className="w-11 h-11 rounded-xl bg-[#F7DC3D] text-[#0B2E22] flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                  External
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed">
                  Jalur Mitra / Komunitas Luar Kampus. Masuk menggunakan Email resmi
                  dan verifikasi akun penyelenggara eksternal.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* STAGE 2A: Jalur Mahasiswa UNJ — Login dengan NIM */}
        {stage === 'auth-nim' && (
          <form
            onSubmit={handleNimLoginSubmit}
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#085E45]/10 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#085E45]">
                  Jalur Mahasiswa UNJ
                </p>
                <h1 className="font-display font-extrabold text-xl text-[#0B2E22]">
                  Login dengan NIM
                </h1>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAuthName('BEM Fakultas Teknik UNJ');
                  setAuthNim('1512623018');
                  setAuthEmail('bemft@unj.ac.id');
                  setAuthPhone('081211223344');
                }}
                className="text-xs font-bold text-[#085E45] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Isi Demo NIM
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                Nama Organisasi / Penyelenggara UNJ
              </label>
              <input
                type="text"
                placeholder="Contoh: BEM UNJ / BEMP Humas"
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                NIM Mahasiswa UNJ
              </label>
              <input
                type="text"
                placeholder="Masukkan NIM (minimal 8 digit)"
                value={authNim}
                onChange={(e) => setAuthNim(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#085E45]"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Email UNJ
                </label>
                <input
                  type="email"
                  placeholder="organisasi@unj.ac.id"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Nomor Handphone
                </label>
                <input
                  type="tel"
                  placeholder="0812xxxxxxxx"
                  value={authPhone}
                  onChange={(e) => setAuthPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStage('choose-type')}
                className="text-xs font-semibold text-slate-500 hover:text-[#0B2E22] cursor-pointer"
              >
                ← Ganti Jenis Pengguna
              </button>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#085E45] hover:bg-[#064935] text-white font-display font-bold text-sm cursor-pointer"
              >
                Lanjut ke Verifikasi Akun
              </button>
            </div>
          </form>
        )}

        {/* STAGE 2B: Jalur External — Login dengan Email */}
        {stage === 'auth-email' && (
          <form
            onSubmit={handleEmailLoginSubmit}
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#085E45]/10 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#085E45]">
                  Jalur Penyelenggara External
                </p>
                <h1 className="font-display font-extrabold text-xl text-[#0B2E22]">
                  Login dengan Email
                </h1>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAuthName('Komunitas Kreatif Jakarta');
                  setAuthEmail('event@kreatifjakarta.id');
                  setAuthPhone('081377889900');
                }}
                className="text-xs font-bold text-[#085E45] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Isi Demo External
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                Nama Instansi / Mitra Eksternal
              </label>
              <input
                type="text"
                placeholder="Contoh: Sevor Creative Partner"
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Email Resmi Penyelenggara
                </label>
                <input
                  type="email"
                  placeholder="partner@instansi.id"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Nomor Handphone Narahubung
                </label>
                <input
                  type="tel"
                  placeholder="0813xxxxxxxx"
                  value={authPhone}
                  onChange={(e) => setAuthPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => setStage('choose-type')}
                className="text-xs font-semibold text-slate-500 hover:text-[#0B2E22] cursor-pointer"
              >
                ← Ganti Jenis Pengguna
              </button>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#085E45] hover:bg-[#064935] text-white font-display font-bold text-sm cursor-pointer"
              >
                Lanjut ke Verifikasi Akun
              </button>
            </div>
          </form>
        )}

        {/* STAGE 3: Verifikasi Akun */}
        {stage === 'verify-account' && (
          <form
            onSubmit={handleVerifyAccount}
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#085E45]/10 space-y-5"
          >
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#085E45]/10 text-[#085E45] flex items-center justify-center shrink-0">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-display font-extrabold text-xl text-[#0B2E22]">
                  Verifikasi Akun ({userType === 'Internal' ? 'NIM UNJ' : 'Email External'})
                </h1>
                <p className="text-xs text-slate-600">
                  {userType === 'Internal'
                    ? `NIM: ${authNim} · ${authEmail}`
                    : `Email: ${authEmail}`}
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F7DC3D]/25 border border-[#F7DC3D] text-xs text-[#0B2E22]">
              Kode verifikasi simulasi demo Anda:{' '}
              <strong className="font-mono text-sm">{verifyCodeDemo}</strong>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                Masukkan Kode Verifikasi
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="6 digit kode verifikasi"
                  value={verifyInput}
                  onChange={(e) => setVerifyInput(e.target.value)}
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#085E45]"
                />
                <button
                  type="button"
                  onClick={() => setVerifyInput(verifyCodeDemo)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#0B2E22] cursor-pointer"
                >
                  Isi Kode
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#085E45] hover:bg-[#064935] text-white font-display font-bold text-sm cursor-pointer"
            >
              Verifikasi &amp; Buka Formulir Event
            </button>
          </form>
        )}

        {/* STAGE 4: Isi Formulir Event & Unggah Poster + Pemeriksaan Data */}
        {stage === 'event-form' && (
          <form
            onSubmit={handleInspectEventForm}
            className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#085E45]/10 space-y-5"
          >
            <div>
              <p className="text-xs font-bold text-[#085E45]">
                {canEditExisting ? 'Edit Event' : `Formulir Event (${userType})`}
              </p>
              <h1 className="font-display font-extrabold text-2xl text-[#0B2E22] mt-0.5">
                {canEditExisting
                  ? 'Kelola Informasi Event'
                  : 'Isi Formulir Event & Unggah Poster'}
              </h1>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Nama Event *
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Festival Riset & Inovasi UNJ 2026"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Kategori Event *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as EventCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#085E45]"
                >
                  <option value="Seminar">Seminar</option>
                  <option value="Konser">Konser</option>
                  <option value="Lomba">Lomba</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Kegiatan">Kegiatan</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Tanggal Pelaksanaan *
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Waktu Mulai *
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Waktu Selesai *
                </label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Lokasi Kampus / Venue *
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Aula Latief Hendraningrat UNJ"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Nama Penyelenggara *
                </label>
                <input
                  type="text"
                  value={organizerName}
                  onChange={(e) => setOrganizerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Kontak Penyelenggara *
                </label>
                <input
                  type="text"
                  placeholder="Email / No HP"
                  value={organizerContact}
                  onChange={(e) => setOrganizerContact(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Deskripsi Event *
                </label>
                <textarea
                  rows={4}
                  placeholder="Jelaskan rangkaian acara, pembicara, dan manfaat bagi peserta..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>

              {/* Poster Upload + Preview */}
              <div className="sm:col-span-2 space-y-2.5">
                <label className="block text-xs font-bold text-[#0B2E22]">
                  Poster Event * (Unggah dari perangkat atau pilih template)
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#085E45]/10 hover:bg-[#085E45]/20 text-[#085E45] text-xs font-bold cursor-pointer">
                    <ImagePlus className="w-4 h-4" />
                    Unggah Poster
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePosterUpload}
                      className="hidden"
                    />
                  </label>
                  {PRESET_POSTERS.map((p) => (
                    <button
                      key={p.url}
                      type="button"
                      onClick={() => setPosterUrl(p.url)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer ${
                        posterUrl === p.url
                          ? 'border-[#085E45] bg-[#085E45] text-white'
                          : 'border-slate-200 text-slate-600 hover:border-[#085E45]'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                {posterUrl && (
                  <div className="mt-2 relative rounded-2xl overflow-hidden border border-slate-200 max-w-sm">
                    <img
                      src={posterUrl}
                      alt="Preview Poster Event"
                      className="w-full h-44 object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Ticketing & Quota */}
              <div className="sm:col-span-2 bg-[#F7F8F4] p-4 rounded-2xl space-y-3 border border-slate-200/70">
                <label className="flex items-center gap-2.5 text-sm font-bold text-[#0B2E22] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={hasTicket}
                    onChange={(e) => setHasTicket(e.target.checked)}
                    className="w-4 h-4 accent-[#085E45]"
                  />
                  Event menyediakan pendaftaran / pembelian tiket
                </label>

                <div className="grid sm:grid-cols-2 gap-3">
                  {hasTicket && (
                    <div>
                      <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                        Harga Tiket (Rp, isi 0 jika gratis)
                      </label>
                      <input
                        type="number"
                        min="0"
                        value={ticketPrice}
                        onChange={(e) => setTicketPrice(e.target.value)}
                        className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm tabular-nums"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                      Jumlah Kuota Peserta *
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={quota}
                      onChange={(e) => setQuota(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm tabular-nums"
                    />
                  </div>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Persyaratan Peserta *
                </label>
                <input
                  type="text"
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#085E45] hover:bg-[#064935] text-white font-display font-bold text-sm transition-colors cursor-pointer"
            >
              {canEditExisting
                ? 'Simpan Perubahan Event'
                : 'Periksa Kelengkapan Data & Lanjutkan'}
            </button>
          </form>
        )}

        {/* STAGE 5: Pembayaran Publikasi Event -> Decision "Pembayaran Berhasil?" */}
        {stage === 'payment' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-[#085E45]/10 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-[#085E45]">
                  Data Lengkap Terverifikasi
                </p>
                <h1 className="font-display font-extrabold text-xl text-[#0B2E22]">
                  Pembayaran Publikasi Event
                </h1>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F7DC3D]/40 text-[#0B2E22]">
                Mode Simulasi Demo
              </span>
            </div>

            <div className="bg-[#F7F8F4] p-4 rounded-2xl border border-slate-200 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Nama Event</span>
                <span className="font-bold text-[#0B2E22]">{title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Kategori Penyelenggara</span>
                <span className="font-semibold">{userType}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200 text-base">
                <span className="font-bold text-[#0B2E22]">Biaya Publikasi</span>
                <span className="font-display font-extrabold text-[#085E45] tabular-nums">
                  {formatRupiah(publicationFee)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#0B2E22]">
                Metode Pembayaran
              </label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
              >
                <option value="QRIS UNJVERSE (Simulasi)">QRIS UNJVERSE (Simulasi)</option>
                <option value="Virtual Account Bank (Simulasi)">
                  Virtual Account Bank (Simulasi)
                </option>
              </select>
            </div>

            <div className="space-y-3 pt-2">
              <button
                type="button"
                onClick={() => handlePublicationPayment(true)}
                className="w-full py-3.5 rounded-xl bg-[#085E45] hover:bg-[#064935] text-white font-display font-bold text-sm cursor-pointer"
              >
                Bayar &amp; Publish Event (Simulasi Berhasil)
              </button>

              <button
                type="button"
                onClick={() => handlePublicationPayment(false)}
                className="w-full py-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-semibold text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4" />
                Simulasikan Pembayaran Gagal (Event Belum Terbit)
              </button>
            </div>
          </div>
        )}

        {/* STAGE 6: Publish Event Berhasil -> Kembali ke Home */}
        {stage === 'published' && (
          <div className="bg-white rounded-3xl p-8 shadow-md border border-[#085E45]/15 text-center space-y-5">
            <div className="w-16 h-16 rounded-full bg-[#085E45]/10 text-[#085E45] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <div>
              <h1 className="font-display font-extrabold text-2xl text-[#0B2E22]">
                Event Berhasil Dipublikasikan!
              </h1>
              <p className="text-sm text-slate-600 mt-1.5 max-w-md mx-auto">
                Event <strong>{title}</strong> kini berstatus Published dan langsung
                tampil di Beranda Tamu, Kalender Event, serta daftar Event Saya.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto">
              {publishedEventId && (
                <Link
                  to={`/event/${publishedEventId}`}
                  className="flex-1 py-3 px-5 rounded-xl bg-[#085E45] hover:bg-[#064935] text-white font-display font-bold text-sm"
                >
                  Lihat Event
                </Link>
              )}
              <Link
                to="/home"
                className="flex-1 py-3 px-5 rounded-xl bg-[#F7DC3D] hover:bg-[#EAD02F] text-[#0B2E22] font-display font-bold text-sm"
              >
                Kembali ke Home
              </Link>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
};
