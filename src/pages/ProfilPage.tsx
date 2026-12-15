import React, { useEffect, useState } from 'react';
import {
  Bell,
  Bookmark,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Edit3,
  FileText,
  HelpCircle,
  History,
  Home,
  Info,
  LogOut,
  RotateCcw,
  Settings,
  Ticket as TicketIcon,
  User as UserIcon,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { NotificationDrawer } from '../components/NotificationDrawer';
import { useUnjverse } from '../context/UnjverseContext';
import { formatFullIndonesianDate, formatRupiah } from '../utils/formatters';

type ProfileTab =
  | 'overview'
  | 'data-diri'
  | 'riwayat'
  | 'tickets'
  | 'saved'
  | 'events'
  | 'press'
  | 'settings'
  | 'help'
  | 'about';

export const ProfilPage: React.FC = () => {
  const {
    currentUser,
    events,
    savedEvents,
    tickets,
    transactions,
    pressReleases,
    logout,
    updateCurrentUser,
    saveEventExplicit,
    setPendingAction,
    resetDemoData,
  } = useUnjverse();

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as ProfileTab) || 'overview';

  const [activeTab, setActiveTab] = useState<ProfileTab>(initialTab);
  const [notifOpen, setNotifOpen] = useState(false);

  const [quickActionMode, setQuickActionMode] = useState<'none' | 'save' | 'buy'>('none');

  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');
  const [editEmail, setEditEmail] = useState(currentUser?.email || '');

  useEffect(() => {
    if (!currentUser) {
      setPendingAction({ type: 'profile', returnTo: '/profil' });
      navigate('/login/tamu');
    } else {
      setEditName(currentUser.name);
      setEditPhone(currentUser.phone);
      setEditEmail(currentUser.email);
    }
  }, [currentUser, navigate, setPendingAction]);

  useEffect(() => {
    const paramTab = searchParams.get('tab') as ProfileTab | null;
    if (paramTab) setActiveTab(paramTab);
  }, [searchParams]);

  if (!currentUser) return null;

  const isOrganizer = currentUser.role === 'penyelenggara';

  const mySaved = savedEvents
    .filter((s) => s.userId === currentUser.id)
    .map((s) => events.find((e) => e.id === s.eventId))
    .filter(Boolean);

  const myTickets = tickets.filter((t) => t.userId === currentUser.id);
  const myTransactions = transactions.filter((t) => t.userId === currentUser.id);
  const myOrgEvents = events.filter((e) => e.organizerId === currentUser.id);
  const myOrgPress = pressReleases.filter((p) => p.authorId === currentUser.id);
  const totalOrgParticipants = myOrgEvents.reduce(
    (sum, ev) => sum + ev.ticketTiers.reduce((a, t) => a + t.sold, 0),
    0
  );

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateCurrentUser({
      name: editName.trim() || currentUser.name,
      phone: editPhone.trim() || currentUser.phone,
      email: editEmail.trim() || currentUser.email,
    });
    setActiveTab('overview');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppShell>
      <div className="max-w-4xl mx-auto space-y-5 pb-10">
        {/* Top Profile Header Card matching PDF Page 7 (curved gradient header + overlapping avatar) */}
        <section className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#085E45]/10">
          <div className="relative bg-gradient-to-br from-[#0B2E22] via-[#085E45] to-[#1A6B42] px-6 pt-5 pb-14 text-white">
            <div className="flex items-center justify-between">
              <Link
                to="/"
                className="px-3.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <Home className="w-3.5 h-3.5 text-[#F7DC3D]" />
                Kembali ke Home
              </Link>
              <button
                type="button"
                onClick={() => setActiveTab('settings')}
                aria-label="Pengaturan Akun"
                className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <Settings className="w-4 h-4 text-[#F7DC3D]" />
              </button>
            </div>
            <svg
              viewBox="0 0 600 50"
              className="absolute bottom-0 left-0 w-full h-7"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path fill="#FFFFFF" d="M0,15 Q300,55 600,15 L600,50 L0,50 Z" />
            </svg>
          </div>

          <div className="px-6 pb-6 -mt-12 relative z-10 text-center flex flex-col items-center">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-[#e8f2ee] text-[#085E45] flex items-center justify-center border-4 border-white shadow-md">
                <UserIcon className="w-11 h-11" />
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('data-diri')}
                aria-label="Edit Data Diri"
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#F7DC3D] text-[#0B2E22] border-2 border-white flex items-center justify-center shadow-xs hover:brightness-95 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            </div>

            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0B2E22] mt-3">
              {currentUser.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#085E45] font-semibold mt-0.5">
              {isOrganizer
                ? `Penyelenggara ${currentUser.category}`
                : currentUser.category}
              {currentUser.nim ? ` · NIM ${currentUser.nim}` : ''}
            </p>

            {/* Mode pill matching PDF Page 7 Pembuat Event */}
            {isOrganizer ? (
              <div className="grid grid-cols-2 gap-2 w-full max-w-xs mt-4">
                <button
                  type="button"
                  onClick={() => navigate('/beranda')}
                  className="py-2 px-3 rounded-full bg-[#F7F8F4] border border-slate-200 text-xs font-bold text-[#0B2E22] hover:border-[#085E45] cursor-pointer"
                >
                  Pencari Event
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('events')}
                  className="py-2 px-3 rounded-full bg-gradient-to-r from-[#085E45] to-[#0B3C2B] text-white text-xs font-bold cursor-pointer"
                >
                  Penyelenggara Event
                </button>
              </div>
            ) : null}

            {/* 3 Stats Box matching PDF Page 7 */}
            {isOrganizer ? (
              <div className="w-full max-w-lg mt-5 bg-[#F7F8F4] rounded-2xl p-4 border border-slate-200/80">
                <p className="text-[11px] font-bold text-[#085E45] mb-2">
                  Aktivitas Saya
                </p>
                <div className="grid grid-cols-3 gap-2 divide-x divide-slate-200">
                  <div>
                    <p className="font-display font-extrabold text-xl text-[#0B2E22] tabular-nums">
                      {myOrgEvents.length}
                    </p>
                    <p className="text-[11px] text-slate-600">Event Dibuat</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-xl text-[#0B2E22] tabular-nums">
                      {myOrgPress.length}
                    </p>
                    <p className="text-[11px] text-slate-600">Press Release</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-xl text-[#0B2E22] tabular-nums">
                      {totalOrgParticipants}
                    </p>
                    <p className="text-[11px] text-slate-600">Peserta / Tiket</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full max-w-lg mt-5 bg-[#F7F8F4] rounded-2xl p-4 border border-slate-200/80">
                <div className="grid grid-cols-3 gap-2 divide-x divide-slate-200">
                  <div>
                    <p className="font-display font-extrabold text-xl text-[#085E45] tabular-nums">
                      {myTransactions.filter((t) => t.status === 'Berhasil').length}
                    </p>
                    <p className="text-[11px] text-slate-600">Event Diikuti</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-xl text-[#085E45] tabular-nums">
                      {mySaved.length}
                    </p>
                    <p className="text-[11px] text-slate-600">Event Tersimpan</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-xl text-[#085E45] tabular-nums">
                      {myTickets.length}
                    </p>
                    <p className="text-[11px] text-slate-600">Tiket Terbit</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Flowchart Jalur C Decision Bar inside Halaman Pengguna ("Fitur apa yang dipilih?") */}
        <section className="bg-white rounded-2xl p-4 sm:p-5 border border-[#085E45]/10 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display font-bold text-sm text-[#0B2E22]">
                Aksi Cepat Halaman Pengguna
              </h2>
              <p className="text-xs text-slate-500">
                Pilih fitur yang ingin Anda jalankan sekarang:
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  setQuickActionMode((m) => (m === 'save' ? 'none' : 'save'))
                }
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                  quickActionMode === 'save'
                    ? 'bg-[#F7DC3D] text-[#0B2E22]'
                    : 'bg-[#F7F8F4] text-[#085E45] hover:bg-[#eef5f0]'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                Save Event
              </button>
              <button
                type="button"
                onClick={() =>
                  setQuickActionMode((m) => (m === 'buy' ? 'none' : 'buy'))
                }
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                  quickActionMode === 'buy'
                    ? 'bg-[#085E45] text-white'
                    : 'bg-[#F7F8F4] text-[#085E45] hover:bg-[#eef5f0]'
                }`}
              >
                <TicketIcon className="w-3.5 h-3.5" />
                Beli Tiket
              </button>
              <Link
                to="/"
                className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
              >
                Tidak (Kembali ke Home)
              </Link>
            </div>
          </div>

          {quickActionMode !== 'none' && (
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <p className="text-xs font-bold text-[#085E45]">
                {quickActionMode === 'save'
                  ? 'Pilih event yang ingin langsung disimpan:'
                  : 'Pilih event untuk langsung menuju pembelian tiket:'}
              </p>
              <div className="grid sm:grid-cols-2 gap-2">
                {events
                  .filter((e) => e.status === 'Published')
                  .map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => {
                        if (quickActionMode === 'save') {
                          saveEventExplicit(ev.id);
                          setQuickActionMode('none');
                          setActiveTab('saved');
                        } else {
                          navigate(`/checkout/${ev.id}`);
                        }
                      }}
                      className="text-left p-2.5 rounded-xl border border-slate-200 hover:border-[#085E45] flex items-center justify-between gap-2 text-xs cursor-pointer"
                    >
                      <span className="font-bold text-[#0B2E22] truncate">
                        {ev.title}
                      </span>
                      <span className="text-[#085E45] font-bold shrink-0">
                        {quickActionMode === 'save' ? 'Simpan →' : 'Beli →'}
                      </span>
                    </button>
                  ))}
              </div>
            </div>
          )}
        </section>

        {/* Menu & Active Tab Area */}
        <div className="grid md:grid-cols-12 gap-5 items-start">
          <aside className="md:col-span-5 bg-white rounded-3xl shadow-xs border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
            <button
              type="button"
              onClick={() => setActiveTab('data-diri')}
              className={`w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'data-diri'
                  ? 'bg-[#eef5f0] text-[#085E45]'
                  : 'text-[#0B2E22] hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-3">
                <UserIcon className="w-4 h-4 text-[#085E45]" />
                Data Diri
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            {isOrganizer ? (
              <>
                <button
                  type="button"
                  onClick={() => setActiveTab('events')}
                  className={`w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold transition-colors cursor-pointer ${
                    activeTab === 'events'
                      ? 'bg-[#eef5f0] text-[#085E45]'
                      : 'text-[#0B2E22] hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-[#085E45]" />
                    Event Saya
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('press')}
                  className={`w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold transition-colors cursor-pointer ${
                    activeTab === 'press'
                      ? 'bg-[#eef5f0] text-[#085E45]'
                      : 'text-[#0B2E22] hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <FileText className="w-4 h-4 text-[#085E45]" />
                    Press Release Saya
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setActiveTab('riwayat')}
                className={`w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'riwayat'
                    ? 'bg-[#eef5f0] text-[#085E45]'
                    : 'text-[#0B2E22] hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-3">
                  <History className="w-4 h-4 text-[#085E45]" />
                  Riwayat Event &amp; Transaksi
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setActiveTab('tickets')}
              className={`w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'tickets'
                  ? 'bg-[#eef5f0] text-[#085E45]'
                  : 'text-[#0B2E22] hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-3">
                <TicketIcon className="w-4 h-4 text-[#085E45]" />
                Tiket Saya
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('saved')}
              className={`w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'saved'
                  ? 'bg-[#eef5f0] text-[#085E45]'
                  : 'text-[#0B2E22] hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-3">
                <Bookmark className="w-4 h-4 text-[#085E45]" />
                Event Tersimpan
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            {isOrganizer && (
              <button
                type="button"
                onClick={() => setNotifOpen(true)}
                className="w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold text-[#0B2E22] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <Bell className="w-4 h-4 text-[#085E45]" />
                  Notifikasi
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'settings'
                  ? 'bg-[#eef5f0] text-[#085E45]'
                  : 'text-[#0B2E22] hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-3">
                <Settings className="w-4 h-4 text-[#085E45]" />
                Pengaturan Akun
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('help')}
              className={`w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold transition-colors cursor-pointer ${
                activeTab === 'help'
                  ? 'bg-[#eef5f0] text-[#085E45]'
                  : 'text-[#0B2E22] hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-3">
                <HelpCircle className="w-4 h-4 text-[#085E45]" />
                Bantuan
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>

            {!isOrganizer && (
              <button
                type="button"
                onClick={() => setActiveTab('about')}
                className={`w-full px-5 py-3.5 flex items-center justify-between text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === 'about'
                    ? 'bg-[#eef5f0] text-[#085E45]'
                    : 'text-[#0B2E22] hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Info className="w-4 h-4 text-[#085E45]" />
                  Tentang UNJVERSE
                </span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            )}

            <button
              type="button"
              onClick={handleLogout}
              className="w-full px-5 py-3.5 flex items-center justify-center gap-2 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Keluar
            </button>
          </aside>

          {/* Right Panel: Selected Section Content */}
          <div className="md:col-span-7 bg-white rounded-3xl p-5 sm:p-6 shadow-xs border border-slate-200/80 min-h-[320px]">
            {(activeTab === 'overview' || activeTab === 'tickets') && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                    Tiket Saya ({myTickets.length})
                  </h2>
                  <Link
                    to="/beranda"
                    className="text-xs font-bold text-[#085E45] hover:underline"
                  >
                    Cari Event →
                  </Link>
                </div>

                {myTickets.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    Anda belum memiliki tiket event. Jelajahi Beranda untuk membeli
                    tiket!
                  </p>
                ) : (
                  <div className="space-y-4">
                    {myTickets.map((t) => (
                      <div
                        key={t.id}
                        className="p-4 rounded-2xl bg-[#F7F8F4] border border-[#085E45]/15 flex flex-col sm:flex-row items-center gap-4"
                      >
                        <div className="bg-white p-2.5 rounded-xl border border-slate-100 shrink-0">
                          <QRCodeSVG
                            value={t.qrCodeValue}
                            size={92}
                            fgColor="#0B2E22"
                            bgColor="#FFFFFF"
                          />
                        </div>
                        <div className="flex-1 min-w-0 text-center sm:text-left">
                          <span className="inline-block text-[11px] font-bold px-2 py-0.5 rounded-md bg-[#085E45] text-[#F7DC3D]">
                            {t.status} · {t.id}
                          </span>
                          <h3 className="font-display font-bold text-base text-[#0B2E22] mt-1.5">
                            {t.eventTitle}
                          </h3>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {formatFullIndonesianDate(t.eventDate)} · {t.eventTime}
                          </p>
                          <p className="text-xs text-slate-600">{t.eventLocation}</p>
                          <p className="text-xs font-bold text-[#085E45] mt-1.5 tabular-nums">
                            {t.tierName} × {t.quantity} · {formatRupiah(t.totalPrice)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'saved' && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                  Event Tersimpan ({mySaved.length})
                </h2>
                {mySaved.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    Belum ada event yang disimpan.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {mySaved.map(
                      (ev) =>
                        ev && (
                          <div
                            key={ev.id}
                            onClick={() => navigate(`/event/${ev.id}`)}
                            className="p-3 rounded-2xl border border-slate-200 hover:border-[#085E45] flex items-center gap-3 cursor-pointer"
                          >
                            <img
                              src={ev.posterUrl}
                              alt={ev.title}
                              className="w-16 h-16 rounded-xl object-cover shrink-0"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="font-display font-bold text-sm text-[#0B2E22] truncate">
                                {ev.title}
                              </p>
                              <p className="text-xs text-slate-500 mt-0.5">
                                {formatFullIndonesianDate(ev.date)} · {ev.location}
                              </p>
                            </div>
                          </div>
                        )
                    )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'riwayat' && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                  Riwayat Event &amp; Transaksi
                </h2>
                {myTransactions.length === 0 ? (
                  <p className="text-sm text-slate-500 py-8 text-center">
                    Belum ada riwayat transaksi.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {myTransactions.map((trx) => (
                      <div
                        key={trx.id}
                        className="p-3.5 rounded-2xl bg-[#F7F8F4] border border-slate-200/80 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="font-display font-bold text-xs text-[#0B2E22] truncate">
                            {trx.description}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            {trx.id} · {trx.paymentMethod}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-bold text-xs text-[#085E45] tabular-nums">
                            {formatRupiah(trx.amount)}
                          </p>
                          <span
                            className={`text-[11px] font-bold ${
                              trx.status === 'Berhasil'
                                ? 'text-[#085E45]'
                                : 'text-red-600'
                            }`}
                          >
                            {trx.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'data-diri' && (
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                  Data Diri Akun
                </h2>
                <div>
                  <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                    Nomor Handphone
                  </label>
                  <input
                    type="tel"
                    value={editPhone}
                    onChange={(e) => setEditPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-[#085E45] hover:bg-[#064935] text-white text-sm font-bold cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </form>
            )}

            {activeTab === 'events' && isOrganizer && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                    Event Saya ({myOrgEvents.length})
                  </h2>
                  <Link
                    to="/upload-event"
                    className="px-3.5 py-2 rounded-xl bg-[#085E45] text-white text-xs font-bold"
                  >
                    + Buat Event
                  </Link>
                </div>
                {myOrgEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={ev.posterUrl}
                        alt={ev.title}
                        className="w-14 h-14 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="font-display font-bold text-sm text-[#0B2E22] truncate">
                          {ev.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          {formatFullIndonesianDate(ev.date)} · {ev.status}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(`/upload-event?edit=${ev.id}`)}
                      className="px-3 py-1.5 rounded-lg bg-[#085E45] text-white text-xs font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Kelola
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'press' && isOrganizer && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                    Press Release Saya ({myOrgPress.length})
                  </h2>
                  <Link
                    to="/press-release"
                    className="px-3.5 py-2 rounded-xl bg-[#085E45] text-white text-xs font-bold"
                  >
                    + Tulis Press Release
                  </Link>
                </div>
                {myOrgPress.length === 0 ? (
                  <p className="text-sm text-slate-500 py-6 text-center">
                    Anda belum membuat press release.
                  </p>
                ) : (
                  myOrgPress.map((pr) => (
                    <div
                      key={pr.id}
                      className="p-3.5 rounded-2xl border border-slate-200 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <span className="text-[11px] font-bold text-[#085E45]">
                          {pr.status} · {pr.category}
                        </span>
                        <p className="font-display font-bold text-sm text-[#0B2E22] truncate">
                          {pr.title}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigate(`/press-release?edit=${pr.id}`)}
                        className="px-3 py-1.5 rounded-lg bg-[#085E45] text-white text-xs font-bold shrink-0 cursor-pointer"
                      >
                        Edit
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-4">
                <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                  Pengaturan Akun
                </h2>
                <div className="p-4 rounded-2xl bg-[#F7F8F4] border border-slate-200 space-y-2 text-xs text-slate-600">
                  <p className="font-bold text-sm text-[#0B2E22] flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#085E45]" />
                    Status Akun Terverifikasi ({currentUser.category})
                  </p>
                  <p>
                    Data akun, tiket, event tersimpan, dan publikasi disimpan secara
                    persisten di perangkat Anda (mode demo localStorage).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetDemoData}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 text-xs font-bold cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset Semua Data Demo ke Kondisi Awal
                </button>
              </div>
            )}

            {activeTab === 'help' && (
              <div className="space-y-3 text-sm text-slate-600">
                <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                  Bantuan UNJVERSE
                </h2>
                <p>
                  Jika mengalami kendala terkait pemesanan tiket, verifikasi akun
                  mahasiswa UNJ, atau publikasi event, hubungi tim kami melalui:
                </p>
                <p className="font-semibold text-[#085E45]">
                  Email: sevorteam@gmail.com · Instagram: @unjverse
                </p>
              </div>
            )}

            {activeTab === 'about' && (
              <div className="space-y-3 text-sm text-slate-600">
                <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                  Tentang UNJVERSE
                </h2>
                <p>
                  UNJVERSE — &ldquo;Every Events, One Universe.&rdquo; adalah platform
                  manajemen event kampus Universitas Negeri Jakarta untuk
                  menghubungkan mahasiswa, masyarakat umum, dan penyelenggara kegiatan
                  kampus.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <NotificationDrawer isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </AppShell>
  );
};
