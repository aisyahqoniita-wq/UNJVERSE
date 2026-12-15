import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  Calendar,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  Mic,
  Music,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useUnjverse } from '../context/UnjverseContext';
import { EventCategory } from '../types/unjverse';
import {
  formatDayMonth,
  formatMonthYear,
  formatRupiah,
  formatShortDateBadge,
} from '../utils/formatters';
import { SPRING_SNAPPY } from '../utils/motion';

const CATEGORIES: { label: 'Semua' | EventCategory; icon?: React.ReactNode }[] = [
  { label: 'Semua' },
  { label: 'Talkshow', icon: <Mic className="w-3.5 h-3.5" /> },
  { label: 'Seminar', icon: <GraduationCap className="w-3.5 h-3.5" /> },
  { label: 'Workshop', icon: <Briefcase className="w-3.5 h-3.5" /> },
  { label: 'Konser', icon: <Music className="w-3.5 h-3.5" /> },
  { label: 'Festival', icon: <Sparkles className="w-3.5 h-3.5" /> },
  { label: 'Lomba', icon: <Trophy className="w-3.5 h-3.5" /> },
];

export const BerandaPage: React.FC = () => {
  const {
    currentUser,
    isOrganizer,
    events,
    openCalendar,
    selectedCalendarDate,
    setSelectedCalendarDate,
  } = useUnjverse();
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] = useState<'Semua' | EventCategory>('Semua');
  const [stripStartDay, setStripStartDay] = useState(16);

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
      const matchDate = !selectedCalendarDate || ev.date === selectedCalendarDate;
      return matchCat && matchDate;
    });
  }, [publishedEvents, selectedCategory, selectedCalendarDate]);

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
    return min === 0 ? 'Gratis' : formatRupiah(min);
  };

  const getTotalParticipants = (ev: (typeof events)[number]) =>
    ev.ticketTiers.reduce((acc, t) => acc + t.sold, 0);

  return (
    <div className="w-full max-w-full min-w-0">
      {/* Greeting Banner */}
      <section className="bg-gradient-to-br from-[#0D3B28] via-[#085E45] to-[#1A6B42] text-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-sm mb-4 sm:mb-5 relative overflow-hidden">
        <div
          className="absolute -right-8 -top-10 w-48 h-48 rounded-full opacity-25 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(247,220,61,0.55) 0%, rgba(8,94,69,0) 70%)',
          }}
        />
        <div className="relative z-10 flex items-center justify-between gap-3 min-w-0">
          <div className="min-w-0 w-full">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              <h1 className="font-display font-extrabold text-lg sm:text-2xl truncate">
                Halo, {currentUser ? currentUser.name : 'Pengunjung'}!
              </h1>
              {currentUser && (
                <span
                  className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                    isOrganizer
                      ? 'bg-[#F7DC3D] text-[#0B2E22]'
                      : 'bg-white/20 text-white'
                  }`}
                >
                  {currentUser.category}
                </span>
              )}
            </div>
            <p className="text-xs sm:text-sm text-white/85 mt-1">
              {isOrganizer
                ? 'Kelola jadwal dan publikasi event kampus Anda.'
                : 'Temukan informasi event dan kegiatan kampus UNJ.'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Responsive Layout (min-w-0 prevents CSS Grid overflow on narrow mobile screens) */}
      <div className="grid lg:grid-cols-12 gap-4 sm:gap-6 items-start">
        {/* Left Column: Mini Calendar Strip + Organizer CTA */}
        <div className="lg:col-span-4 space-y-3.5 min-w-0 w-full">
          <div className="bg-white rounded-2xl p-3.5 sm:p-4 shadow-xs border border-[#085E45]/10 w-full">
            <div className="flex items-center justify-between mb-2.5 gap-2">
              <button
                type="button"
                onClick={openCalendar}
                className="font-display font-bold text-sm text-[#0B2E22] hover:text-[#085E45] flex items-center gap-1.5 cursor-pointer min-w-0 truncate"
              >
                <Calendar className="w-4 h-4 text-[#085E45] shrink-0" />
                <span className="truncate">{formatMonthYear(2026, 11)}</span>
              </button>
              <div className="flex items-center gap-1 shrink-0">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={() => setStripStartDay((d) => Math.max(1, d - 7))}
                  aria-label="Minggu Sebelumnya"
                  className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  type="button"
                  onClick={() => setStripStartDay((d) => Math.min(25, d + 7))}
                  aria-label="Minggu Berikutnya"
                  className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-0.5 sm:gap-1 text-center">
              {stripDays.map((item) => {
                const isSelected = selectedCalendarDate === item.dateStr;
                return (
                  <motion.button
                    whileTap={{ scale: 0.92 }}
                    key={item.dateStr}
                    type="button"
                    onClick={() =>
                      setSelectedCalendarDate(isSelected ? null : item.dateStr)
                    }
                    className="flex flex-col items-center py-1 rounded-xl hover:bg-[#F7F8F4] transition-colors cursor-pointer min-w-0"
                  >
                    <span className="text-[10px] font-medium text-slate-400">
                      {item.label}
                    </span>
                    <span
                      className={`w-7 h-7 sm:w-8 sm:h-8 mt-1 rounded-full flex items-center justify-center text-xs font-bold tabular-nums transition-colors ${
                        isSelected
                          ? 'bg-[#F7DC3D] text-[#0B2E22] shadow-xs'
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
                  </motion.button>
                );
              })}
            </div>

            <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs gap-2">
              <button
                type="button"
                onClick={openCalendar}
                className="font-semibold text-[#085E45] hover:underline cursor-pointer"
              >
                Buka Kalender Penuh
              </button>
              {selectedCalendarDate && (
                <button
                  type="button"
                  onClick={() => setSelectedCalendarDate(null)}
                  className="font-semibold text-slate-500 hover:text-[#0B2E22] cursor-pointer"
                >
                  Reset Tanggal
                </button>
              )}
            </div>
          </div>

          {/* Organizer-only CTA */}
          {isOrganizer && (
            <motion.button
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={() => navigate('/upload-event')}
              className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white font-display font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Plus className="w-5 h-5 text-[#F7DC3D]" />
              Buat Event Baru
            </motion.button>
          )}
        </div>

        {/* Right Column: Search Trigger (opens full Search + Kategori page), Category Chips, Event Feed */}
        <div className="lg:col-span-8 space-y-4 min-w-0 w-full">
          {/* Tapping Search navigates directly to dedicated full-screen /search + kategori page */}
          <div className="flex items-center gap-2 min-w-0 w-full">
            <motion.button
              whileTap={{ scale: 0.985 }}
              type="button"
              onClick={() => navigate('/search')}
              className="flex-1 min-w-0 px-3.5 sm:px-4 py-3 rounded-2xl bg-white border border-slate-200 hover:border-[#085E45] text-left flex items-center gap-2.5 shadow-xs transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="text-xs sm:text-sm text-slate-400 truncate">
                Cari event, seminar, talkshow, atau fakultas...
              </span>
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.93 }}
              type="button"
              onClick={() => navigate('/search?filter=1')}
              aria-label="Filter Event"
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#F7DC3D] hover:bg-[#EAD02F] text-[#0B2E22] flex items-center justify-center shrink-0 shadow-xs transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 w-full max-w-full">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.label;
              return (
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  key={cat.label}
                  type="button"
                  onClick={() => setSelectedCategory(cat.label)}
                  className={`relative isolate px-3.5 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 cursor-pointer border ${
                    active
                      ? 'text-white border-[#085E45]'
                      : 'bg-white text-[#0B2E22] border-slate-200 hover:border-[#085E45]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="berandaCatPill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-[#085E45] shadow-xs z-0"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {cat.icon}
                    {cat.label}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Penyelenggara: Event Saya & Upcoming */}
          {isOrganizer && (
            <section className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display font-bold text-base sm:text-lg text-[#0B2E22]">
                  Event Saya &amp; Upcoming
                </h2>
                <button
                  type="button"
                  onClick={() => navigate('/profil?tab=events')}
                  className="text-xs font-bold text-[#085E45] hover:underline shrink-0 cursor-pointer"
                >
                  Kelola →
                </button>
              </div>

              {myOrganizerEvents.length === 0 ? (
                <div className="bg-white rounded-2xl p-5 text-center border border-slate-200">
                  <p className="text-xs sm:text-sm text-slate-600">
                    Anda belum membuat event. Tekan tombol &ldquo;Buat Event Baru&rdquo; untuk memulai publikasi.
                  </p>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 gap-3">
                  {myOrganizerEvents.map((ev) => (
                    <motion.article
                      whileTap={{ scale: 0.985 }}
                      key={ev.id}
                      className="bg-white rounded-2xl p-3 shadow-xs border border-[#085E45]/10 flex gap-3 items-center min-w-0"
                    >
                      <img
                        src={ev.posterUrl}
                        alt={ev.title}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 sm:w-18 sm:h-18 rounded-xl object-cover object-top shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="inline-block bg-[#F7DC3D]/45 text-[#0B2E22] px-2 py-0.5 rounded-md text-[10px] font-bold tabular-nums">
                          {formatShortDateBadge(ev.date)} · {ev.startTime} WIB
                        </span>
                        <h3 className="font-display font-bold text-sm text-[#0B2E22] truncate mt-1">
                          {ev.title}
                        </h3>
                        <p className="text-[11px] text-slate-500 flex items-center gap-1 truncate mt-0.5">
                          <MapPin className="w-3 h-3 shrink-0 text-[#085E45]" />
                          <span className="truncate">{ev.location}</span>
                        </p>
                        <div className="flex items-center justify-between gap-2 mt-2">
                          <span className="text-[11px] font-semibold text-[#085E45] inline-flex items-center gap-1 tabular-nums">
                            <Users className="w-3 h-3" />
                            {getTotalParticipants(ev)} Peserta
                          </span>
                          <button
                            type="button"
                            onClick={() => navigate(`/upload-event?edit=${ev.id}`)}
                            className="px-2.5 py-1 rounded-lg bg-[#085E45] hover:bg-[#064935] text-white text-[11px] font-bold cursor-pointer shrink-0"
                          >
                            Kelola
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Upcoming Events */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display font-bold text-base sm:text-lg text-[#0B2E22] truncate">
                {selectedCalendarDate
                  ? `Event di ${formatDayMonth(selectedCalendarDate)}`
                  : 'Upcoming Event'}
              </h2>
              <button
                type="button"
                onClick={() => navigate('/search')}
                className="text-xs font-bold text-[#085E45] hover:underline shrink-0 cursor-pointer"
              >
                Lihat Semua →
              </button>
            </div>

            {filteredEvents.length === 0 ? (
              <div className="bg-white rounded-2xl p-6 text-center border border-slate-200 space-y-2">
                <p className="font-display font-bold text-sm text-[#0B2E22]">
                  Belum ada event pada filter ini
                </p>
                <p className="text-xs text-slate-500">
                  Pilih kategori lain atau buka halaman pencarian untuk melihat seluruh event.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('Semua');
                    setSelectedCalendarDate(null);
                  }}
                  className="mt-1 px-4 py-2 rounded-xl bg-[#085E45] text-white text-xs font-semibold cursor-pointer"
                >
                  Tampilkan Semua
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredEvents.map((ev) => {
                  const isOwnEvent =
                    isOrganizer && currentUser?.id === ev.organizerId;
                  return (
                    <motion.article
                      whileTap={{ scale: 0.988 }}
                      key={ev.id}
                      onClick={() => navigate(`/event/${ev.id}`)}
                      className="bg-white rounded-2xl p-3 sm:p-4 shadow-xs border border-slate-200/80 hover:border-[#085E45] transition-colors flex gap-3 sm:gap-4 cursor-pointer group min-w-0"
                    >
                      <img
                        src={ev.posterUrl}
                        alt={ev.title}
                        referrerPolicy="no-referrer"
                        className="w-22 h-28 sm:w-32 sm:h-32 rounded-xl object-cover object-top shrink-0"
                      />
                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-[10px] sm:text-[11px] font-semibold text-[#085E45] tabular-nums">
                            <span className="bg-[#F7DC3D]/45 text-[#0B2E22] px-2 py-0.5 rounded-md font-bold">
                              {formatShortDateBadge(ev.date)} · {ev.startTime}
                            </span>
                            <span>{ev.category}</span>
                            {ev.faculty && (
                              <>
                                <span>·</span>
                                <span className="text-slate-500">{ev.faculty}</span>
                              </>
                            )}
                          </div>
                          <h3 className="font-display font-bold text-sm sm:text-base text-[#0B2E22] group-hover:text-[#085E45] transition-colors mt-1 line-clamp-2">
                            {ev.title}
                          </h3>
                          <p className="text-[11px] sm:text-xs text-slate-600 flex items-center gap-1 mt-1 min-w-0">
                            <MapPin className="w-3.5 h-3.5 text-[#085E45] shrink-0" />
                            <span className="truncate">{ev.location}</span>
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-slate-100">
                          <span className="text-xs font-bold text-[#0B2E22] tabular-nums truncate">
                            {getMinPrice(ev)}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {isOwnEvent && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate(`/upload-event?edit=${ev.id}`);
                                }}
                                className="px-2.5 py-1.5 rounded-xl border border-[#085E45] text-[#085E45] text-[11px] font-bold hover:bg-[#085E45]/5 cursor-pointer"
                              >
                                Kelola
                              </button>
                            )}
                            <span className="px-3 py-1.5 rounded-xl bg-[#085E45] text-white text-[11px] font-semibold">
                              Detail
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
