import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  Music,
  Plus,
  Search,
  SlidersHorizontal,
  Trophy,
  Users,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { CalendarModal } from '../components/CalendarModal';
import { useUnjverse } from '../context/UnjverseContext';
import { EventCategory } from '../types/unjverse';
import {
  formatDayMonth,
  formatMonthYear,
  formatRupiah,
  formatShortDateBadge,
} from '../utils/formatters';

const CATEGORIES: { label: 'Semua' | EventCategory; icon?: React.ReactNode }[] = [
  { label: 'Semua' },
  { label: 'Seminar', icon: <GraduationCap className="w-3.5 h-3.5" /> },
  { label: 'Konser', icon: <Music className="w-3.5 h-3.5" /> },
  { label: 'Lomba', icon: <Trophy className="w-3.5 h-3.5" /> },
  { label: 'Workshop', icon: <Briefcase className="w-3.5 h-3.5" /> },
];

export const BerandaPage: React.FC = () => {
  const { currentUser, events } = useUnjverse();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | EventCategory>('Semua');
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [calendarOpen, setCalendarOpen] = useState(false);

  const [stripStartDay, setStripStartDay] = useState(11); // 11..17 matching PDF Page 3

  const isOrganizer = currentUser?.role === 'penyelenggara';

  const publishedEvents = useMemo(
    () => events.filter((e) => e.status === 'Published'),
    [events]
  );

  const myOrganizerEvents = useMemo(() => {
    if (!isOrganizer || !currentUser) return [];
    return events.filter((e) => e.organizerId === currentUser.id);
  }, [events, isOrganizer, currentUser]);

  const filteredEvents = useMemo(() => {
    return publishedEvents.filter((ev) => {
      const matchCat =
        selectedCategory === 'Semua' || ev.category === selectedCategory;
      const matchDate = !selectedDate || ev.date === selectedDate;
      const q = searchQuery.trim().toLowerCase();
      const matchQuery =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.organizerName.toLowerCase().includes(q) ||
        ev.location.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q);
      return matchCat && matchDate && matchQuery;
    });
  }, [publishedEvents, selectedCategory, selectedDate, searchQuery]);

  const stripDays = useMemo(() => {
    const dayLabels = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
    const result: { day: number; label: string; dateStr: string; hasEvent: boolean }[] = [];
    for (let i = 0; i < 7; i++) {
      const d = stripStartDay + i;
      if (d > 31) break;
      const dateStr = `2026-12-${String(d).padStart(2, '0')}`;
      const dateObj = new Date(2026, 11, d);
      const labelIdx = (dateObj.getDay() + 6) % 7;
      result.push({
        day: d,
        label: dayLabels[labelIdx],
        dateStr,
        hasEvent: publishedEvents.some((ev) => ev.date === dateStr),
      });
    }
    return result;
  }, [stripStartDay, publishedEvents]);

  const getMinPrice = (ev: (typeof events)[number]) => {
    if (!ev.hasTicket || ev.ticketTiers.length === 0) return 'Gratis';
    const min = Math.min(...ev.ticketTiers.map((t) => t.price));
    return formatRupiah(min);
  };

  const getTotalParticipants = (ev: (typeof events)[number]) =>
    ev.ticketTiers.reduce((acc, t) => acc + t.sold, 0);

  return (
    <AppShell onOpenCalendar={() => setCalendarOpen(true)}>
      {/* Curved Cosmic Gradient Greeting Banner matching PDF Design Page 3 */}
      <section className="bg-gradient-to-br from-[#0B2E22] via-[#085E45] to-[#1A6B42] text-white rounded-3xl p-5 sm:p-7 shadow-md mb-5 relative overflow-hidden">
        <div
          className="absolute -right-8 -top-10 w-56 h-56 rounded-full opacity-30 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(247,220,61,0.55) 0%, rgba(8,94,69,0) 70%)',
          }}
        />
        <svg
          viewBox="0 0 120 80"
          className="absolute right-4 top-2 w-24 h-16 opacity-35 pointer-events-none"
          aria-hidden="true"
        >
          <path d="M 92,16 L 95,24 L 103,27 L 95,30 L 92,38 L 89,30 L 81,27 L 89,24 Z" fill="#F7DC3D" />
          <path d="M 54,48 L 56,53 L 61,55 L 56,57 L 54,62 L 52,57 L 47,55 L 52,53 Z" fill="#F7DC3D" />
        </svg>

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display font-extrabold text-xl sm:text-2xl">
                Halo, {currentUser ? currentUser.name : 'Pengunjung'}!
              </h1>
              <span
                className={`text-[11px] font-bold px-3 py-0.5 rounded-full ${
                  isOrganizer
                    ? 'bg-gradient-to-r from-[#F7DC3D] to-[#ECC31D] text-[#0B2E22]'
                    : 'bg-white/20 text-white border border-white/20'
                }`}
              >
                {currentUser ? currentUser.category : 'Tamu / Umum'}
              </span>
            </div>
            <p className="text-sm text-white/90 mt-1">
              {isOrganizer
                ? 'Kelola jadwal & publikasi event kampusmu.'
                : 'Temukan event seru di UNJ hari ini.'}
            </p>
          </div>

          {!currentUser && (
            <Link
              to="/"
              className="self-start sm:self-auto px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#F7DC3D] to-[#ECC31D] hover:brightness-95 text-[#0B2E22] font-display font-bold text-xs transition-all whitespace-nowrap"
            >
              Masuk / Pilih Peran
            </Link>
          )}
        </div>
      </section>

      {/* Main Responsive Layout */}
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-4 space-y-4">
          {/* Mini Calendar Strip matching PDF Page 3 */}
          <div className="bg-white rounded-2xl p-4 shadow-xs border border-[#085E45]/10">
            <div className="flex items-center justify-between mb-3">
              <button
                type="button"
                onClick={() => setCalendarOpen(true)}
                className="font-display font-bold text-sm text-[#0B2E22] hover:text-[#085E45] flex items-center gap-1.5 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#085E45]" />
                {formatMonthYear(2026, 11)}
              </button>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setStripStartDay((d) => Math.max(1, d - 7))}
                  aria-label="Minggu Sebelumnya"
                  className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setStripStartDay((d) => Math.min(25, d + 7))}
                  aria-label="Minggu Berikutnya"
                  className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center">
              {stripDays.map((item) => {
                const isSelected = selectedDate === item.dateStr;
                return (
                  <button
                    key={item.dateStr}
                    type="button"
                    onClick={() =>
                      setSelectedDate(isSelected ? null : item.dateStr)
                    }
                    className="flex flex-col items-center py-1.5 rounded-xl hover:bg-[#F7F8F4] transition-colors cursor-pointer"
                  >
                    <span className="text-[10px] font-medium text-slate-400">
                      {item.label}
                    </span>
                    <span
                      className={`w-8 h-8 mt-1 rounded-full flex items-center justify-center text-xs font-bold tabular-nums transition-colors ${
                        isSelected
                          ? 'bg-gradient-to-br from-[#F7DC3D] to-[#ECC31D] text-[#0B2E22] shadow-xs'
                          : 'text-[#0B2E22]'
                      }`}
                    >
                      {item.day}
                    </span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                        item.hasEvent ? 'bg-[#085E45]' : 'bg-transparent'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => setCalendarOpen(true)}
                className="font-semibold text-[#085E45] hover:underline cursor-pointer"
              >
                Buka Kalender Penuh
              </button>
              {selectedDate && (
                <button
                  type="button"
                  onClick={() => setSelectedDate(null)}
                  className="font-semibold text-slate-500 hover:text-[#0B2E22] cursor-pointer"
                >
                  Reset Tanggal
                </button>
              )}
            </div>
          </div>

          {/* Organizer CTA Button matching PDF Page 3 ("+ Buat Event Baru") */}
          {isOrganizer && (
            <button
              type="button"
              onClick={() => navigate('/upload-event')}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white font-display font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Plus className="w-5 h-5 text-[#F7DC3D]" />
              Buat Event Baru
            </button>
          )}
        </div>

        {/* Right Column: Search, Category Chips, and Event Lists */}
        <div className="lg:col-span-8 space-y-5">
          {/* Search Bar + Yellow Filter Button matching PDF Page 3 */}
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari event, seminar, atau UKM..."
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#085E45] shadow-xs"
              />
            </div>
            <button
              type="button"
              onClick={() => setCalendarOpen(true)}
              aria-label="Filter Kalender"
              className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F7DC3D] to-[#ECC31D] hover:brightness-95 text-[#0B2E22] flex items-center justify-center shrink-0 shadow-xs transition-all cursor-pointer"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Category Chips with icons matching PDF Page 3 */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.label}
                type="button"
                onClick={() => setSelectedCategory(cat.label)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer ${
                  selectedCategory === cat.label
                    ? 'bg-[#085E45] text-white shadow-xs'
                    : 'bg-white text-[#0B2E22] border border-slate-200 hover:border-[#085E45]'
                }`}
              >
                {cat.icon}
                {cat.label}
              </button>
            ))}
          </div>

          {/* Penyelenggara: Event Saya & Upcoming */}
          {isOrganizer && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                  Event Saya &amp; Upcoming
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('/profil?tab=events')}
                  className="text-xs font-bold text-[#085E45] hover:underline cursor-pointer"
                >
                  Kelola →
                </button>
              </div>

              {myOrganizerEvents.length === 0 ? (
                <div className="bg-white rounded-2xl p-6 text-center border border-slate-200">
                  <p className="text-sm text-slate-600">
                    Anda belum membuat event. Klik &ldquo;Buat Event Baru&rdquo; untuk
                    mempublikasikan event pertama Anda.
                  </p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {myOrganizerEvents.map((ev) => (
                    <article
                      key={ev.id}
                      className="bg-white rounded-2xl p-3.5 shadow-xs border border-[#085E45]/10 flex gap-3.5 items-center"
                    >
                      <img
                        src={ev.posterUrl}
                        alt={ev.title}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="inline-block bg-[#F7DC3D]/45 text-[#0B2E22] px-2 py-0.5 rounded-md text-[10px] font-bold tabular-nums">
                          {formatShortDateBadge(ev.date)} · {ev.startTime} WIB
                        </span>
                        <h3 className="font-display font-bold text-sm text-[#0B2E22] truncate mt-1">
                          {ev.title}
                        </h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1 truncate mt-0.5">
                          <MapPin className="w-3 h-3 shrink-0 text-[#085E45]" />
                          {ev.location}
                        </p>
                        <div className="flex items-center justify-between gap-2 mt-2">
                          <span className="text-[11px] font-semibold text-[#085E45] inline-flex items-center gap-1 tabular-nums">
                            <Users className="w-3 h-3" />
                            {ev.status} · {getTotalParticipants(ev)} Peserta
                          </span>
                          <button
                            type="button"
                            onClick={() => navigate(`/upload-event?edit=${ev.id}`)}
                            className="px-3 py-1 rounded-lg bg-[#085E45] hover:bg-[#064935] text-white text-xs font-bold cursor-pointer"
                          >
                            Kelola
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Upcoming Events / Event di Tanggal Terpilih */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                {selectedDate
                  ? `Event di ${formatDayMonth(selectedDate)}`
                  : 'Upcoming Event'}
              </h2>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Semua');
                  setSelectedDate(null);
                  setSearchQuery('');
                }}
                className="text-xs font-bold text-[#085E45] hover:underline cursor-pointer"
              >
                Lihat Semua →
              </button>
            </div>

            {filteredEvents.length === 0 ? (
              <div className="bg-white rounded-2xl p-8 text-center border border-slate-200 space-y-2">
                <p className="font-display font-bold text-base text-[#0B2E22]">
                  Tidak ada event yang sesuai
                </p>
                <p className="text-xs text-slate-500">
                  Coba ubah kata kunci pencarian, kategori, atau pilih tanggal lain pada
                  kalender.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {filteredEvents.map((ev) => {
                  const isOwnEvent =
                    isOrganizer && currentUser?.id === ev.organizerId;
                  return (
                    <article
                      key={ev.id}
                      onClick={() => navigate(`/event/${ev.id}`)}
                      className="bg-white rounded-2xl p-3.5 sm:p-4 shadow-xs border border-slate-200/80 hover:border-[#085E45] transition-all flex flex-col sm:flex-row gap-4 cursor-pointer group"
                    >
                      <img
                        src={ev.posterUrl}
                        alt={ev.title}
                        referrerPolicy="no-referrer"
                        className="w-full sm:w-32 h-40 sm:h-28 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold text-[#085E45] tabular-nums">
                            <span className="bg-gradient-to-r from-[#F7DC3D]/60 to-[#F7DC3D]/35 text-[#0B2E22] px-2.5 py-0.5 rounded-md">
                              {formatShortDateBadge(ev.date)} · {ev.startTime} WIB
                            </span>
                            <span>{ev.category}</span>
                            <span>·</span>
                            <span className="text-slate-500 font-medium">
                              {ev.organizerName}
                            </span>
                          </div>
                          <h3 className="font-display font-bold text-base text-[#0B2E22] group-hover:text-[#085E45] transition-colors mt-1.5">
                            {ev.title}
                          </h3>
                          <p className="text-xs text-slate-600 flex items-center gap-1 mt-1">
                            <MapPin className="w-3.5 h-3.5 text-[#085E45] shrink-0" />
                            <span className="truncate">{ev.location}</span>
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-3 mt-3 pt-2.5 border-t border-slate-100">
                          <span className="text-xs font-bold text-[#0B2E22] tabular-nums">
                            {getMinPrice(ev)}
                          </span>
                          <div className="flex items-center gap-2">
                            {isOwnEvent && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate(`/upload-event?edit=${ev.id}`);
                                }}
                                className="px-3.5 py-1.5 rounded-xl border border-[#085E45] text-[#085E45] text-xs font-bold hover:bg-[#085E45]/5 cursor-pointer"
                              >
                                Kelola
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/event/${ev.id}`);
                              }}
                              className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white text-xs font-bold transition-all cursor-pointer"
                            >
                              Lihat Detail
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>

      <CalendarModal
        isOpen={calendarOpen}
        onClose={() => setCalendarOpen(false)}
        selectedDate={selectedDate}
        onSelectDate={setSelectedDate}
      />
    </AppShell>
  );
};
