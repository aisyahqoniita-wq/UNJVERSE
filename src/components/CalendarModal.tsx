import React, { useMemo, useState } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, Clock, MapPin, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { useUnjverse } from '../context/UnjverseContext';
import { CampusEvent } from '../types/unjverse';
import { formatDayMonth, formatMonthYear } from '../utils/formatters';

interface CalendarModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: string | null;
  onSelectDate: (dateStr: string | null) => void;
}

export const CalendarModal: React.FC<CalendarModalProps> = ({
  isOpen,
  onClose,
  selectedDate,
  onSelectDate,
}) => {
  const { events, isVisitor, isEventSaved, toggleSaveEvent } = useUnjverse();
  const navigate = useNavigate();

  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(11);

  const publishedEvents = useMemo(
    () => events.filter((e) => e.status === 'Published'),
    [events]
  );

  const eventDatesSet = useMemo(() => {
    const set = new Set<string>();
    publishedEvents.forEach((ev) => set.add(ev.date));
    return set;
  }, [publishedEvents]);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const startOffset = (firstDayOfMonth + 6) % 7;
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

  const cells: (number | null)[] = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const toDateStr = (day: number) => {
    const mm = String(viewMonth + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${viewYear}-${mm}-${dd}`;
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const activeDateEvents: CampusEvent[] = selectedDate
    ? publishedEvents.filter((e) => e.date === selectedDate)
    : [];

  const handleQuickBookmark = (e: React.MouseEvent, eventId: string) => {
    e.stopPropagation();
    if (!isVisitor) return;
    toggleSaveEvent(eventId);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-[#0B2E22]/60 backdrop-blur-xs flex items-end sm:items-center justify-center sm:p-4 overflow-y-auto"
          role="dialog"
          aria-label="Kalender Event UNJVERSE"
        >
          <motion.div
            initial={{ y: 30, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-lg bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden border border-[#085E45]/15"
          >
            <div className="bg-[#085E45] text-white px-5 py-3.5 flex items-center justify-between">
              <span className="font-display font-bold text-sm">
                Kalender Event UNJVERSE
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup Kalender"
                className="w-8 h-8 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-center justify-between mb-4">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  aria-label="Bulan Sebelumnya"
                  className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-[#0B2E22] cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <h3 className="font-display font-bold text-base text-[#0B2E22]">
                  {formatMonthYear(viewYear, viewMonth)}
                </h3>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  aria-label="Bulan Berikutnya"
                  className="w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-[#0B2E22] cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-7 text-center text-xs font-semibold text-slate-400 mb-2">
                {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((day) => (
                  <div key={day} className="py-1">
                    {day}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-y-1.5 text-center">
                {cells.map((day, idx) => {
                  if (!day) return <div key={`empty-${idx}`} />;
                  const dateStr = toDateStr(day);
                  const hasEvent = eventDatesSet.has(dateStr);
                  const isSelected = selectedDate === dateStr;
                  return (
                    <button
                      key={dateStr}
                      type="button"
                      onClick={() => onSelectDate(isSelected ? null : dateStr)}
                      className="flex flex-col items-center justify-center py-1 group cursor-pointer"
                    >
                      <span
                        className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold tabular-nums transition-colors ${
                          isSelected
                            ? 'bg-[#085E45] text-white shadow-xs'
                            : hasEvent
                            ? 'bg-[#F7DC3D]/35 text-[#0B2E22] group-hover:bg-[#F7DC3D]'
                            : 'text-slate-700 group-hover:bg-slate-100'
                        }`}
                      >
                        {day}
                      </span>
                      <span
                        className={`w-1.5 h-1.5 rounded-full mt-0.5 ${
                          hasEvent
                            ? isSelected
                              ? 'bg-[#F7DC3D]'
                              : 'bg-[#085E45]'
                            : 'bg-transparent'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-display font-bold text-sm text-[#0B2E22]">
                    {selectedDate
                      ? `Event di ${formatDayMonth(selectedDate)}`
                      : 'Pilih tanggal untuk melihat event'}
                  </h4>
                  {selectedDate && (
                    <button
                      type="button"
                      onClick={() => onSelectDate(null)}
                      className="text-xs font-semibold text-[#085E45] hover:underline cursor-pointer"
                    >
                      Tampilkan Semua
                    </button>
                  )}
                </div>

                {selectedDate && activeDateEvents.length === 0 ? (
                  <p className="text-xs text-slate-500 py-3 text-center bg-[#F7F8F4] rounded-xl">
                    Belum ada event terjadwal pada tanggal ini.
                  </p>
                ) : (
                  <div className="space-y-2.5 max-h-56 overflow-y-auto pr-1">
                    {activeDateEvents.map((ev) => {
                      const saved = isEventSaved(ev.id);
                      return (
                        <div
                          key={ev.id}
                          onClick={() => {
                            onClose();
                            navigate(`/event/${ev.id}`);
                          }}
                          className="flex items-center gap-3 p-2.5 rounded-2xl border border-slate-200 hover:border-[#085E45] bg-white hover:bg-[#F7F8F4] transition-colors cursor-pointer"
                        >
                          <img
                            src={ev.posterUrl}
                            alt={ev.title}
                            referrerPolicy="no-referrer"
                            className="w-14 h-14 rounded-xl object-cover shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-display font-bold text-sm text-[#0B2E22] truncate">
                              {ev.title}
                            </p>
                            <div className="flex items-center gap-2 text-[11px] text-slate-600 mt-1">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3 h-3 text-[#085E45]" />
                                {ev.startTime} WIB
                              </span>
                              <span>·</span>
                              <span className="inline-flex items-center gap-1 truncate">
                                <MapPin className="w-3 h-3 text-[#085E45]" />
                                {ev.location}
                              </span>
                            </div>
                            <p className="text-[11px] font-semibold text-[#085E45] mt-0.5">
                              {ev.category}
                            </p>
                          </div>
                          {isVisitor && (
                            <button
                              type="button"
                              onClick={(e) => handleQuickBookmark(e, ev.id)}
                              aria-label="Simpan Event"
                              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 cursor-pointer ${
                                saved
                                  ? 'bg-[#F7DC3D] text-[#0B2E22]'
                                  : 'bg-slate-100 text-slate-500 hover:text-[#085E45]'
                              }`}
                            >
                              <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
