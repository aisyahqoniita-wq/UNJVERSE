import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, CheckCircle2, KeyRound } from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { UnjOrbitEmblem } from '../components/UnjverseLogo';
import { useUnjverse } from '../context/UnjverseContext';
import { TamuCategory } from '../types/unjverse';
import { isValidEmail, isValidPhone } from '../utils/formatters';
import { pageVariants, SPRING_SMOOTH, SPRING_SNAPPY } from '../utils/motion';

export const LoginTamuPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    loginAsTamu,
    loginWithGoogleDemo,
    pendingAction,
    setPendingAction,
    saveEventExplicit,
    showToast,
  } = useUnjverse();

  const [category, setCategory] = useState<TamuCategory>('Mahasiswa UNJ');
  const [name, setName] = useState('');
  const [nim, setNim] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const [generatedOtp, setGeneratedOtp] = useState<string>('482910');
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSendOtp = () => {
    setErrorMsg(null);
    if (!name.trim()) {
      setErrorMsg('Nama lengkap wajib diisi sebelum meminta kode OTP.');
      return;
    }
    if (category === 'Mahasiswa UNJ' && !nim.trim()) {
      setErrorMsg('NIM wajib diisi untuk kategori Mahasiswa UNJ.');
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMsg('Format email tidak valid.');
      return;
    }
    const newCode = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(newCode);
    setOtpSent(true);
    showToast(`Kode verifikasi OTP dikirim: ${newCode}`);
  };

  const completePostLogin = () => {
    if (pendingAction?.type === 'save' && pendingAction.eventId) {
      saveEventExplicit(pendingAction.eventId);
      const evtId = pendingAction.eventId;
      setPendingAction(null);
      navigate(`/event/${evtId}?saved=1`);
      return;
    }
    if (pendingAction?.type === 'buy' && pendingAction.eventId) {
      const evtId = pendingAction.eventId;
      setPendingAction(null);
      navigate(`/checkout/${evtId}`);
      return;
    }
    if (pendingAction?.type === 'profile') {
      setPendingAction(null);
      navigate('/profil');
      return;
    }
    navigate('/');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!name.trim()) {
      setErrorMsg('Nama lengkap wajib diisi.');
      return;
    }
    if (category === 'Mahasiswa UNJ' && (!nim.trim() || nim.trim().length < 8)) {
      setErrorMsg('NIM wajib diisi minimal 8 digit untuk Mahasiswa UNJ.');
      return;
    }
    if (!isValidEmail(email)) {
      setErrorMsg('Format email tidak valid (contoh: nama@unj.ac.id).');
      return;
    }
    if (category === 'Luar UNJ/Umum' && !isValidPhone(phone)) {
      setErrorMsg('Nomor handphone wajib diisi dengan format yang valid (08xx).');
      return;
    }
    if (category === 'Mahasiswa UNJ' && !phone.trim()) {
      setErrorMsg('Nomor handphone aktif wajib diisi.');
      return;
    }

    if (!otpSent) {
      setErrorMsg('Silakan tekan "Kirim OTP" lalu masukkan kode verifikasi.');
      return;
    }
    if (otpInput.trim() !== generatedOtp) {
      setErrorMsg(`Kode OTP tidak sesuai. Periksa kembali kode OTP Anda (${generatedOtp}).`);
      return;
    }

    loginAsTamu({
      name,
      email,
      phone,
      nim: category === 'Mahasiswa UNJ' ? nim : undefined,
      category,
    });
    showToast('Login berhasil! Selamat datang di UNJVERSE.');
    completePostLogin();
  };

  const handleQuickSample = () => {
    setErrorMsg(null);
    if (category === 'Mahasiswa UNJ') {
      setName('Nadia Putri');
      setNim('1313624001');
      setEmail('nadia.putri@unj.ac.id');
      setPhone('081234567890');
    } else {
      setName('Raka Pratama');
      setNim('');
      setEmail('raka.pratama@gmail.com');
      setPhone('081298765432');
    }
    setOtpSent(true);
    setOtpInput(generatedOtp);
  };

  const handleGoogleLogin = () => {
    loginWithGoogleDemo(category);
    showToast('Berhasil masuk dengan akun Google.');
    completePostLogin();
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
              Masuk Sebagai Tamu
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              Silakan pilih kategori di bawah
            </p>
            {pendingAction && (
              <p className="mt-2 text-xs font-semibold text-[#085E45] bg-[#085E45]/10 px-3 py-1.5 rounded-lg">
                Masuk terlebih dahulu untuk melanjutkan:{' '}
                {pendingAction.type === 'save'
                  ? 'Simpan Event'
                  : pendingAction.type === 'buy'
                  ? 'Beli Tiket'
                  : 'Profil Pengguna'}
              </p>
            )}
          </div>

          {/* Segmented Category Switcher: Mahasiswa UNJ / Luar UNJ/Umum */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F7DC3D]/25 rounded-full mb-5 relative">
            {(['Mahasiswa UNJ', 'Luar UNJ/Umum'] as TamuCategory[]).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setErrorMsg(null);
                  }}
                  className={`relative isolate py-2 px-3 rounded-full text-xs font-bold transition-colors cursor-pointer truncate ${
                    active ? 'text-[#0B2E22]' : 'text-[#0B2E22]/70 hover:text-[#0B2E22]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="tamuCatPill"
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

          <form onSubmit={handleSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                placeholder="Masukkan nama lengkap Anda"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
              />
            </div>

            {category === 'Mahasiswa UNJ' && (
              <div>
                <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                  NIM Mahasiswa UNJ
                </label>
                <input
                  type="text"
                  placeholder="Contoh: 1313624001"
                  value={nim}
                  onChange={(e) => setNim(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#085E45]"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                Email
              </label>
              <input
                type="email"
                placeholder={
                  category === 'Mahasiswa UNJ' ? 'nama@unj.ac.id' : 'nama@gmail.com'
                }
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                Nomor Handphone
              </label>
              <input
                type="tel"
                placeholder="0812xxxxxxxx"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
              />
            </div>

            {/* OTP Verification block */}
            <div className="bg-[#F7F8F4] border border-slate-200 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#085E45]" />
                  Verifikasi OTP
                </span>
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="text-xs font-bold text-[#085E45] hover:underline cursor-pointer"
                >
                  {otpSent ? 'Kirim Ulang OTP' : 'Kirim OTP'}
                </button>
              </div>
              {otpSent && (
                <div className="space-y-1.5">
                  <p className="text-[11px] text-[#085E45] bg-[#085E45]/10 px-2.5 py-1 rounded-lg flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    Kode OTP: <strong className="font-mono">{generatedOtp}</strong>
                  </p>
                  <input
                    type="text"
                    placeholder="Masukkan 6 digit kode OTP"
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#085E45]"
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleQuickSample}
                className="text-xs font-semibold text-[#085E45] hover:underline cursor-pointer"
              >
                Gunakan Akun Contoh
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white font-display font-bold text-sm shadow-sm transition-all cursor-pointer"
            >
              Masuk Sekarang
            </button>
          </form>

          <div className="my-4 flex items-center gap-3 text-[11px] text-slate-400">
            <div className="flex-1 h-px bg-slate-200" />
            <span>Atau masuk dengan</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full py-3 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#0B2E22] font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
          >
            <span className="font-bold text-base text-[#085E45]">G</span>
            <span>Masuk dengan Google</span>
          </button>

          <p className="text-[11px] text-center text-slate-500 mt-4 leading-relaxed">
            Dengan masuk, Anda menyetujui Ketentuan Layanan UNJVERSE.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
