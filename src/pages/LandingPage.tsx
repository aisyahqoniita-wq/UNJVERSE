import React, { useState } from 'react';
import {
  ArrowRight,
  Bell,
  Calendar,
  CheckCircle2,
  Edit3,
  Instagram,
  Mail,
  Newspaper,
  ShieldCheck,
  Ticket,
  UserCheck,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { NotificationDrawer } from '../components/NotificationDrawer';
import { UnjverseLogo } from '../components/UnjverseLogo';
import { useUnjverse } from '../context/UnjverseContext';

export const LandingPage: React.FC = () => {
  const {
    notifications,
    teamMembers,
    contactInfo,
    updateTeamMember,
    updateContactInfo,
  } = useUnjverse();

  const [notifOpen, setNotifOpen] = useState(false);
  const [editingTeamId, setEditingTeamId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState('');
  const [draftRole, setDraftRole] = useState('');
  const [editingContact, setEditingContact] = useState(false);
  const [draftEmail, setDraftEmail] = useState(contactInfo.email);
  const [draftIg, setDraftIg] = useState(contactInfo.instagram);

  const unreadCount = notifications.filter((n) => !n.isRead && n.userId === 'all').length;

  const startEditTeam = (id: string, name: string, role: string) => {
    setEditingTeamId(id);
    setDraftName(name);
    setDraftRole(role);
  };

  const saveEditTeam = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingTeamId) {
      updateTeamMember(
        editingTeamId,
        draftName.trim() || 'Nama Lengkap',
        draftRole.trim() || 'Role Tim'
      );
      setEditingTeamId(null);
    }
  };

  const saveContact = (e: React.FormEvent) => {
    e.preventDefault();
    updateContactInfo(
      draftEmail.trim() || 'sevorteam@gmail.com',
      draftIg.trim() || '@unjverse'
    );
    setEditingContact(false);
  };

  return (
    <div className="min-h-screen bg-[#F7F8F4] text-[#0B2E22]">
      {/* A. Header Navigation (Top Bar Contract: 3 zones) */}
      <header className="sticky top-0 z-40 bg-[#085E45] text-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a href="#hero" className="shrink-0">
            <UnjverseLogo variant="light" size="sm" />
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/90">
            <a
              href="#about"
              className="hover:text-[#F7DC3D] transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#features"
              className="hover:text-[#F7DC3D] transition-colors whitespace-nowrap shrink-0"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="hover:text-[#F7DC3D] transition-colors whitespace-nowrap shrink-0"
            >
              How It Works
            </a>
            <a
              href="#our-team"
              className="hover:text-[#F7DC3D] transition-colors whitespace-nowrap shrink-0"
            >
              Our Team
            </a>
            <a
              href="#contact"
              className="hover:text-[#F7DC3D] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setNotifOpen(true)}
              aria-label="Notifikasi UNJVERSE"
              className="relative w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
            >
              <Bell className="w-5 h-5 text-white" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#F7DC3D] text-[#0B2E22] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>
            <Link
              to="/home"
              className="px-4 py-2.5 rounded-xl bg-[#F7DC3D] hover:bg-[#EAD02F] text-[#0B2E22] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-1.5"
            >
              Explore UNJVERSE
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        {/* Mobile anchor links strip */}
        <div className="md:hidden border-t border-white/10 bg-[#074f3a] px-4 py-2 flex items-center justify-between gap-3 overflow-x-auto text-xs font-medium text-white/90">
          <a href="#about" className="whitespace-nowrap shrink-0 hover:text-[#F7DC3D]">About</a>
          <a href="#features" className="whitespace-nowrap shrink-0 hover:text-[#F7DC3D]">Features</a>
          <a href="#how-it-works" className="whitespace-nowrap shrink-0 hover:text-[#F7DC3D]">How It Works</a>
          <a href="#our-team" className="whitespace-nowrap shrink-0 hover:text-[#F7DC3D]">Our Team</a>
          <a href="#contact" className="whitespace-nowrap shrink-0 hover:text-[#F7DC3D]">Contact</a>
        </div>
      </header>

      {/* B. Hero Section */}
      <section
        id="hero"
        className="relative overflow-hidden bg-gradient-to-b from-white via-[#F7F8F4] to-[#eef5f0] pt-12 pb-20 sm:pt-16 sm:pb-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="text-sm font-semibold text-[#085E45] tracking-wide">
              Portal Event Kampus Universitas Negeri Jakarta
            </p>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.1] tracking-tight text-[#0B2E22] text-balance">
              Find and Join Events in One{' '}
              <span className="text-[#085E45]">
                UNJ<span className="text-[#d4b300]">VERSE</span>
              </span>
              .
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Discover campus events, connect with communities, and never miss an
              exciting experience. All in one place.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to="/home"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#F7DC3D] hover:bg-[#EAD02F] text-[#0B2E22] font-display font-bold text-base shadow-md shadow-[#F7DC3D]/30 transition-all active:scale-[0.98]"
              >
                Explore UNJVERSE
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/beranda"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-[#085E45] hover:bg-[#064935] text-white font-display font-semibold text-sm transition-colors"
              >
                Lihat Daftar Event
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-[#085E45]">
              <img
                src="/src/assets/images/hero_campus_unj_1797352393297.jpg"
                alt="Kampus Universitas Negeri Jakarta — UNJVERSE"
                referrerPolicy="no-referrer"
                className="w-full aspect-[16/10] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2E22]/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                <div>
                  <p className="font-display font-bold text-lg">
                    Every Campus Event, One Universe.
                  </p>
                  <p className="text-xs text-white/85">
                    Seminar · Konser · Lomba · Workshop · Press Release
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Green & Yellow Wave matching PDF Page 6 */}
        <svg
          viewBox="0 0 1440 90"
          className="w-full h-12 sm:h-16 mt-10 -mb-20 text-[#085E45]"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="#F7DC3D"
            d="M0,45 C320,90 680,10 1080,55 C1260,75 1370,65 1440,50 L1440,90 L0,90 Z"
          />
          <path
            fill="#085E45"
            d="M0,62 C360,20 760,90 1140,42 C1290,24 1390,48 1440,60 L1440,90 L0,90 Z"
          />
        </svg>
      </section>

      {/* C. About Section */}
      <section id="about" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-sm font-bold text-[#085E45]">About</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B2E22] leading-tight text-balance">
              One Platform, Endless Campus Experiences.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              UNJVERSE is a campus event management platform that helps students
              discover, explore, and participate in various campus events.
            </p>
            <div className="pt-2 grid grid-cols-3 gap-4 border-t border-slate-100">
              <div>
                <p className="font-display font-extrabold text-2xl text-[#085E45] tabular-nums">
                  100%
                </p>
                <p className="text-xs text-slate-600 mt-0.5">Terpusat di UNJ</p>
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl text-[#085E45] tabular-nums">
                  QR Pass
                </p>
                <p className="text-xs text-slate-600 mt-0.5">Tiket Digital Unik</p>
              </div>
              <div>
                <p className="font-display font-extrabold text-2xl text-[#085E45] tabular-nums">
                  2 Peran
                </p>
                <p className="text-xs text-slate-600 mt-0.5">Tamu & Penyelenggara</p>
              </div>
            </div>
          </div>

          {/* Interactive Mini Preview Illustration of UNJVERSE Mobile Screen */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-sm rounded-[2rem] bg-[#0B2E22] p-3 shadow-2xl border-4 border-[#085E45]/20">
              <div className="bg-[#F7F8F4] rounded-[1.5rem] overflow-hidden">
                <div className="bg-[#085E45] text-white p-4">
                  <div className="flex items-center justify-between">
                    <UnjverseLogo variant="light" size="sm" />
                    <Bell className="w-4 h-4 text-[#F7DC3D]" />
                  </div>
                  <p className="font-display font-bold text-base mt-3">
                    Halo, Nadia!
                  </p>
                  <p className="text-[11px] text-white/80">
                    Temukan event seru di UNJ hari ini.
                  </p>
                </div>
                <div className="p-4 space-y-3">
                  <div className="bg-white rounded-xl p-3 shadow-xs border border-slate-100">
                    <div className="flex items-center justify-between text-xs font-bold text-[#0B2E22] mb-2">
                      <span>Desember 2026</span>
                      <span className="text-[#085E45]">Kalender Aktif</span>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center text-[11px]">
                      {['11', '12', '13', '14', '15', '16', '17'].map((d) => (
                        <div
                          key={d}
                          className={`py-1.5 rounded-lg font-semibold tabular-nums ${
                            d === '15'
                              ? 'bg-[#F7DC3D] text-[#0B2E22]'
                              : 'text-slate-600'
                          }`}
                        >
                          {d}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="bg-white rounded-xl p-3 shadow-xs border border-slate-100 flex items-center gap-3">
                    <img
                      src="/src/assets/images/poster_art_music_1797352394076.jpg"
                      alt="Preview UNJ Art & Music Festival"
                      className="w-14 h-14 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] font-bold text-[#085E45]">
                        18 DES · 16:00 WIB
                      </p>
                      <p className="font-display font-bold text-xs text-[#0B2E22] truncate">
                        UNJ Art & Music Festival 2026
                      </p>
                      <p className="text-[11px] text-slate-500 truncate">
                        Lapangan Rektorat UNJ
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Features Section */}
      <section id="features" className="py-16 sm:py-24 bg-[#F7F8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-bold text-[#085E45]">Features</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B2E22] mt-2 text-balance">
              Discover What UNJVERSE Offers.
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#085E45]/10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#085E45]/10 text-[#085E45] flex items-center justify-center mb-5">
                  <Calendar className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#0B2E22]">
                  Beranda
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Lihat beragam event, upcoming events, dan kalender event kampus
                  dalam satu halaman interaktif.
                </p>
              </div>
              <Link
                to="/beranda"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#085E45] hover:underline"
              >
                Buka Beranda <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#085E45]/10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#F7DC3D]/35 text-[#0B2E22] flex items-center justify-center mb-5">
                  <Ticket className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#0B2E22]">
                  Beli Tiket
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Cari dan beli tiket dari berbagai event menarik dengan penerbitan
                  E-Ticket QR Code instan.
                </p>
              </div>
              <Link
                to="/beranda"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#085E45] hover:underline"
              >
                Jelajahi Tiket <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#085E45]/10 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#085E45]/10 text-[#085E45] flex items-center justify-center mb-5">
                  <Newspaper className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-xl text-[#0B2E22]">
                  Press Release
                </h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                  Informasi dan dokumentasi kegiatan terbaru secara lengkap dari
                  seluruh organisasi & penyelenggara UNJ.
                </p>
              </div>
              <Link
                to="/press-release"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#085E45] hover:underline"
              >
                Baca Press Release <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* E. How It Works & F. Secure & Trusted */}
      <section id="how-it-works" className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div>
              <p className="text-sm font-bold text-[#085E45]">How It Works</p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B2E22] mt-2 text-balance">
                Start Exploring UNJVERSE in 5 Simple Steps.
              </h2>
            </div>

            <ol className="space-y-4">
              {[
                'Download and Open UNJVERSE.',
                'Discover Various Campus Events.',
                'Choose Your Favorite Events.',
                'Buy Tickets or Save Events.',
                'Join Events and Create New Experiences.',
              ].map((step, idx) => (
                <li
                  key={step}
                  className="flex items-center gap-4 bg-[#F7F8F4] p-4 rounded-2xl border border-[#085E45]/10"
                >
                  <span className="w-9 h-9 rounded-full bg-[#F7DC3D] text-[#0B2E22] font-display font-extrabold text-sm flex items-center justify-center shrink-0 tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="font-medium text-[#0B2E22] text-sm sm:text-base">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6 bg-[#085E45] text-white rounded-3xl p-8 sm:p-10 shadow-lg space-y-6">
            <div className="inline-flex items-center gap-2 text-[#F7DC3D] text-sm font-bold">
              <ShieldCheck className="w-5 h-5" />
              <span>Secure & Trusted</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl text-white leading-tight text-balance">
              Trusted Information, Better Event Experiences.
            </h2>
            <p className="text-white/85 text-base leading-relaxed">
              UNJVERSE berkomitmen menyediakan informasi event yang terpercaya dan
              menghadirkan publikasi yang jelas bagi mahasiswa dan masyarakat.
            </p>
            <ul className="space-y-4 pt-2">
              {[
                'Informasi Event Terpercaya.',
                'Publikasi Event Terorganisir.',
                'Detail Event Lengkap.',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-base font-medium">
                  <CheckCircle2 className="w-5 h-5 text-[#F7DC3D] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <Link
                to="/home"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#F7DC3D] hover:bg-[#EAD02F] text-[#0B2E22] font-display font-bold text-sm transition-colors"
              >
                Mulai Sekarang
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* G. Our Team (4 editable cards, no fabricated names) */}
      <section id="our-team" className="py-16 sm:py-24 bg-[#F7F8F4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-bold text-[#085E45]">Our Team</p>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B2E22] mt-2">
                Meet The Team Behind UNJVERSE.
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Klik ikon edit pada kartu untuk memperbarui nama & peran tim.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {teamMembers.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-2xl p-6 text-center shadow-xs border border-[#085E45]/10 relative"
              >
                <button
                  type="button"
                  onClick={() => startEditTeam(member.id, member.name, member.role)}
                  aria-label={`Edit ${member.name}`}
                  className="absolute top-3 right-3 w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-400 hover:text-[#085E45] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <div className="w-20 h-20 rounded-full bg-[#085E45]/10 text-[#085E45] flex items-center justify-center mx-auto mb-4">
                  <UserCheck className="w-9 h-9" />
                </div>
                <h3 className="font-display font-bold text-base text-[#0B2E22]">
                  {member.name}
                </h3>
                <p className="text-xs text-slate-500 mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* H. Contact & Footer */}
      <section id="contact" className="py-16 sm:py-20 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <p className="text-sm font-bold text-[#085E45]">Contact</p>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0B2E22]">
            Have Questions? Let's Connect!
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Reach out our team for more information about UNJVERSE.
          </p>

          <div className="space-y-3 max-w-md mx-auto">
            <a
              href={`mailto:${contactInfo.email}`}
              className="flex items-center gap-3.5 bg-[#F7F8F4] hover:bg-[#eef5f0] border border-[#085E45]/15 rounded-2xl px-5 py-4 text-left transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-[#085E45] text-[#F7DC3D] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <span className="font-medium text-sm sm:text-base text-[#0B2E22] truncate">
                {contactInfo.email}
              </span>
            </a>

            <div className="flex items-center gap-3.5 bg-[#F7F8F4] border border-[#085E45]/15 rounded-2xl px-5 py-4 text-left">
              <div className="w-10 h-10 rounded-xl bg-[#085E45] text-[#F7DC3D] flex items-center justify-center shrink-0">
                <Instagram className="w-5 h-5" />
              </div>
              <span className="font-medium text-sm sm:text-base text-[#0B2E22]">
                {contactInfo.instagram}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setDraftEmail(contactInfo.email);
                setDraftIg(contactInfo.instagram);
                setEditingContact(true);
              }}
              className="text-xs font-semibold text-[#085E45] hover:underline cursor-pointer"
            >
              Edit Informasi Kontak
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-[#0B2E22] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center gap-3">
          <UnjverseLogo variant="light" showTagline size="md" />
          <p className="text-sm text-white/80 mt-2">
            Find and Join Events in One UNJVERSE.
          </p>
          <p className="text-xs text-white/60">
            © 2026 UNJVERSE. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Modal Edit Team Member */}
      {editingTeamId && (
        <div className="fixed inset-0 z-50 bg-[#0B2E22]/60 flex items-center justify-center p-4">
          <form
            onSubmit={saveEditTeam}
            className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-[#0B2E22]">
                Edit Anggota Tim
              </h3>
              <button
                type="button"
                onClick={() => setEditingTeamId(null)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Role Tim
              </label>
              <input
                type="text"
                value={draftRole}
                onChange={(e) => setDraftRole(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingTeamId(null)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-sm font-bold bg-[#085E45] text-white hover:bg-[#064935] cursor-pointer"
              >
                Simpan
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Modal Edit Contact */}
      {editingContact && (
        <div className="fixed inset-0 z-50 bg-[#0B2E22]/60 flex items-center justify-center p-4">
          <form
            onSubmit={saveContact}
            className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-[#0B2E22]">
                Edit Kontak UNJVERSE
              </h3>
              <button
                type="button"
                onClick={() => setEditingContact(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Email
              </label>
              <input
                type="email"
                value={draftEmail}
                onChange={(e) => setDraftEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Instagram
              </label>
              <input
                type="text"
                value={draftIg}
                onChange={(e) => setDraftIg(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingContact(false)}
                className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl text-sm font-bold bg-[#085E45] text-white hover:bg-[#064935] cursor-pointer"
              >
                Simpan
              </button>
            </div>
          </form>
        </div>
      )}

      <NotificationDrawer isOpen={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
};
