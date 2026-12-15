import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Calendar,
  Eye,
  PlusCircle,
  Shield,
  Users,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { UnjverseLogo } from '../components/UnjverseLogo';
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
    <div className="min-h-screen bg-[#0B2E22] flex flex-col">
      {/* Top quick return to landing */}
      <div className="max-w-5xl w-full mx-auto px-4 sm:px-6 pt-5 flex items-center justify-between text-white/80 text-xs sm:text-sm">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 hover:text-[#F7DC3D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Halaman Awal
        </Link>
        {currentUser ? (
          <div className="flex items-center gap-3">
            <span className="text-white/90 font-medium">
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

      {/* Main Content matching PDF Page 2 (Pilih Peran) + Flowchart Decision ("Apa yang ingin dilakukan?") */}
      <div className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-8 items-center">
        {/* Left: PDF Page 2 Card — Selamat Datang di UNJVERSE + Pilih Peran */}
        <div className="lg:col-span-5 bg-[#F7F8F4] rounded-[2rem] overflow-hidden shadow-2xl border border-white/20 flex flex-col">
          {/* Top Emerald & Gold Wave Header */}
          <div className="relative bg-gradient-to-br from-[#085E45] via-[#0B2E22] to-[#085E45] pt-8 pb-12 px-6 text-center text-white overflow-hidden">
            <svg
              viewBox="0 0 400 80"
              className="absolute bottom-0 left-0 w-full h-10"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                fill="#F7DC3D"
                d="M0,40 Q100,10 210,45 T400,25 L400,80 L0,80 Z"
              />
              <path
                fill="#F7F8F4"
                d="M0,55 Q120,25 240,55 T400,45 L400,80 L0,80 Z"
              />
            </svg>
            <div className="relative z-10 flex flex-col items-center">
              <UnjverseLogo variant="light" showTagline size="lg" />
            </div>
          </div>

          {/* Center Welcome */}
          <div className="px-6 pt-3 pb-6 text-center">
            <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-[#0B2E22]">
              Selamat Datang!
            </h1>
            <p className="text-sm font-semibold text-[#085E45] mt-1">
              di UNJVERSE
            </p>
            <p className="text-xs text-slate-600 mt-1">
              Portal Event Resmi Universitas Negeri Jakarta
            </p>
          </div>

          {/* Bottom Dark Green "Pilih Peran" Panel matching PDF Page 2 */}
          <div className="bg-[#085E45] text-white px-6 py-7 rounded-t-[1.75rem] space-y-4 mt-auto">
            <h2 className="font-display font-bold text-lg text-center">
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
              className="w-full py-3.5 px-5 rounded-full bg-[#F7DC3D] hover:bg-[#EAD02F] text-[#0B2E22] font-display font-bold text-sm flex items-center justify-center gap-2.5 shadow-sm transition-transform active:scale-[0.98] cursor-pointer"
            >
              <Shield className="w-4 h-4 text-[#0B2E22]" />
              Masuk Penyelenggara
            </button>

            <div className="pt-2 text-center text-[11px] text-white/75">
              <p className="font-semibold text-white">UNJVERSE</p>
              <p>Portal Event Resmi Universitas Negeri Jakarta</p>
            </div>
          </div>
        </div>

        {/* Right: Flowchart Decision Hub — "Apa yang ingin dilakukan?" */}
        <div className="lg:col-span-7 bg-white rounded-[2rem] p-6 sm:p-8 shadow-2xl space-y-6">
          <div>
            <p className="text-xs font-bold text-[#085E45] tracking-wide">
              Navigasi Utama UNJVERSE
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
              className="w-full text-left p-5 rounded-2xl border-2 border-[#085E45]/15 hover:border-[#085E45] bg-[#F7F8F4] hover:bg-[#eef5f0] transition-all flex items-center justify-between gap-4 group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#085E45] text-[#F7DC3D] flex items-center justify-center shrink-0">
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
              className="w-full text-left p-5 rounded-2xl border-2 border-[#F7DC3D]/60 hover:border-[#085E45] bg-[#F7DC3D]/15 hover:bg-[#F7DC3D]/25 transition-all flex items-center justify-between gap-4 group cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#F7DC3D] text-[#0B2E22] flex items-center justify-center shrink-0">
                  <PlusCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#0B2E22]">
                    2. Upload Event
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1">
                    Publikasikan event kampus sebagai Mahasiswa UNJ (login NIM) atau
                    Penyelenggara Eksternal (login Email).
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#0B2E22] group-hover:translate-x-1 transition-transform shrink-0" />
            </button>

            {/* Option C: Menggunakan Fitur Lain */}
            <button
              type="button"
              onClick={handleOtherFeatures}
              className="w-full text-left p-5 rounded-2xl border-2 border-slate-200 hover:border-[#085E45] bg-white hover:bg-[#F7F8F4] transition-all flex items-center justify-between gap-4 group cursor-pointer"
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

          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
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
