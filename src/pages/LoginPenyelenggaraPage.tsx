import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Info,
  Sparkles,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UnjverseLogo } from '../components/UnjverseLogo';
import { useUnjverse } from '../context/UnjverseContext';
import { PenyelenggaraCategory } from '../types/unjverse';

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
    navigate('/beranda');
  };

  const handleDemoFill = () => {
    setErrorMsg(null);
    if (category === 'Internal') {
      setIdentifier('bem@unj.ac.id');
      setPassword('unjverse2026');
    } else {
      setIdentifier('partner@sevor.id');
      setPassword('external2026');
    }
  };

  return (
    <div className="min-h-screen bg-[#0B2E22] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-[#F7F8F4] rounded-[2rem] overflow-hidden shadow-2xl border border-white/20">
        {/* Top Green Wave Header matching PDF Page 2 */}
        <div className="relative bg-gradient-to-br from-[#085E45] to-[#0B2E22] pt-5 pb-12 px-6 text-white">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-white/90 hover:text-[#F7DC3D] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </button>

          <div className="flex justify-center mt-2">
            <UnjverseLogo variant="light" size="md" />
          </div>

          <svg
            viewBox="0 0 400 70"
            className="absolute bottom-0 left-0 w-full h-9"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path fill="#F7DC3D" d="M0,35 Q120,5 250,42 T400,20 L400,70 L0,70 Z" />
            <path fill="#F7F8F4" d="M0,50 Q140,20 260,50 T400,38 L400,70 L0,70 Z" />
          </svg>
        </div>

        <div className="px-6 pb-8 pt-2">
          <div className="text-center mb-5">
            <h1 className="font-display font-extrabold text-2xl text-[#0B2E22]">
              Masuk Sebagai Penyelenggara
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              Silakan pilih kategori di bawah
            </p>
          </div>

          {/* Internal / Eksternal Selector */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F7DC3D]/25 rounded-full mb-5">
            {(['Internal', 'Eksternal'] as PenyelenggaraCategory[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setErrorMsg(null);
                }}
                className={`py-2 px-3 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  category === cat
                    ? 'bg-[#F7DC3D] text-[#0B2E22] shadow-xs'
                    : 'text-[#0B2E22]/70 hover:text-[#0B2E22]'
                }`}
              >
                {cat}
              </button>
            ))}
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
                <p className="font-bold">Kredensial Akun Demo Penyelenggara:</p>
                <p className="mt-0.5">
                  Internal: <span className="font-mono">bem@unj.ac.id</span> /{' '}
                  <span className="font-mono">unjverse2026</span>
                </p>
                <p>
                  Eksternal: <span className="font-mono">partner@sevor.id</span> /{' '}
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
                onClick={handleDemoFill}
                className="font-semibold text-[#085E45] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Isi Akun Demo {category}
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
              className="w-full py-3.5 rounded-xl bg-[#085E45] hover:bg-[#064935] text-white font-display font-bold text-sm shadow-sm transition-colors cursor-pointer"
            >
              Masuk Sekarang
            </button>
          </form>

          <p className="text-[11px] text-center text-slate-500 mt-5 leading-relaxed">
            Dengan masuk, Anda menyetujui Ketentuan Layanan Penyelenggara UNJVERSE
            (Simulasi Demo).
          </p>
        </div>
      </div>
    </div>
  );
};
