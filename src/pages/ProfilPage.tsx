import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Bell,
  Bookmark,
  Calendar,
  Camera,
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
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { NotificationDrawer } from '../components/NotificationDrawer';
import { useUnjverse } from '../context/UnjverseContext';
import { PenyelenggaraCategory, TamuCategory } from '../types/unjverse';
import {
  formatFullIndonesianDate,
  formatRupiah,
  isValidEmail,
} from '../utils/formatters';
import { subViewVariants } from '../utils/motion';

type ProfileTab =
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
    isVisitor,
    isOrganizer,
    events,
    savedEvents,
    tickets,
    transactions,
    pressReleases,
    logout,
    updateCurrentUser,
    resetDemoData,
  } = useUnjverse();

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const defaultTab: ProfileTab = isOrganizer ? 'events' : 'tickets';
  const [activeTab, setActiveTab] = useState<ProfileTab>(defaultTab);
  const [notifOpen, setNotifOpen] = useState(false);

  const [editName, setEditName] = useState(currentUser?.name || '');
  const [editNim, setEditNim] = useState(currentUser?.nim || '');
  const [editUsername, setEditUsername] = useState(currentUser?.username || '');
  const [editPhone, setEditPhone] = useState(currentUser?.phone || '');
  const [editEmail, setEditEmail] = useState(currentUser?.email || '');
  const [editCategory, setEditCategory] = useState<TamuCategory | PenyelenggaraCategory>(
    currentUser?.category || 'Mahasiswa UNJ'
  );
  const [editAvatarUrl, setEditAvatarUrl] = useState(currentUser?.avatarUrl || '');
  const [profileError, setProfileError] = useState<string | null>(null);

  useEffect(() => {
    if (!currentUser) {
      navigate('/pilih-peran');
    } else {
      setEditName(currentUser.name);
      setEditNim(currentUser.nim || '');
      setEditUsername(currentUser.username || '');
      setEditPhone(currentUser.phone);
      setEditEmail(currentUser.email);
      setEditCategory(currentUser.category);
      setEditAvatarUrl(currentUser.avatarUrl || '');
      setProfileError(null);
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    if (!currentUser) return;
    const paramTab = searchParams.get('tab') as ProfileTab | null;
    if (!paramTab) {
      setActiveTab(isOrganizer ? 'events' : 'tickets');
      return;
    }
    // Enforce strict RBAC on URL tab params
    if (isOrganizer && (paramTab === 'tickets' || paramTab === 'saved' || paramTab === 'riwayat')) {
      setActiveTab('events');
      return;
    }
    if (isVisitor && (paramTab === 'events' || paramTab === 'press')) {
      setActiveTab('tickets');
      return;
    }
    setActiveTab(paramTab);
  }, [searchParams, currentUser, isOrganizer, isVisitor]);

  if (!currentUser) return null;

  const mySaved = isVisitor
    ? savedEvents
        .filter((s) => s.userId === currentUser.id)
        .map((s) => events.find((e) => e.id === s.eventId))
        .filter(Boolean)
    : [];

  const myTickets = isVisitor
    ? tickets.filter((t) => t.userId === currentUser.id)
    : [];
  const myTransactions = isVisitor
    ? transactions.filter((t) => t.userId === currentUser.id)
    : [];

  const myOrgEvents = isOrganizer
    ? events.filter((e) => e.organizerId === currentUser.id)
    : [];
  const myOrgPress = isOrganizer
    ? pressReleases.filter((p) => p.authorId === currentUser.id)
    : [];
  const totalOrgParticipants = myOrgEvents.reduce(
    (sum, ev) => sum + ev.ticketTiers.reduce((a, t) => a + t.sold, 0),
    0
  );

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProfileError(null);

    const reader = new FileReader();
    reader.onload = () => {
      const rawDataUrl = reader.result;
      if (typeof rawDataUrl !== 'string') return;

      const img = new Image();
      img.onload = () => {
        const maxSide = 360;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          setEditAvatarUrl(canvas.toDataURL('image/jpeg', 0.85));
        } else {
          setEditAvatarUrl(rawDataUrl);
        }
      };
      img.onerror = () => setEditAvatarUrl(rawDataUrl);
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileError(null);

    if (!editName.trim()) {
      setProfileError('Nama lengkap tidak boleh kosong.');
      return;
    }
    if (!isValidEmail(editEmail)) {
      setProfileError('Format email tidak valid.');
      return;
    }
    if (!editPhone.trim()) {
      setProfileError('Nomor handphone tidak boleh kosong.');
      return;
    }

    updateCurrentUser({
      name: editName.trim(),
      nim: editNim.trim() || undefined,
      username: isOrganizer ? editUsername.trim() || undefined : currentUser.username,
      phone: editPhone.trim(),
      email: editEmail.trim(),
      category: editCategory,
      avatarUrl: editAvatarUrl || undefined,
    });
    setActiveTab(isOrganizer ? 'events' : 'tickets');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4 sm:space-y-5 pb-10 min-w-0 w-full">
        {/* Top Profile Header Card */}
        <section className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#085E45]/10">
          <div className="relative bg-gradient-to-br from-[#0D3B28] via-[#085E45] to-[#1A6B42] px-4 sm:px-6 pt-4 pb-12 text-white">
            <div className="flex items-center justify-between">
              <Link
                to="/"
                className="px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <Home className="w-3.5 h-3.5 text-[#F7DC3D]" />
                Beranda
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

          <div className="px-4 sm:px-6 pb-6 -mt-12 relative z-10 text-center flex flex-col items-center">
            <div className="relative">
              <div className="w-22 h-22 sm:w-24 sm:h-24 rounded-full bg-[#e8f2ee] text-[#085E45] flex items-center justify-center border-4 border-white shadow-md overflow-hidden">
                {currentUser.avatarUrl ? (
                  <img
                    src={currentUser.avatarUrl}
                    alt={currentUser.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserIcon className="w-10 h-10 sm:w-11 sm:h-11" />
                )}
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

            {/* Role-Scoped Stats Box */}
            {isOrganizer ? (
              <div className="w-full max-w-lg mt-4 bg-[#F7F8F4] rounded-2xl p-3.5 sm:p-4 border border-slate-200/80">
                <p className="text-[11px] font-bold text-[#085E45] mb-2">
                  Ringkasan Penyelenggara
                </p>
                <div className="grid grid-cols-3 gap-2 divide-x divide-slate-200">
                  <div>
                    <p className="font-display font-extrabold text-lg sm:text-xl text-[#0B2E22] tabular-nums">
                      {myOrgEvents.length}
                    </p>
                    <p className="text-[11px] text-slate-600">Event Dibuat</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-lg sm:text-xl text-[#0B2E22] tabular-nums">
                      {myOrgPress.length}
                    </p>
                    <p className="text-[11px] text-slate-600">Press Release</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-lg sm:text-xl text-[#0B2E22] tabular-nums">
                      {totalOrgParticipants}
                    </p>
                    <p className="text-[11px] text-slate-600">Peserta</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="w-full max-w-lg mt-4 bg-[#F7F8F4] rounded-2xl p-3.5 sm:p-4 border border-slate-200/80">
                <div className="grid grid-cols-3 gap-2 divide-x divide-slate-200">
                  <div>
                    <p className="font-display font-extrabold text-lg sm:text-xl text-[#085E45] tabular-nums">
                      {myTransactions.filter((t) => t.status === 'Berhasil').length}
                    </p>
                    <p className="text-[11px] text-slate-600">Event Diikuti</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-lg sm:text-xl text-[#085E45] tabular-nums">
                      {mySaved.length}
                    </p>
                    <p className="text-[11px] text-slate-600">Tersimpan</p>
                  </div>
                  <div>
                    <p className="font-display font-extrabold text-lg sm:text-xl text-[#085E45] tabular-nums">
                      {myTickets.length}
                    </p>
                    <p className="text-[11px] text-slate-600">Tiket Saya</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Strict Role-Scoped Menu & Content */}
        <div className="grid md:grid-cols-12 gap-4 sm:gap-5 items-start">
          <aside className="md:col-span-5 min-w-0 bg-white rounded-3xl shadow-xs border border-slate-200/80 divide-y divide-slate-100 overflow-hidden">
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

            {isVisitor && (
              <>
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
                    Riwayat Transaksi
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </button>
              </>
            )}

            {isOrganizer && (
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
              </>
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

            <button
              type="button"
              onClick={handleLogout}
              className="w-full px-5 py-3.5 flex items-center justify-center gap-2 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Keluar
            </button>
          </aside>

          {/* Right Panel */}
          <div className="md:col-span-7 min-w-0 bg-white rounded-3xl p-4 sm:p-6 shadow-xs border border-slate-200/80 min-h-[280px]">
            <AnimatePresence mode="wait">
              {activeTab === 'tickets' && isVisitor && (
                <motion.div
                  key="tickets"
                  variants={subViewVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                      Tiket Saya ({myTickets.length})
                    </h2>
                    <Link
                      to="/search"
                      className="text-xs font-bold text-[#085E45] hover:underline"
                    >
                      Cari Event →
                    </Link>
                  </div>

                  {myTickets.length === 0 ? (
                    <p className="text-sm text-slate-500 py-8 text-center">
                      Anda belum memiliki tiket event. Jelajahi Beranda untuk membeli
                      tiket.
                    </p>
                  ) : (
                    <div className="space-y-3.5">
                      {myTickets.map((t) => (
                        <div
                          key={t.id}
                          className="p-4 rounded-2xl bg-[#F7F8F4] border border-[#085E45]/15 flex flex-col sm:flex-row items-center gap-4"
                        >
                          <div className="bg-white p-2.5 rounded-xl border border-slate-100 shrink-0">
                            <QRCodeSVG
                              value={t.qrCodeValue}
                              size={90}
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
                              {t.tierName} × {t.quantity} ·{' '}
                              {t.totalPrice === 0 ? 'Gratis' : formatRupiah(t.totalPrice)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'saved' && isVisitor && (
                <motion.div
                  key="saved"
                  variants={subViewVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-4"
                >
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
                                <p className="text-xs text-slate-500 mt-0.5 truncate">
                                  {formatFullIndonesianDate(ev.date)} · {ev.location}
                                </p>
                              </div>
                            </div>
                          )
                      )}
                    </div>
                  )}
                </motion.div>
              )}

              {activeTab === 'riwayat' && isVisitor && (
                <motion.div
                  key="riwayat"
                  variants={subViewVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-4"
                >
                  <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                    Riwayat Transaksi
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
                </motion.div>
              )}

              {activeTab === 'data-diri' && (
                <motion.form
                  key="data-diri"
                  variants={subViewVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  onSubmit={handleSaveProfile}
                  className="space-y-4"
                >
                  <div>
                    <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                      Edit Profil &amp; Data Diri
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Perbarui foto profil, NIM, kategori, dan informasi kontak akun Anda.
                    </p>
                  </div>

                  {profileError && (
                    <div
                      role="alert"
                      className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                      <span>{profileError}</span>
                    </div>
                  )}

                  {/* Foto Profil Upload */}
                  <div className="p-3.5 rounded-2xl bg-[#F7F8F4] border border-slate-200/80 flex flex-wrap items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-[#e8f2ee] text-[#085E45] flex items-center justify-center overflow-hidden border-2 border-white shadow-xs shrink-0">
                      {editAvatarUrl ? (
                        <img
                          src={editAvatarUrl}
                          alt="Preview Foto Profil"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <UserIcon className="w-7 h-7" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 space-y-2">
                      <p className="text-xs font-bold text-[#0B2E22]">Foto Profil</p>
                      <div className="flex flex-wrap items-center gap-2">
                        <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#085E45] hover:bg-[#064935] text-white text-xs font-bold cursor-pointer transition-colors">
                          <Camera className="w-3.5 h-3.5 text-[#F7DC3D]" />
                          {editAvatarUrl ? 'Ganti Foto' : 'Unggah Foto'}
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleAvatarUpload}
                            className="hidden"
                          />
                        </label>
                        {editAvatarUrl && (
                          <button
                            type="button"
                            onClick={() => setEditAvatarUrl('')}
                            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Hapus
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3.5">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                        NIM (Nomor Induk Mahasiswa)
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: 1313624001"
                        value={editNim}
                        onChange={(e) => setEditNim(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#085E45]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                        Kategori Akun
                      </label>
                      <select
                        value={editCategory}
                        onChange={(e) =>
                          setEditCategory(
                            e.target.value as TamuCategory | PenyelenggaraCategory
                          )
                        }
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#085E45]"
                      >
                        {isOrganizer ? (
                          <>
                            <option value="Internal">Internal</option>
                            <option value="Eksternal">Eksternal</option>
                          </>
                        ) : (
                          <>
                            <option value="Mahasiswa UNJ">Mahasiswa UNJ</option>
                            <option value="Luar UNJ/Umum">Luar UNJ/Umum</option>
                          </>
                        )}
                      </select>
                    </div>

                    {isOrganizer && (
                      <div className="sm:col-span-2">
                        <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                          Username Penyelenggara
                        </label>
                        <input
                          type="text"
                          placeholder="Contoh: bemunj"
                          value={editUsername}
                          onChange={(e) => setEditUsername(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                        />
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                        Email *
                      </label>
                      <input
                        type="email"
                        value={editEmail}
                        onChange={(e) => setEditEmail(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                        Nomor Handphone *
                      </label>
                      <input
                        type="tel"
                        value={editPhone}
                        onChange={(e) => setEditPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#085E45] hover:bg-[#064935] text-white text-sm font-bold cursor-pointer transition-colors"
                  >
                    Simpan Perubahan
                  </button>
                </motion.form>
              )}

              {activeTab === 'events' && isOrganizer && (
                <motion.div
                  key="events"
                  variants={subViewVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-4"
                >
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
                  {myOrgEvents.length === 0 ? (
                    <p className="text-sm text-slate-500 py-8 text-center">
                      Anda belum mempublikasikan event.
                    </p>
                  ) : (
                    myOrgEvents.map((ev) => (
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
                    ))
                  )}
                </motion.div>
              )}

              {activeTab === 'press' && isOrganizer && (
                <motion.div
                  key="press"
                  variants={subViewVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                      Press Release Saya ({myOrgPress.length})
                    </h2>
                    <Link
                      to="/press-release"
                      className="px-3.5 py-2 rounded-xl bg-[#085E45] text-white text-xs font-bold"
                    >
                      + Tulis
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
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div
                  key="settings"
                  variants={subViewVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-4"
                >
                  <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                    Pengaturan Akun
                  </h2>
                  <div className="p-4 rounded-2xl bg-[#F7F8F4] border border-slate-200 space-y-2 text-xs text-slate-600">
                    <p className="font-bold text-sm text-[#0B2E22] flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#085E45]" />
                      Akun Aktif ({currentUser.category})
                    </p>
                    <p>
                      Seluruh data akun, event, dan tiket tersimpan otomatis pada
                      perangkat Anda.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={resetDemoData}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-red-200 text-red-700 hover:bg-red-50 text-xs font-bold cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Reset Data Aplikasi ke Awal
                  </button>
                </motion.div>
              )}

              {activeTab === 'help' && (
                <motion.div
                  key="help"
                  variants={subViewVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-3 text-sm text-slate-600"
                >
                  <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                    Bantuan UNJVERSE
                  </h2>
                  <p>
                    Jika mengalami kendala terkait pemesanan tiket, verifikasi akun,
                    atau publikasi event, hubungi tim layanan kami:
                  </p>
                  <p className="font-semibold text-[#085E45]">
                    Email: sevorateam@gmail.com · Instagram: @unjverse
                  </p>
                </motion.div>
              )}

              {activeTab === 'about' && (
                <motion.div
                  key="about"
                  variants={subViewVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="space-y-3 text-sm text-slate-600"
                >
                  <h2 className="font-display font-bold text-lg text-[#0B2E22]">
                    Tentang UNJVERSE
                  </h2>
                  <p>
                    UNJVERSE — &ldquo;Every Events, One Universe.&rdquo; adalah portal
                    informasi dan manajemen event Universitas Negeri Jakarta yang
                    menghubungkan mahasiswa, masyarakat umum, dan penyelenggara kegiatan
                    kampus.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

      <NotificationDrawer isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
};
