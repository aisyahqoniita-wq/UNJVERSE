import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { UnjOrbitEmblem } from '../components/UnjverseLogo';
import { useUnjverse } from '../context/UnjverseContext';
import { PenyelenggaraCategory } from '../types/unjverse';
import { pageVariants, SPRING_SMOOTH, SPRING_SNAPPY } from '../utils/motion';

export const LoginPenyelenggaraPage: React.FC = () => {
  const navigate = useNavigate();
  const { loginAsPenyelenggara, showToast } = useUnjverse();

  const [category, setCategory] = useState<PenyelenggaraCategory>('Internal');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showForgotInfo, setShowForgotInfo] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!identifier.trim()) {
      setErrorMsg('Email atau username wajib diisi.');
      return;
    }
    if (!password.trim()) {
      setErrorMsg('Kata sandi wajib diisi.');
      return;
    }

    const result = loginAsPenyelenggara({
      identifier,
      password,
      category,
    });

    if (!result.success) {
      setErrorMsg(result.error || 'Data login tidak valid.');
      return;
    }

    showToast(`Berhasil masuk sebagai ${result.user?.name}`);
    navigate('/');
  };

  const handleQuickFill = () => {
    setErrorMsg(null);
    if (category === 'Internal') {
      setIdentifier('bem@unj.ac.id');
      setPassword('unjverse2026');
    } else {
      setIdentifier('sevorateam@gmail.com');
      setPassword('external2026');
    }
  };

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="min-h-dvh w-full max-w-full bg-[#0D3B28] flex items-center justify-center p-3 sm:p-6 overflow-x-clip"
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={SPRING_SMOOTH}
        className="w-full max-w-md bg-white rounded-3xl sm:rounded-[2.25rem] overflow-hidden shadow-2xl border border-white/15 min-w-0"
      >
        {/* Top Dark Green Header matching UNJ Orbit Crest background */}
        <div className="relative bg-[#0D3B28] pt-5 pb-12 px-5 sm:px-6 text-white">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-white/95 hover:text-[#F7DC3D] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </button>

          <div className="relative z-10 flex justify-center mt-1">
            <UnjOrbitEmblem className="w-36 h-22 sm:w-40 sm:h-24" />
          </div>

          <svg
            viewBox="0 0 400 80"
            className="absolute bottom-0 left-0 w-full h-11"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path fill="#085E45" opacity="0.7" d="M0,22 Q115,64 235,20 T400,38 L400,80 L0,80 Z" />
            <path fill="#F7DC3D" d="M0,45 Q110,8 230,48 T400,22 L400,80 L0,80 Z" />
            <path fill="#FFFFFF" d="M0,60 Q130,22 250,56 T400,40 L400,80 L0,80 Z" />
          </svg>
        </div>

        <div className="px-4 sm:px-6 pb-7 sm:pb-8 pt-2">
          <div className="text-center mb-5">
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0B2E22]">
              Masuk Sebagai Penyelenggara
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              Silakan pilih kategori penyelenggara di bawah
            </p>
          </div>

          {/* Internal / Eksternal Selector */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F7DC3D]/25 rounded-full mb-5 relative">
            {(['Internal', 'Eksternal'] as PenyelenggaraCategory[]).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setErrorMsg(null);
                  }}
                  className={`relative isolate py-2 px-3 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                    active ? 'text-[#0B2E22]' : 'text-[#0B2E22]/70 hover:text-[#0B2E22]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="orgCatPill"
                      transition={SPRING_SNAPPY}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F7DC3D] to-[#ECC31D] shadow-xs z-0"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {showForgotInfo && (
            <div className="mb-4 p-3 rounded-xl bg-[#085E45]/10 border border-[#085E45]/20 text-[#0B2E22] text-xs flex items-start gap-2">
              <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#085E45]" />
              <div>
                <p className="font-bold">Info Akun Penyelenggara:</p>
                <p className="mt-0.5">
                  Internal: <span className="font-mono">bem@unj.ac.id</span> /{' '}
                  <span className="font-mono">unjverse2026</span>
                </p>
                <p>
                  Eksternal: <span className="font-mono">sevorateam@gmail.com</span> /{' '}
                  <span className="font-mono">external2026</span>
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                Email / Username
              </label>
              <input
                type="text"
                placeholder="Masukkan email atau username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                Kata Sandi
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Masukkan kata sandi Anda"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-3.5 pr-11 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-slate-400 hover:text-[#085E45] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={handleQuickFill}
                className="font-semibold text-[#085E45] hover:underline cursor-pointer"
              >
                Gunakan Akun Contoh {category}
              </button>
              <button
                type="button"
                onClick={() => setShowForgotInfo((prev) => !prev)}
                className="font-semibold text-[#085E45] hover:underline cursor-pointer"
              >
                Lupa Kata Sandi?
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white font-display font-bold text-sm shadow-sm transition-all cursor-pointer"
            >
              Masuk Sekarang
            </button>
          </form>

          <p className="text-[11px] text-center text-slate-500 mt-5 leading-relaxed">
            Dengan masuk, Anda menyetujui Ketentuan Layanan Penyelenggara UNJVERSE.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
