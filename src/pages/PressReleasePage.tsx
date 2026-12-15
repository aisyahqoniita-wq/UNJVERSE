import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Edit3,
  FileText,
  ImagePlus,
  MapPin,
  Megaphone,
  Search,
  Send,
  User,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useUnjverse } from '../context/UnjverseContext';
import { PressRelease, PressReleaseCategory } from '../types/unjverse';
import { formatFullIndonesianDate } from '../utils/formatters';
import { SPRING_SNAPPY, subViewVariants } from '../utils/motion';

const PR_CATEGORIES: ('Semua' | PressReleaseCategory)[] = [
  'Semua',
  'Event',
  'Kegiatan',
  'Prestasi',
];

export const PressReleasePage: React.FC = () => {
  const {
    currentUser,
    isVisitor,
    isOrganizer,
    pressReleases,
    events,
    saveOrPublishPressRelease,
    saveEventExplicit,
    showToast,
  } = useUnjverse();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const editPrId = searchParams.get('edit');

  const [mode, setMode] = useState<'list' | 'compose'>(
    editPrId && isOrganizer ? 'compose' : 'list'
  );
  const [selectedArticle, setSelectedArticle] = useState<PressRelease | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCat, setSelectedCat] = useState<'Semua' | PressReleaseCategory>('Semua');

  const editingPr = useMemo(
    () => (editPrId ? pressReleases.find((p) => p.id === editPrId) : undefined),
    [editPrId, pressReleases]
  );

  const [prTitle, setPrTitle] = useState(editingPr?.title || '');
  const [prCategory, setPrCategory] = useState<PressReleaseCategory>(
    editingPr?.category || 'Event'
  );
  const [prContent, setPrContent] = useState(editingPr?.content || '');
  const [prDate, setPrDate] = useState(editingPr?.date || '2026-12-18');
  const [prLocation, setPrLocation] = useState(editingPr?.location || '');
  const [prRelatedEventId, setPrRelatedEventId] = useState(
    editingPr?.relatedEventId || ''
  );
  const [prImageUrl, setPrImageUrl] = useState(
    editingPr?.imageUrl ||
      '/assets/aistudio/WhatsApp_Image_2026-12-16_at_02.10.30_17509ddd.jpeg'
  );
  const [formError, setFormError] = useState<string | null>(null);

  const visiblePressReleases = useMemo(() => {
    return pressReleases
      .filter((pr) => pr.status === 'Published')
      .filter((pr) => {
        const matchCat = selectedCat === 'Semua' || pr.category === selectedCat;
        const q = searchQuery.trim().toLowerCase();
        const matchQ =
          !q ||
          pr.title.toLowerCase().includes(q) ||
          pr.summary.toLowerCase().includes(q) ||
          pr.authorName.toLowerCase().includes(q);
        return matchCat && matchQ;
      });
  }, [pressReleases, selectedCat, searchQuery]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPrImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSavePressRelease = (targetStatus: 'Published' | 'Draft') => {
    if (!isOrganizer) return;
    setFormError(null);
    if (!prTitle.trim() || !prContent.trim()) {
      setFormError('Judul kegiatan dan deskripsi cerita wajib diisi.');
      return;
    }

    const summary =
      prContent.trim().length > 130
        ? `${prContent.trim().slice(0, 127)}...`
        : prContent.trim();

    saveOrPublishPressRelease(
      {
        title: prTitle.trim(),
        category: prCategory,
        imageUrl: prImageUrl,
        summary,
        content: prContent.trim(),
        date: prDate || new Date().toISOString().slice(0, 10),
        location: prLocation.trim() || undefined,
        relatedEventId: prRelatedEventId || undefined,
        status: targetStatus,
      },
      editingPr?.id
    );

    setPrTitle('');
    setPrContent('');
    setPrLocation('');
    setMode('list');
  };

  const handleSaveRelatedEvent = (article: PressRelease) => {
    if (!isVisitor) return;
    if (article.relatedEventId) {
      saveEventExplicit(article.relatedEventId);
    } else {
      showToast(`Jadwal "${article.title}" (${formatFullIndonesianDate(article.date)}) ditandai.`);
    }
  };

  const viewKey = selectedArticle
    ? `detail-${selectedArticle.id}`
    : mode === 'compose' && isOrganizer
    ? 'compose'
    : 'list';

  return (
    <div className="w-full max-w-full min-w-0">
      {/* Top Curved Gradient Banner */}
      <section className="bg-gradient-to-br from-[#0D3B28] via-[#085E45] to-[#1A6B42] text-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm mb-5 relative overflow-hidden flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div
          className="absolute right-0 top-0 w-44 h-44 opacity-25 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at top right, #F7DC3D 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-[#F7DC3D] text-[#0B2E22] flex items-center justify-center shrink-0 shadow-xs">
            <Megaphone className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-display font-extrabold text-lg sm:text-2xl">
              Press Release
            </h1>
            <p className="text-xs sm:text-sm text-white/85 mt-0.5">
              {mode === 'compose' && isOrganizer
                ? 'Publikasikan cerita kegiatanmu di UNJ.'
                : 'Berita dan dokumentasi kegiatan terbaru di UNJ.'}
            </p>
          </div>
        </div>

        {isOrganizer && (
          <div className="relative z-10 flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setSelectedArticle(null);
                setMode(mode === 'compose' ? 'list' : 'compose');
              }}
              className="px-4 py-2.5 rounded-xl bg-[#F7DC3D] hover:brightness-95 text-[#0B2E22] font-display font-bold text-xs sm:text-sm transition-all cursor-pointer"
            >
              {mode === 'compose' ? 'Lihat Daftar Press Release' : '+ Tulis Press Release'}
            </button>
          </div>
        )}
      </section>

      <AnimatePresence mode="wait">
        {selectedArticle ? (
          <motion.article
            key={viewKey}
            variants={subViewVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="max-w-3xl mx-auto bg-white rounded-3xl overflow-hidden shadow-sm border border-[#085E45]/10 mb-8"
          >
            <div className="relative h-72 sm:h-96 bg-[#0B2E22] overflow-hidden flex items-center justify-center">
              <img
                src={selectedArticle.imageUrl}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover blur-xl opacity-35 scale-110"
              />
              <img
                src={selectedArticle.imageUrl}
                alt={selectedArticle.title}
                referrerPolicy="no-referrer"
                className="relative z-10 max-h-full w-full object-contain"
              />
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 left-4 z-20 px-3.5 py-2 rounded-xl bg-[#0B2E22]/85 hover:bg-[#0B2E22] text-white text-xs font-bold inline-flex items-center gap-1.5 backdrop-blur-xs cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali
              </button>
            </div>

            <div className="p-4 sm:p-8 space-y-5">
              <span className="inline-block px-3 py-1 rounded-full bg-[#085E45]/10 text-[#085E45] text-xs font-bold">
                {selectedArticle.category}
              </span>

              <h2 className="font-display font-extrabold text-xl sm:text-3xl text-[#0B2E22] leading-tight">
                {selectedArticle.title}
              </h2>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs text-slate-500 pb-4 border-b border-slate-100">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#085E45]" />
                  {formatFullIndonesianDate(selectedArticle.date)}
                </span>
                {selectedArticle.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#085E45]" />
                    {selectedArticle.location}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B2E22]">
                  <User className="w-4 h-4 text-[#085E45]" />
                  {selectedArticle.authorName}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-bold text-base text-[#0B2E22]">
                  Cerita Kegiatan
                </h3>
                <div className="space-y-4 text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {selectedArticle.content}
                </div>
              </div>

              {(isVisitor ||
                selectedArticle.relatedEventId ||
                (isOrganizer && currentUser?.id === selectedArticle.authorId)) && (
                <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-3">
                  {isVisitor && (
                    <button
                      type="button"
                      onClick={() => handleSaveRelatedEvent(selectedArticle)}
                      className="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white font-display font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <Calendar className="w-4 h-4 text-[#F7DC3D]" />
                      Tambahkan ke Kalender
                    </button>
                  )}
                  {selectedArticle.relatedEventId && (
                    <button
                      type="button"
                      onClick={() => navigate(`/event/${selectedArticle.relatedEventId}`)}
                      className="py-3 px-5 rounded-xl bg-[#F7DC3D] hover:bg-[#EAD02F] text-[#0B2E22] font-display font-bold text-xs sm:text-sm cursor-pointer"
                    >
                      Lihat Detail Event
                    </button>
                  )}
                  {isOrganizer && currentUser?.id === selectedArticle.authorId && (
                    <button
                      type="button"
                      onClick={() => {
                        setPrTitle(selectedArticle.title);
                        setPrCategory(selectedArticle.category);
                        setPrContent(selectedArticle.content);
                        setPrDate(selectedArticle.date);
                        setPrLocation(selectedArticle.location || '');
                        setPrRelatedEventId(selectedArticle.relatedEventId || '');
                        setPrImageUrl(selectedArticle.imageUrl);
                        setSelectedArticle(null);
                        setMode('compose');
                      }}
                      className="py-3 px-5 rounded-xl border border-[#085E45] text-[#085E45] font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Edit3 className="w-4 h-4" />
                      Edit Press Release
                    </button>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        ) : mode === 'compose' && isOrganizer ? (
          <motion.div
            key={viewKey}
            variants={subViewVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="max-w-2xl mx-auto bg-white rounded-3xl p-4 sm:p-8 shadow-sm border border-[#085E45]/10 space-y-5 mb-8"
          >
            <div className="relative rounded-2xl overflow-hidden border border-slate-200">
              <img
                src={prImageUrl}
                alt="Preview Foto Kegiatan"
                className="w-full h-44 sm:h-48 object-cover"
              />
              <div className="p-3 bg-[#F7F8F4] flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-slate-600">
                  Foto dokumentasi kegiatan
                </span>
                <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#085E45] text-white text-xs font-bold cursor-pointer">
                  <ImagePlus className="w-4 h-4 text-[#F7DC3D]" />
                  Unggah Foto
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {formError && (
              <p className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                {formError}
              </p>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Judul Kegiatan *
                </label>
                <input
                  type="text"
                  placeholder="Contoh: UNJ Art & Music Festival 2026"
                  value={prTitle}
                  onChange={(e) => setPrTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                    Kategori
                  </label>
                  <select
                    value={prCategory}
                    onChange={(e) =>
                      setPrCategory(e.target.value as PressReleaseCategory)
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="Event">Event</option>
                    <option value="Kegiatan">Kegiatan</option>
                    <option value="Prestasi">Prestasi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                    Event Terkait (Opsional)
                  </label>
                  <select
                    value={prRelatedEventId}
                    onChange={(e) => setPrRelatedEventId(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                  >
                    <option value="">Tidak ada / Umum</option>
                    {events.map((ev) => (
                      <option key={ev.id} value={ev.id}>
                        {ev.title}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  Cerita Kegiatan *
                </label>
                <textarea
                  rows={5}
                  placeholder="Tuliskan deskripsi singkat mengenai kegiatan..."
                  value={prContent}
                  onChange={(e) => setPrContent(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                    Tanggal
                  </label>
                  <input
                    type="date"
                    value={prDate}
                    onChange={(e) => setPrDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                    Lokasi
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Lapangan Rektorat UNJ"
                    value={prLocation}
                    onChange={(e) => setPrLocation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => handleSavePressRelease('Draft')}
                  className="py-3.5 rounded-xl border-2 border-[#085E45] text-[#085E45] hover:bg-[#085E45]/5 font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  Simpan Draft
                </button>
                <button
                  type="button"
                  onClick={() => handleSavePressRelease('Published')}
                  className="py-3.5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4 text-[#F7DC3D]" />
                  Terbitkan Press Release
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={viewKey}
            variants={subViewVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="space-y-4 pb-8 w-full min-w-0"
          >
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between min-w-0">
              <div className="relative flex-1 max-w-md min-w-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari press release..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 max-w-full">
                {PR_CATEGORIES.map((cat) => {
                  const active = selectedCat === cat;
                  return (
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCat(cat)}
                      className={`relative isolate px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                        active
                          ? 'text-white border-[#085E45]'
                          : 'bg-white text-[#0B2E22] border-slate-200 hover:border-[#085E45]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="pressCatPill"
                          transition={SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-[#085E45] shadow-xs z-0"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {visiblePressReleases.length === 0 ? (
              <div className="bg-white rounded-3xl p-8 text-center text-slate-500 text-sm border border-slate-200">
                Belum ada press release yang cocok dengan pencarian Anda.
              </div>
            ) : (
              <div className="grid md:grid-cols-2 gap-3.5">
                {visiblePressReleases.map((pr) => (
                  <article
                    key={pr.id}
                    onClick={() => setSelectedArticle(pr)}
                    className="bg-white rounded-2xl p-3.5 shadow-xs border border-slate-200/80 hover:border-[#085E45] transition-all flex gap-3.5 cursor-pointer group"
                  >
                    <img
                      src={pr.imageUrl}
                      alt={pr.title}
                      referrerPolicy="no-referrer"
                      className="w-24 h-28 sm:w-28 sm:h-32 rounded-xl object-cover object-top shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 text-[10px] sm:text-[11px] font-bold text-[#085E45]">
                          <span className="bg-[#085E45]/10 px-2 py-0.5 rounded-md">
                            {pr.category}
                          </span>
                          <span className="text-slate-500 font-medium">
                            {formatFullIndonesianDate(pr.date)}
                          </span>
                        </div>
                        <h2 className="font-display font-bold text-sm sm:text-base text-[#0B2E22] group-hover:text-[#085E45] line-clamp-2 mt-1">
                          {pr.title}
                        </h2>
                        <p className="text-xs text-slate-600 line-clamp-2 mt-1">
                          {pr.summary}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#085E45] mt-1.5 inline-block group-hover:underline">
                        Baca Selengkapnya →
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
