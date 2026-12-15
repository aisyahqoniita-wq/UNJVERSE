import React from 'react';
import { ArrowLeft, Shield, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { UnjOrbitEmblem, UnjverseWordmark } from '../components/UnjverseLogo';
import { useUnjverse } from '../context/UnjverseContext';
import { pageVariants, SPRING_SMOOTH } from '../utils/motion';

export const HomeGatewayPage: React.FC = () => {
  const { currentUser, logout } = useUnjverse();
  const navigate = useNavigate();

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-dvh w-full max-w-full bg-[#0D3B28] relative overflow-x-clip flex flex-col justify-between p-3 sm:p-6"
    >
      {/* Subtle orbital background */}
      <svg
        viewBox="0 0 1200 800"
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <circle cx="140" cy="140" r="180" fill="none" stroke="#F7DC3D" strokeWidth="1" opacity="0.4" />
        <circle cx="1060" cy="640" r="240" fill="none" stroke="#F7DC3D" strokeWidth="1" opacity="0.35" />
      </svg>

      {/* Top Navigation */}
      <div className="relative z-10 max-w-md w-full mx-auto flex items-center justify-between text-white/90 text-xs sm:text-sm pb-3">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#F7DC3D] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Beranda
        </Link>

        {currentUser ? (
          <div className="flex items-center gap-3">
            <Link to="/profil" className="font-semibold text-[#F7DC3D] hover:underline">
              {currentUser.name}
            </Link>
            <button
              type="button"
              onClick={logout}
              className="text-white/80 hover:text-white underline cursor-pointer"
            >
              Keluar
            </button>
          </div>
        ) : (
          <span className="text-white/75 text-xs">Masuk Akun</span>
        )}
      </div>

      {/* Centered Mobile-App Style Role Selection Card matching PDF Page 2 */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={SPRING_SMOOTH}
        className="relative z-10 w-full max-w-md mx-auto bg-white rounded-3xl sm:rounded-[2.25rem] overflow-hidden shadow-2xl border border-white/15 flex flex-col my-auto min-w-0"
      >
        {/* Top Dark Green Header matching UNJ Orbit Crest background */}
        <div className="relative bg-[#0D3B28] pt-6 pb-12 px-5 sm:px-6 text-center text-white overflow-hidden">
          <div className="relative z-10 flex flex-col items-center">
            <UnjOrbitEmblem className="w-40 h-26 sm:w-44 sm:h-28" />
          </div>

          {/* Layered Green & Bright Yellow Wave */}
          <svg
            viewBox="0 0 400 80"
            className="absolute bottom-0 left-0 w-full h-11"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fill="#085E45"
              opacity="0.7"
              d="M0,24 Q110,60 230,22 T400,38 L400,80 L0,80 Z"
            />
            <path
              fill="#F7DC3D"
              d="M0,44 Q105,8 225,46 T400,22 L400,80 L0,80 Z"
            />
            <path
              fill="#FFFFFF"
              d="M0,58 Q125,22 245,54 T400,38 L400,80 L0,80 Z"
            />
          </svg>
        </div>

        {/* Center Wordmark + Welcome */}
        <div className="px-6 pt-1 pb-6 text-center flex flex-col items-center bg-white">
          <UnjverseWordmark variant="dark" showTagline size="md" />
          <h1 className="font-display font-extrabold text-2xl text-[#0B2E22] mt-3">
            Selamat Datang!
          </h1>
          <p className="text-sm font-bold text-[#085E45] mt-0.5">
            di UNJVERSE
          </p>
          <p className="text-xs text-slate-600 mt-1">
            Portal Event Universitas Negeri Jakarta
          </p>
        </div>

        {/* Bottom Emerald-to-Dark-Green "Pilih Peran" Panel */}
        <div className="bg-gradient-to-b from-[#085E45] to-[#0B2E22] text-white px-6 py-7 rounded-t-[2rem] space-y-3.5 mt-auto">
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
      </motion.div>

      <div className="h-2" />
    </motion.div>
  );
};
