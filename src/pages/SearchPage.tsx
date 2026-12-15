import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Bookmark,
  Calendar,
  Check,
  Clock,
  Heart,
  Home,
  Image,
  LayoutGrid,
  Mic,
  MonitorPlay,
  MoreHorizontal,
  Newspaper,
  Search,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  User as UserIcon,
  Wrench,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { NotificationDrawer } from '../components/NotificationDrawer';
import { UnjverseLogo } from '../components/UnjverseLogo';
import { useUnjverse } from '../context/UnjverseContext';
import { EventCategory, FacultyUnit } from '../types/unjverse';

const FACULTIES: FacultyUnit[] = [
  'FIP',
  'FBS',
  'FMIPA',
  'FIS',
  'FT',
  'FE',
  'FIK',
  'FPPsi',
  'Unit Kemahasiswaan',
];

const CATEGORY_GRID: {
  id: 'Semua' | EventCategory;
  label: string;
  icon: React.ReactNode;
}[] = [
  { id: 'Semua', label: 'Semua Kategori', icon: <LayoutGrid className="w-5 h-5" /> },
  { id: 'Talkshow', label: 'Talkshow', icon: <Mic className="w-5 h-5" /> },
  { id: 'Seminar', label: 'Seminar', icon: <MonitorPlay className="w-5 h-5" /> },
  { id: 'Workshop', label: 'Workshop', icon: <Wrench className="w-5 h-5" /> },
  { id: 'Kompetisi', label: 'Kompetisi', icon: <Trophy className="w-5 h-5" /> },
  { id: 'Pameran', label: 'Pameran', icon: <Image className="w-5 h-5" /> },
  { id: 'Festival', label: 'Festival', icon: <Sparkles className="w-5 h-5" /> },
  {
    id: 'Pengabdian Masyarakat',
    label: 'Pengabdian Masyarakat',
    icon: <Heart className="w-5 h-5" />,
  },
  { id: 'Lainnya', label: 'Lainnya', icon: <MoreHorizontal className="w-5 h-5" /> },
];

export const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    events,
    currentUser,
    isVisitor,
    notifications,
    isEventSaved,
    toggleSaveEvent,
    showToast,
  } = useUnjverse();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [selectedFaculties, setSelectedFaculties] = useState<FacultyUnit[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | EventCategory>(
    (searchParams.get('cat') as 'Semua' | EventCategory) || 'Semua'
  );
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sortBy, setSortBy] = useState<'terbaru' | 'terdekat'>('terbaru');

  // Filter sheet state (also allows opening directly via ?filter=1)
  const [filterOpen, setFilterOpen] = useState(searchParams.get('filter') === '1');
  const [draftFaculties, setDraftFaculties] = useState<FacultyUnit[]>(selectedFaculties);
  const [draftCategory, setDraftCategory] = useState<'Semua' | EventCategory>(selectedCategory);
  const [draftDateFrom, setDraftDateFrom] = useState(dateFrom);
  const [draftDateTo, setDraftDateTo] = useState(dateTo);

  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter(
    (n) =>
      !n.isRead &&
      (n.userId === 'all' || (currentUser && n.userId === currentUser.id))
  ).length;

  const openFilterSheet = () => {
    setDraftFaculties(selectedFaculties);
    setDraftCategory(selectedCategory);
    setDraftDateFrom(dateFrom);
    setDraftDateTo(dateTo);
    setFilterOpen(true);
  };

  const toggleDraftFaculty = (fac: FacultyUnit) => {
    setDraftFaculties((prev) =>
      prev.includes(fac) ? prev.filter((f) => f !== fac) : [...prev, fac]
    );
  };

  const resetDraftFilters = () => {
    setDraftFaculties([]);
    setDraftCategory('Semua');
    setDraftDateFrom('');
    setDraftDateTo('');
  };

  const applyFilters = () => {
    setSelectedFaculties(draftFaculties);
    setSelectedCategory(draftCategory);
    setDateFrom(draftDateFrom);
    setDateTo(draftDateTo);
    setFilterOpen(false);
  };

  const resetAllActive = () => {
    setQuery('');
    setSelectedFaculties([]);
    setSelectedCategory('Semua');
    setDateFrom('');
    setDateTo('');
  };

  const filteredEvents = useMemo(() => {
    const published = events.filter((e) => e.status === 'Published');
    const matched = published.filter((ev) => {
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.organizerName.toLowerCase().includes(q) ||
        ev.location.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q) ||
        (ev.faculty && ev.faculty.toLowerCase().includes(q));

      const matchFac =
        selectedFaculties.length === 0 ||
        (ev.faculty && selectedFaculties.includes(ev.faculty));

      // Map equivalent categories seamlessly (Kompetisi <-> Lomba, Festival <-> Konser)
      let matchCat = selectedCategory === 'Semua' || ev.category === selectedCategory;
      if (selectedCategory === 'Kompetisi' && ev.category === 'Lomba') matchCat = true;
      if (selectedCategory === 'Festival' && ev.category === 'Konser') matchCat = true;
      if (selectedCategory === 'Pengabdian Masyarakat' && ev.category === 'Kegiatan')
        matchCat = true;

      const matchFrom = !dateFrom || ev.date >= dateFrom;
      const matchTo = !dateTo || ev.date <= dateTo;

      return matchQuery && matchFac && matchCat && matchFrom && matchTo;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'terdekat') return a.date.localeCompare(b.date);
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [events, query, selectedFaculties, selectedCategory, dateFrom, dateTo, sortBy]);

  const formatShortBox = (dateStr: string) => {
    const [, m, d] = dateStr.split('-');
    const months = [
      'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
      'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
    ];
    return {
      day: parseInt(d, 10),
      month: months[parseInt(m, 10) - 1] || '',
    };
  };

  const handleBookmarkClick = (e: React.MouseEvent, eventId: string) => {
    e.stopPropagation();
    if (!currentUser) {
      showToast('Masuk sebagai Pengunjung di menu Profil untuk menyimpan event.');
      return;
    }
    if (!isVisitor) {
      showToast('Akun Penyelenggara tidak dapat menyimpan event.');
      return;
    }
    toggleSaveEvent(eventId);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F4] text-[#0B2E22] flex flex-col pb-20 md:pb-8 overflow-x-hidden">
      {/* Top Bar matching Search Wireframe in UNJVERSE Green */}
      <header className="sticky top-0 z-30 bg-[#0D3B28] text-white shadow-sm">
        <div className="max-w-4xl mx-auto px-3.5 sm:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => navigate('/')}
              aria-label="Kembali ke Beranda"
              className="w-9 h-9 rounded-full hover:bg-white/10 flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <UnjverseLogo variant="light" size="sm" />
          </div>

          <button
            type="button"
            onClick={() => setNotifOpen(true)}
            aria-label="Notifikasi"
            className="relative w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <Bell className="w-4 h-4 text-white" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#F7DC3D] text-[#0B2E22] text-[10px] font-bold flex items-center justify-center tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="flex-1 w-full max-w-4xl mx-auto px-4 sm:px-6 pt-4 space-y-4"
      >
        {/* Search Input + Filter Button matching reference screen */}
        <div className="flex items-center gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari event, seminar, talkshow..."
              className="w-full pl-10 pr-9 py-3 rounded-2xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#085E45] shadow-xs"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-400 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={openFilterSheet}
            aria-label="Filter Event"
            className="w-12 h-12 rounded-2xl bg-[#F7DC3D] hover:bg-[#EAD02F] text-[#0B2E22] flex items-center justify-center shrink-0 shadow-xs transition-colors cursor-pointer"
          >
            <SlidersHorizontal className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Category Strip */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          {CATEGORY_GRID.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-[#085E45] text-white'
                  : 'bg-white text-[#0B2E22] border border-slate-200 hover:border-[#085E45]'
              }`}
            >
              {cat.id === 'Semua' ? 'Semua' : cat.label}
            </button>
          ))}
        </div>

        {/* Active Filter Chips Row matching reference screen */}
        {(selectedFaculties.length > 0 ||
          selectedCategory !== 'Semua' ||
          dateFrom ||
          dateTo) && (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {selectedFaculties.map((fac) => (
                <button
                  key={fac}
                  type="button"
                  onClick={() =>
                    setSelectedFaculties((prev) => prev.filter((f) => f !== fac))
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#085E45]/10 text-[#085E45] text-xs font-semibold cursor-pointer"
                >
                  {fac}
                  <X className="w-3 h-3" />
                </button>
              ))}
              {selectedCategory !== 'Semua' && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory('Semua')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F7DC3D]/45 text-[#0B2E22] text-xs font-semibold cursor-pointer"
                >
                  {selectedCategory}
                  <X className="w-3 h-3" />
                </button>
              )}
              {(dateFrom || dateTo) && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-200 text-[#0B2E22] text-xs font-medium">
                  {dateFrom || '...'} – {dateTo || '...'}
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={resetAllActive}
              className="text-xs font-bold text-[#085E45] hover:underline cursor-pointer"
            >
              Reset
            </button>
          </div>
        )}

        {/* Count + Sort Bar */}
        <div className="flex items-center justify-between text-xs pt-1">
          <span className="font-bold text-[#0B2E22] tabular-nums">
            {filteredEvents.length} Event Ditemukan
          </span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'terbaru' | 'terdekat')}
            className="bg-white border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-[#0B2E22] focus:outline-none focus:border-[#085E45]"
          >
            <option value="terbaru">Terbaru</option>
            <option value="terdekat">Tanggal Terdekat</option>
          </select>
        </div>

        {/* Result Cards matching reference wireframe (Left Date Box + Thumbnail + Info + Bookmark) */}
        {filteredEvents.length === 0 ? (
          <div className="bg-white rounded-3xl p-8 text-center border border-slate-200 space-y-2">
            <p className="font-display font-bold text-base text-[#0B2E22]">
              Event tidak ditemukan
            </p>
            <p className="text-xs text-slate-500">
              Coba ubah kata kunci pencarian atau reset filter kategori &amp; fakultas.
            </p>
            <button
              type="button"
              onClick={resetAllActive}
              className="mt-2 px-4 py-2 rounded-xl bg-[#085E45] text-white text-xs font-bold cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredEvents.map((ev) => {
              const box = formatShortBox(ev.date);
              const saved = isEventSaved(ev.id);
              return (
                <article
                  key={ev.id}
                  onClick={() => navigate(`/event/${ev.id}`)}
                  className="bg-white rounded-2xl p-3 shadow-xs border border-slate-200/80 hover:border-[#085E45] transition-all flex items-center gap-3 cursor-pointer"
                >
                  {/* Date Square Box */}
                  <div className="w-12 h-14 rounded-xl bg-[#eef5f0] text-[#085E45] flex flex-col items-center justify-center shrink-0">
                    <span className="font-display font-extrabold text-base leading-none tabular-nums">
                      {box.day}
                    </span>
                    <span className="text-[11px] font-semibold mt-0.5">
                      {box.month}
                    </span>
                  </div>

                  {/* Poster Thumbnail */}
                  <img
                    src={ev.posterUrl}
                    alt={ev.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />

                  {/* Event Details */}
                  <div className="flex-1 min-w-0">
                    <h2 className="font-display font-bold text-sm text-[#0B2E22] truncate">
                      {ev.title}
                    </h2>
                    <p className="text-[11px] text-slate-600 truncate mt-0.5">
                      {ev.faculty ? `${ev.faculty} · ` : ''}
                      {ev.location}
                    </p>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5 tabular-nums">
                      <Clock className="w-3 h-3 text-[#085E45] shrink-0" />
                      {ev.startTime} WIB – {ev.endTime} WIB
                    </p>
                  </div>

                  {/* Bookmark only interactive for Visitor (Pengunjung) per RBAC */}
                  {isVisitor && (
                    <button
                      type="button"
                      onClick={(e) => handleBookmarkClick(e, ev.id)}
                      aria-label="Simpan Event"
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                        saved
                          ? 'bg-[#F7DC3D] text-[#0B2E22]'
                          : 'text-slate-400 hover:bg-slate-100 hover:text-[#085E45]'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </motion.main>

      {/* Full-Screen / Sheet Filter Modal matching Screen 1 of WhatsApp reference */}
      <AnimatePresence>
        {filterOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 bg-[#0B2E22]/55 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl max-h-[92vh] flex flex-col overflow-hidden shadow-2xl"
              role="dialog"
              aria-label="Filter Event"
            >
              {/* Header */}
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <h2 className="font-display font-bold text-base text-[#0B2E22]">
                  Filter Event
                </h2>
                <button
                  type="button"
                  onClick={() => setFilterOpen(false)}
                  aria-label="Tutup Filter"
                  className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                {/* Fakultas / Unit Penyelenggara */}
                <div className="space-y-2.5">
                  <h3 className="font-display font-bold text-xs text-[#0B2E22]">
                    Fakultas / Unit Penyelenggara
                  </h3>
                  <button
                    type="button"
                    onClick={() => setDraftFaculties([])}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                      draftFaculties.length === 0
                        ? 'bg-[#085E45] text-white border-[#085E45]'
                        : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {draftFaculties.length === 0 && <Check className="w-3.5 h-3.5" />}
                    Semua Fakultas
                  </button>
                  <div className="grid grid-cols-3 gap-2">
                    {FACULTIES.map((fac) => {
                      const active = draftFaculties.includes(fac);
                      return (
                        <button
                          key={fac}
                          type="button"
                          onClick={() => toggleDraftFaculty(fac)}
                          className={`px-2.5 py-2 rounded-xl border text-[11px] font-medium flex items-center gap-1.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#085E45] bg-[#eef5f0] text-[#085E45] font-bold'
                              : 'border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <span
                            className={`w-3.5 h-3.5 rounded flex items-center justify-center border shrink-0 ${
                              active
                                ? 'bg-[#085E45] border-[#085E45] text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {active && <Check className="w-2.5 h-2.5" />}
                          </span>
                          <span className="truncate">{fac}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Kategori Event Grid matching reference */}
                <div className="space-y-2.5">
                  <h3 className="font-display font-bold text-xs text-[#0B2E22]">
                    Kategori Event
                  </h3>
                  <div className="grid grid-cols-3 gap-2.5">
                    {CATEGORY_GRID.map((cat) => {
                      const active = draftCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setDraftCategory(cat.id)}
                          className={`relative p-3 rounded-2xl border flex flex-col items-center justify-center text-center gap-1.5 transition-all cursor-pointer ${
                            active
                              ? 'border-[#085E45] bg-[#eef5f0] text-[#085E45]'
                              : 'border-slate-200 bg-white text-slate-700 hover:border-[#085E45]/50'
                          }`}
                        >
                          {active && (
                            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#085E45] text-[#F7DC3D] flex items-center justify-center">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                          {cat.icon}
                          <span className="text-[10px] font-semibold leading-tight">
                            {cat.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Waktu Pelaksanaan */}
                <div className="space-y-2.5">
                  <h3 className="font-display font-bold text-xs text-[#0B2E22]">
                    Waktu Pelaksanaan
                  </h3>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="block text-[10px] text-slate-500 mb-1">
                        Dari tanggal
                      </label>
                      <div className="relative">
                        <Calendar className="w-3.5 h-3.5 text-[#085E45] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="date"
                          value={draftDateFrom}
                          onChange={(e) => setDraftDateFrom(e.target.value)}
                          className="w-full pl-8 pr-2 py-2 rounded-xl border border-slate-200 text-xs"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] text-slate-500 mb-1">
                        Sampai tanggal
                      </label>
                      <div className="relative">
                        <Calendar className="w-3.5 h-3.5 text-[#085E45] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="date"
                          value={draftDateTo}
                          onChange={(e) => setDraftDateTo(e.target.value)}
                          className="w-full pl-8 pr-2 py-2 rounded-xl border border-slate-200 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Reset & Terapkan Filter */}
              <div className="p-4 border-t border-slate-100 grid grid-cols-2 gap-3 bg-white">
                <button
                  type="button"
                  onClick={resetDraftFilters}
                  className="py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B2E22] font-bold text-xs cursor-pointer"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={applyFilters}
                  className="py-3 rounded-xl bg-[#085E45] hover:bg-[#064935] text-white font-bold text-xs cursor-pointer"
                >
                  Terapkan Filter
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Bottom Nav */}
      <nav
        aria-label="Navigasi Utama"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 shadow-[0_-4px_20px_rgba(11,46,34,0.06)]"
      >
        <div className="grid grid-cols-4 h-16 max-w-md mx-auto">
          <Link
            to="/"
            className="flex flex-col items-center justify-center gap-1 text-[10px] font-semibold text-slate-500 hover:text-[#085E45]"
          >
            <Home className="w-5 h-5" />
            <span>Beranda</span>
          </Link>
          <div className="flex flex-col items-center justify-center gap-1 text-[10px] font-semibold text-[#085E45]">
            <Search className="w-5 h-5 stroke-[2.4]" />
            <span>Cari</span>
          </div>
          <Link
            to="/press-release"
            className="flex flex-col items-center justify-center gap-1 text-[10px] font-semibold text-slate-500 hover:text-[#085E45]"
          >
            <Newspaper className="w-5 h-5" />
            <span>Press</span>
          </Link>
          <button
            type="button"
            onClick={() => navigate(currentUser ? '/profil' : '/pilih-peran')}
            className="flex flex-col items-center justify-center gap-1 text-[10px] font-semibold text-slate-500 hover:text-[#085E45] cursor-pointer"
          >
            <UserIcon className="w-5 h-5" />
            <span>Profil</span>
          </button>
        </div>
      </nav>

      <NotificationDrawer isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
};
