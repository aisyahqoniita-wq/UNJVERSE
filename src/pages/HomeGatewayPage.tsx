import React from 'react';
import {
  ArrowRight,
  Bookmark,
  Calendar,
  Eye,
  PlusCircle,
  Shield,
  Users,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { UnjOrbitEmblem, UnjverseWordmark } from '../components/UnjverseLogo';
import { useUnjverse } from '../context/UnjverseContext';

export const HomeGatewayPage: React.FC = () => {
  const { currentUser, logout, setPendingAction } = useUnjverse();
  const navigate = useNavigate();

  // Flowchart Jalur A: Hanya melihat event -> Akses Beranda
  const handleOnlyViewEvents = () => {
    setPendingAction(null);
    navigate('/beranda');
  };

  // Flowchart Jalur B: Upload event -> Decision Jenis Pengguna (Mahasiswa UNJ / External)
  const handleUploadEvent = () => {
    setPendingAction(null);
    navigate('/upload-event');
  };

  // Flowchart Jalur C: Menggunakan Fitur Lain -> Sudah Login?
  const handleOtherFeatures = () => {
    if (!currentUser) {
      setPendingAction({ type: 'profile', returnTo: '/profil' });
      navigate('/login/tamu');
      return;
    }
    navigate('/profil');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B2E22] via-[#085E45] to-[#234a1b] relative overflow-hidden flex flex-col">
      {/* Cosmic subtle orbital rings and sparkle backdrop matching PDF Page 2 */}
      <svg
        viewBox="0 0 1200 800"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="140" cy="140" r="180" fill="none" stroke="#F7DC3D" strokeWidth="1" opacity="0.4" />
        <circle cx="1060" cy="640" r="240" fill="none" stroke="#F7DC3D" strokeWidth="1" opacity="0.35" />
        <path d="M 105,610 L 110,625 L 125,630 L 110,635 L 105,650 L 100,635 L 85,630 L 100,625 Z" fill="#F7DC3D" opacity="0.7" />
        <path d="M 1080,140 L 1084,150 L 1094,154 L 1084,158 L 1080,168 L 1076,158 L 1066,154 L 1076,150 Z" fill="#F7DC3D" opacity="0.7" />
      </svg>

      {/* Top session bar */}
      <div className="relative z-10 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-5 flex items-center justify-between text-white/85 text-xs sm:text-sm">
        <span className="font-display font-bold tracking-wide text-[#F7DC3D]">
          UNJVERSE · Portal Event Resmi UNJ
        </span>
        {currentUser ? (
          <div className="flex items-center gap-3">
            <span className="text-white/95 font-medium">
              Masuk sebagai <strong className="text-[#F7DC3D]">{currentUser.name}</strong>
            </span>
            <button
              type="button"
              onClick={logout}
              className="underline hover:text-[#F7DC3D] cursor-pointer"
            >
              Keluar
            </button>
          </div>
        ) : (
          <span>Mode Pengunjung</span>
        )}
      </div>

      {/* Main Content: Left PDF Page 2 ("1. Pilih Peran") + Right Flowchart Decision ("Apa yang ingin dilakukan?") */}
      <div className="relative z-10 flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-8 items-center">
        {/* Left: PDF Page 2 Screen 1 — Selamat Datang! di UNJVERSE + Pilih Peran */}
        <div className="lg:col-span-5 bg-[#FAFBF7] rounded-[2.25rem] overflow-hidden shadow-2xl border border-white/25 flex flex-col">
          {/* Top Emerald & Cosmic Gold Wave Header matching PDF Page 2 */}
          <div className="relative bg-gradient-to-br from-[#085E45] via-[#0B3C2B] to-[#085E45] pt-7 pb-14 px-6 text-center text-white overflow-hidden">
            {/* Soft radial highlight + tiny stars */}
            <div
              className="absolute inset-0 opacity-45 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(247,220,61,0.38) 0%, rgba(8,94,69,0) 65%)',
              }}
            />
            <div className="relative z-10 flex flex-col items-center">
              <UnjOrbitEmblem className="w-40 h-28 drop-shadow-lg" />
            </div>

            {/* Layered Green & Bright Yellow Wave matching PDF Page 2 */}
            <svg
              viewBox="0 0 400 85"
              className="absolute bottom-0 left-0 w-full h-12"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                fill="#0D7053"
                opacity="0.65"
                d="M0,25 Q110,65 230,22 T400,40 L400,85 L0,85 Z"
              />
              <path
                fill="#F7DC3D"
                d="M0,45 Q100,8 220,48 T400,22 L400,85 L0,85 Z"
              />
              <path
                fill="#FAFBF7"
                d="M0,60 Q120,24 245,56 T400,40 L400,85 L0,85 Z"
              />
            </svg>
          </div>

          {/* Center Wordmark + Welcome matching PDF Page 2 */}
          <div className="px-6 pt-1 pb-6 text-center flex flex-col items-center">
            <UnjverseWordmark variant="dark" showTagline size="md" />
            <h1 className="font-display font-extrabold text-2xl sm:text-[1.75rem] text-[#0B2E22] mt-4">
              Selamat Datang!
            </h1>
            <p className="text-sm font-bold text-[#085E45] mt-0.5">
              di UNJVERSE
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Portal Event Universitas Negeri Jakarta
            </p>
          </div>

          {/* Bottom Gradient Emerald-to-Dark-Green "Pilih Peran" Panel matching PDF Page 2 */}
          <div className="bg-gradient-to-b from-[#085E45] to-[#0B2E22] text-white px-6 py-7 rounded-t-[2rem] space-y-3.5 mt-auto shadow-inner">
            <h2 className="font-display font-bold text-lg text-center mb-1">
              Pilih Peran
            </h2>

            <button
              type="button"
              onClick={() => navigate('/login/tamu')}
              className="w-full py-3.5 px-5 rounded-full bg-white hover:bg-[#F7F8F4] text-[#0B2E22] font-display font-bold text-sm flex items-center justify-center gap-2.5 shadow-sm transition-transform active:scale-[0.98] cursor-pointer"
            >
              <Users className="w-4 h-4 text-[#085E45]" />
              Masuk Sebagai Tamu
            </button>

            <button
              type="button"
              onClick={() => navigate('/login/penyelenggara')}
              className="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-[#F7DC3D] to-[#ECC31D] hover:brightness-95 text-[#0B2E22] font-display font-bold text-sm flex items-center justify-center gap-2.5 shadow-sm transition-all active:scale-[0.98] cursor-pointer"
            >
              <Shield className="w-4 h-4 text-[#0B2E22]" />
              Masuk Penyelenggara
            </button>

            <div className="pt-2 text-center text-[11px] text-white/75">
              <p className="font-bold text-white">UNJVERSE</p>
              <p>Portal Event Resmi Universitas Negeri Jakarta</p>
            </div>
          </div>
        </div>

        {/* Right: Flowchart Decision Hub — "Apa yang ingin dilakukan?" */}
        <div className="lg:col-span-7 bg-[#FAFBF7] rounded-[2.25rem] p-6 sm:p-8 shadow-2xl border border-white/25 space-y-6">
          <div>
            <p className="text-xs font-bold text-[#085E45] tracking-wide">
              Halaman Home · Navigasi Utama UNJVERSE
            </p>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0B2E22] mt-1">
              Apa yang ingin dilakukan?
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              Pilih tujuan Anda untuk langsung mengikuti alur layanan event kampus UNJ.
            </p>
          </div>

          <div className="space-y-4">
            {/* Option A: Hanya melihat event */}
            <button
              type="button"
              onClick={handleOnlyViewEvents}
              className="w-full text-left p-5 rounded-2xl border-2 border-[#085E45]/15 hover:border-[#085E45] bg-white hover:bg-[#eef5f0] transition-all flex items-center justify-between gap-4 group cursor-pointer shadow-xs"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#085E45] to-[#0B2E22] text-[#F7DC3D] flex items-center justify-center shrink-0">
                  <Eye className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#0B2E22]">
                    1. Hanya Melihat Event
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Akses Beranda (kalender, list event, search &amp; kategori, serta
                    press release) secara langsung.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#085E45] group-hover:translate-x-1 transition-transform shrink-0" />
            </button>

            {/* Option B: Upload event */}
            <button
              type="button"
              onClick={handleUploadEvent}
              className="w-full text-left p-5 rounded-2xl border-2 border-[#F7DC3D]/70 hover:border-[#085E45] bg-gradient-to-r from-[#F7DC3D]/20 to-[#F7DC3D]/10 hover:from-[#F7DC3D]/35 hover:to-[#F7DC3D]/20 transition-all flex items-center justify-between gap-4 group cursor-pointer shadow-xs"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#F7DC3D] to-[#E3B914] text-[#0B2E22] flex items-center justify-center shrink-0">
                  <PlusCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#0B2E22]">
                    2. Upload Event
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1">
                    Publikasikan event kampus sebagai Mahasiswa UNJ (login NIM) atau
                    Penyelenggara External (login Email).
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#0B2E22] group-hover:translate-x-1 transition-transform shrink-0" />
            </button>

            {/* Option C: Menggunakan Fitur Lain */}
            <button
              type="button"
              onClick={handleOtherFeatures}
              className="w-full text-left p-5 rounded-2xl border-2 border-slate-200 hover:border-[#085E45] bg-white hover:bg-[#eef5f0] transition-all flex items-center justify-between gap-4 group cursor-pointer shadow-xs"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#0B2E22] text-[#F7DC3D] flex items-center justify-center shrink-0">
                  <Bookmark className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#0B2E22]">
                    3. Menggunakan Fitur Lain
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1">
                    Kelola event tersimpan, lihat tiket terbit &amp; QR pass, atau beli
                    tiket langsung dari Halaman Pengguna.
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#085E45] group-hover:translate-x-1 transition-transform shrink-0" />
            </button>
          </div>

          <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#085E45]" />
              Kalender Event Desember 2026 Aktif
            </span>
            {currentUser && (
              <Link
                to="/beranda"
                className="font-bold text-[#085E45] hover:underline"
              >
                Lanjut ke Beranda {currentUser.role === 'penyelenggara' ? 'Penyelenggara' : 'Tamu'} →
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
