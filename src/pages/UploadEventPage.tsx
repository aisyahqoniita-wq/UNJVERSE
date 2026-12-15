import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ImagePlus,
  ShieldAlert,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useUnjverse } from '../context/UnjverseContext';
import { EventCategory, FacultyUnit, PenyelenggaraCategory } from '../types/unjverse';
import { formatRupiah } from '../utils/formatters';
import { subViewVariants } from '../utils/motion';

type UploadStage = 'event-form' | 'payment' | 'published';

const FACULTIES: FacultyUnit[] = [
  'Unit Kemahasiswaan',
  'FIP',
  'FBS',
  'FMIPA',
  'FIS',
  'FT',
  'FE',
  'FIK',
  'FPPsi',
];

const EVENT_CATEGORIES: EventCategory[] = [
  'Talkshow',
  'Seminar',
  'Workshop',
  'Kompetisi',
  'Pameran',
  'Festival',
  'Pengabdian Masyarakat',
  'Konser',
  'Lomba',
  'Kegiatan',
  'Lainnya',
];

const PRESET_POSTERS = [
  {
    label: 'Pesta Rawamangun',
    url: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_02.03.29_b09c7573.jpeg',
  },
  {
    label: 'Closing EraFest',
    url: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_02.11.57_a4a623d4.jpeg',
  },
  {
    label: 'Semnas Digital',
    url: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_02.08.14_fec1e132.jpeg',
  },
  {
    label: 'Bincang PR',
    url: '/assets/aistudio/WhatsApp_Image_2026-12-16_at_02.10.29_66a104fa.jpeg',
  },
];

export const UploadEventPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const editEventId = searchParams.get('edit');
  const navigate = useNavigate();

  const {
    currentUser,
    isOrganizer,
    events,
    publishOrSaveEvent,
  } = useUnjverse();

  const editingEvent = useMemo(
    () => (editEventId ? events.find((e) => e.id === editEventId) : undefined),
    [editEventId, events]
  );

  const canEditExisting =
    editingEvent &&
    isOrganizer &&
    editingEvent.organizerId === currentUser?.id;

  const [stage, setStage] = useState<UploadStage>('event-form');

  const userType: PenyelenggaraCategory =
    currentUser?.role === 'penyelenggara'
      ? (currentUser.category as PenyelenggaraCategory)
      : 'Internal';

  const [title, setTitle] = useState(editingEvent?.title || '');
  const [category, setCategory] = useState<EventCategory>(
    editingEvent?.category || 'Seminar'
  );
  const [faculty, setFaculty] = useState<FacultyUnit>(
    editingEvent?.faculty || 'Unit Kemahasiswaan'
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
    editingEvent?.organizerContact ||
      (currentUser?.phone && currentUser.phone !== '-' ? currentUser.phone : '')
  );
  const [posterUrl, setPosterUrl] = useState(
    editingEvent?.posterUrl || PRESET_POSTERS[0].url
  );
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
  const [paymentMethod, setPaymentMethod] = useState('QRIS UNJVERSE');
  const [publishedEventId, setPublishedEventId] = useState<string | null>(null);

  const publicationFee = userType === 'Internal' ? 25000 : 150000;

  if (!isOrganizer) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-3xl p-7 text-center space-y-4 border border-slate-200 shadow-xs mt-4">
        <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <h1 className="font-display font-extrabold text-xl text-[#0B2E22]">
          Khusus Akun Penyelenggara
        </h1>
        <p className="text-sm text-slate-600">
          {currentUser
            ? 'Akun Pengunjung hanya dapat melihat, menyimpan, dan membeli tiket event.'
            : 'Masuk sebagai Penyelenggara melalui menu Profil untuk mengunggah dan mengelola event.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-1">
          {!currentUser && (
            <Link
              to="/pilih-peran"
              className="px-5 py-3 rounded-xl bg-[#085E45] text-white text-sm font-bold"
            >
              Masuk via Profil
            </Link>
          )}
          <Link
            to="/"
            className="px-5 py-3 rounded-xl bg-slate-100 text-[#0B2E22] text-sm font-bold"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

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
    if (!organizerContact.trim()) missing.push('No. Telepon Penyelenggara');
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
      setErrorMsg('Lengkapi seluruh kolom bertanda wajib sebelum melanjutkan.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setMissingFields([]);

    if (canEditExisting && editingEvent) {
      const res = publishOrSaveEvent(
        {
          title: title.trim(),
          category,
          faculty,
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

    setStage('payment');
  };

  const handlePublicationPayment = (simulateSuccess: boolean) => {
    setErrorMsg(null);
    const parsedQuota = parseInt(quota, 10) || 100;
    const parsedPrice = parseInt(ticketPrice, 10) || 0;

    const result = publishOrSaveEvent(
      {
        title: title.trim(),
        category,
        faculty,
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
          'Pembayaran belum berhasil. Silakan coba kembali untuk menerbitkan event.'
      );
      return;
    }

    setPublishedEventId(result.event.id);
    setStage('published');
  };

  return (
    <div className="max-w-3xl mx-auto pb-10 space-y-4 sm:space-y-5 min-w-0 w-full">
        {stage !== 'published' && (
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => (stage === 'payment' ? setStage('event-form') : navigate(-1))}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#085E45] hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </button>
            <span className="text-xs font-bold text-[#085E45]">
              {canEditExisting ? 'Kelola Event' : 'Publikasi Event Baru'}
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

        <AnimatePresence mode="wait">
          {stage === 'event-form' && (
            <motion.form
              key="event-form"
              variants={subViewVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              onSubmit={handleInspectEventForm}
              className="bg-white rounded-3xl p-4 sm:p-8 shadow-sm border border-[#085E45]/10 space-y-5"
            >
              <div>
                <p className="text-xs font-bold text-[#085E45]">
                  {canEditExisting ? 'Edit Event' : `Penyelenggara ${userType}`}
                </p>
                <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0B2E22] mt-0.5">
                  {canEditExisting ? 'Kelola Informasi Event' : 'Formulir Informasi Event'}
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
                    {EVENT_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                    Fakultas / Unit Penyelenggara *
                  </label>
                  <select
                    value={faculty}
                    onChange={(e) => setFaculty(e.target.value as FacultyUnit)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#085E45]"
                  >
                    {FACULTIES.map((f) => (
                      <option key={f} value={f}>
                        {f}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="min-w-0">
                  <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                    Tanggal Pelaksanaan *
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full min-w-0 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5 min-w-0">
                  <div className="min-w-0">
                    <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                      Mulai *
                    </label>
                    <input
                      type="time"
                      value={startTime}
                      onChange={(e) => setStartTime(e.target.value)}
                      className="w-full min-w-0 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                      Selesai *
                    </label>
                    <input
                      type="time"
                      value={endTime}
                      onChange={(e) => setEndTime(e.target.value)}
                      className="w-full min-w-0 px-3 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                    />
                  </div>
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
                    No. Telepon Penyelenggara *
                  </label>
                  <input
                    type="tel"
                    placeholder="Contoh: 0812-3456-7890 (Nama CP)"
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

                <div className="sm:col-span-2 space-y-2.5">
                  <label className="block text-xs font-bold text-[#0B2E22]">
                    Poster Event *
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#085E45]/10 hover:bg-[#085E45]/20 text-[#085E45] text-xs font-bold cursor-pointer">
                      <ImagePlus className="w-4 h-4" />
                      Unggah Gambar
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
                    <div className="mt-2 rounded-2xl overflow-hidden border border-slate-200 max-w-sm">
                      <img
                        src={posterUrl}
                        alt="Preview Poster Event"
                        className="w-full h-40 object-cover"
                      />
                    </div>
                  )}
                </div>

                <div className="sm:col-span-2 bg-[#F7F8F4] p-4 rounded-2xl space-y-3 border border-slate-200/70">
                  <label className="flex items-center gap-2.5 text-xs sm:text-sm font-bold text-[#0B2E22] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={hasTicket}
                      onChange={(e) => setHasTicket(e.target.checked)}
                      className="w-4 h-4 accent-[#085E45]"
                    />
                    Event menyediakan pendaftaran / tiket online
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
                        Kuota Peserta *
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
                {canEditExisting ? 'Simpan Perubahan Event' : 'Lanjutkan ke Publikasi'}
              </button>
            </motion.form>
          )}

          {stage === 'payment' && (
            <motion.div
              key="payment"
              variants={subViewVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="bg-white rounded-3xl p-5 sm:p-8 shadow-sm border border-[#085E45]/10 space-y-5"
            >
              <div>
                <h1 className="font-display font-extrabold text-xl text-[#0B2E22]">
                  Konfirmasi Biaya Publikasi
                </h1>
                <p className="text-xs text-slate-600 mt-1">
                  Selesaikan pembayaran publikasi agar event langsung tampil di Beranda.
                </p>
              </div>

              <div className="bg-[#F7F8F4] p-4 rounded-2xl border border-slate-200 space-y-2 text-sm">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">Nama Event</span>
                  <span className="font-bold text-[#0B2E22] text-right">{title}</span>
                </div>
                <div className="flex justify-between gap-2">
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
                  <option value="QRIS UNJVERSE">QRIS UNJVERSE</option>
                  <option value="Virtual Account Bank">Virtual Account Bank</option>
                </select>
              </div>

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => handlePublicationPayment(true)}
                  className="w-full py-3.5 rounded-xl bg-[#085E45] hover:bg-[#064935] text-white font-display font-bold text-sm cursor-pointer"
                >
                  Bayar &amp; Terbitkan Event
                </button>
                <button
                  type="button"
                  onClick={() => handlePublicationPayment(false)}
                  className="w-full py-2.5 rounded-xl text-slate-500 hover:text-red-700 hover:bg-red-50 font-semibold text-xs cursor-pointer"
                >
                  Batalkan Pembayaran
                </button>
              </div>
            </motion.div>
          )}

          {stage === 'published' && (
            <motion.div
              key="published"
              variants={subViewVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-[#085E45]/15 text-center space-y-5"
            >
              <div className="w-16 h-16 rounded-full bg-[#085E45]/10 text-[#085E45] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div>
                <h1 className="font-display font-extrabold text-2xl text-[#0B2E22]">
                  Event Berhasil Dipublikasikan!
                </h1>
                <p className="text-sm text-slate-600 mt-1.5 max-w-md mx-auto">
                  Event <strong>{title}</strong> kini sudah tayang dan dapat dilihat di
                  Beranda serta Kalender UNJVERSE.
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
                  to="/"
                  className="flex-1 py-3 px-5 rounded-xl bg-[#F7DC3D] hover:bg-[#EAD02F] text-[#0B2E22] font-display font-bold text-sm"
                >
                  Kembali ke Beranda
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
  );
};
