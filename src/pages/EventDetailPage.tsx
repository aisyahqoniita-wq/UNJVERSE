import React, { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  Calendar,
  CheckCircle2,
  Clock,
  Home,
  MapPin,
  Ticket,
  UserCheck,
} from 'lucide-react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { useUnjverse } from '../context/UnjverseContext';
import { formatFullIndonesianDate, formatRupiah } from '../utils/formatters';

export const EventDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    events,
    currentUser,
    isEventSaved,
    toggleSaveEvent,
    setPendingAction,
  } = useUnjverse();

  const event = events.find((e) => e.id === id);
  const [justSaved, setJustSaved] = useState(searchParams.get('saved') === '1');

  if (!event) {
    return (
      <AppShell>
        <div className="bg-white rounded-3xl p-8 text-center space-y-4 border border-slate-200">
          <h1 className="font-display font-bold text-xl text-[#0B2E22]">
            Event tidak ditemukan
          </h1>
          <Link
            to="/beranda"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#085E45] text-white text-sm font-bold"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </AppShell>
    );
  }

  const saved = isEventSaved(event.id);

  // Flowchart Jalur A: Simpan Event -> Sudah log in? -> If Tidak: Login Tamu -> Save Event
  const handleSaveAction = () => {
    if (!currentUser) {
      setPendingAction({ type: 'save', eventId: event.id });
      navigate('/login/tamu');
      return;
    }
    const nowSaved = toggleSaveEvent(event.id);
    setJustSaved(nowSaved);
  };

  // Flowchart Jalur A: Beli Tiket -> Sudah log in? -> If Tidak: Login Tamu -> Pilih Tiket & Pembayaran
  const handleBuyAction = () => {
    if (!currentUser) {
      setPendingAction({ type: 'buy', eventId: event.id });
      navigate('/login/tamu');
      return;
    }
    navigate(`/checkout/${event.id}`);
  };

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-6 pb-8">
        {/* Top Breadcrumb Navigation */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('/beranda')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#085E45] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </button>

          <Link
            to="/home"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#085E45]"
          >
            <Home className="w-3.5 h-3.5" />
            Tidak, Kembali ke Home
          </Link>
        </div>

        {justSaved && saved && (
          <div className="bg-[#085E45] text-white rounded-2xl px-4 py-3 flex items-center justify-between gap-3 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-[#F7DC3D] shrink-0" />
              <span>
                Event berhasil disimpan ke akun Anda! Anda dapat melihatnya di menu
                Profil → Event Tersimpan.
              </span>
            </div>
            <Link
              to="/home"
              className="text-xs font-bold text-[#F7DC3D] hover:underline shrink-0"
            >
              Kembali ke Home
            </Link>
          </div>
        )}

        {/* Main Event Card matching PDF Page 5 */}
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#085E45]/10">
          {/* Large Poster */}
          <div className="relative">
            <img
              src={event.posterUrl}
              alt={event.title}
              referrerPolicy="no-referrer"
              className="w-full h-64 sm:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B2E22]/75 via-transparent to-transparent" />
            <button
              type="button"
              onClick={handleSaveAction}
              aria-label="Simpan Event"
              className={`absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-colors cursor-pointer ${
                saved
                  ? 'bg-[#F7DC3D] text-[#0B2E22]'
                  : 'bg-white/90 text-[#0B2E22] hover:bg-white'
              }`}
            >
              <Bookmark className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
            </button>
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <span className="inline-block px-3 py-1 rounded-full bg-[#F7DC3D] text-[#0B2E22] text-xs font-bold mb-2">
                {event.category}
              </span>
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
                {event.title}
              </h1>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Key Details Grid matching PDF Page 5 */}
            <div className="grid sm:grid-cols-2 gap-4 bg-[#F7F8F4] p-4 rounded-2xl border border-[#085E45]/10">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-[#085E45] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold text-slate-500">Tanggal</p>
                  <p className="text-sm font-bold text-[#0B2E22]">
                    {formatFullIndonesianDate(event.date)}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#085E45] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold text-slate-500">Waktu</p>
                  <p className="text-sm font-bold text-[#0B2E22] tabular-nums">
                    {event.startTime} - {event.endTime} WIB
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#085E45] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold text-slate-500">Lokasi</p>
                  <p className="text-sm font-bold text-[#0B2E22]">{event.location}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <UserCheck className="w-5 h-5 text-[#085E45] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-semibold text-slate-500">
                    Penyelenggara ({event.organizerType})
                  </p>
                  <p className="text-sm font-bold text-[#0B2E22]">
                    {event.organizerName}
                  </p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                Tentang Acara
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed whitespace-pre-line">
                {event.description}
              </p>
            </div>

            {/* Requirements & Contact */}
            <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
              <div>
                <h3 className="font-display font-bold text-sm text-[#0B2E22]">
                  Persyaratan Peserta
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                  {event.requirements}
                </p>
              </div>
              <div>
                <h3 className="font-display font-bold text-sm text-[#0B2E22]">
                  Kontak Penyelenggara
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {event.organizerContact}
                </p>
              </div>
            </div>

            {/* Ticket Options Preview */}
            {event.hasTicket && event.ticketTiers.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <h3 className="font-display font-bold text-base text-[#0B2E22]">
                  Pilihan Tiket Tersedia
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {event.ticketTiers.map((tier) => {
                    const remaining = Math.max(0, tier.quota - tier.sold);
                    return (
                      <div
                        key={tier.id}
                        className="p-4 rounded-2xl border border-slate-200 bg-[#F7F8F4] flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-display font-bold text-sm text-[#0B2E22]">
                              {tier.name}
                            </p>
                            <span className="font-display font-extrabold text-sm text-[#085E45] tabular-nums">
                              {formatRupiah(tier.price)}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1">
                            {tier.description}
                          </p>
                        </div>
                        <p className="text-[11px] font-semibold text-slate-500 mt-2 tabular-nums">
                          Sisa kuota: {remaining} dari {tier.quota}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Flowchart Decision Bar: Save Event / Beli Tiket / Tidak (Kembali ke Home) */}
            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleSaveAction}
                className={`px-5 py-3.5 rounded-xl font-display font-bold text-sm flex items-center justify-center gap-2 border transition-colors cursor-pointer ${
                  saved
                    ? 'bg-[#F7DC3D] border-[#F7DC3D] text-[#0B2E22]'
                    : 'bg-white border-[#085E45] text-[#085E45] hover:bg-[#085E45]/5'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
                {saved ? 'Event Tersimpan' : 'Simpan Event'}
              </button>

              {event.hasTicket && (
                <button
                  type="button"
                  onClick={handleBuyAction}
                  className="flex-1 px-6 py-3.5 rounded-xl bg-[#085E45] hover:bg-[#064935] text-white font-display font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <Ticket className="w-4 h-4 text-[#F7DC3D]" />
                  Beli Tiket
                </button>
              )}

              <Link
                to="/home"
                className="px-5 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0B2E22] font-semibold text-sm text-center transition-colors"
              >
                Kembali ke Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
};
