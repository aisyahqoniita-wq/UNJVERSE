import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  MailCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { UnjOrbitEmblem } from '../components/UnjverseLogo';
import { useUnjverse } from '../context/UnjverseContext';
import { PenyelenggaraCategory } from '../types/unjverse';
import { isValidEmail } from '../utils/formatters';
import { pageVariants, SPRING_SMOOTH, SPRING_SNAPPY, subViewVariants } from '../utils/motion';

type AuthMode = 'otp-auth' | 'password-only';

export const LoginPenyelenggaraPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    users,
    loginAsPenyelenggara,
    registerOrLoginPenyelenggaraWithOtp,
    showToast,
  } = useUnjverse();

  const [category, setCategory] = useState<PenyelenggaraCategory>('Internal');
  const [authMode, setAuthMode] = useState<AuthMode>('otp-auth');

  // Direct password login state
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Email + Password + OTP login/registration state
  const [orgName, setOrgName] = useState('');
  const [orgEmail, setOrgEmail] = useState('');
  const [orgNim, setOrgNim] = useState('');
  const [orgPhone, setOrgPhone] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('592841');
  const [otpSent, setOtpSent] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [offerOtpSwitch, setOfferOtpSwitch] = useState(false);

  const existingByEmail = isValidEmail(orgEmail)
    ? users.find(
        (u) =>
          u.role === 'penyelenggara' &&
          u.email.toLowerCase() === orgEmail.trim().toLowerCase()
      )
    : undefined;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setOfferOtpSwitch(false);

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
      if (isValidEmail(identifier)) {
        setOfferOtpSwitch(true);
      }
      return;
    }

    showToast(`Berhasil masuk sebagai ${result.user?.name}`);
    navigate('/');
  };

  const handleSendOtp = () => {
    setErrorMsg(null);
    if (!isValidEmail(orgEmail)) {
      setErrorMsg('Masukkan format email yang valid untuk menerima kode OTP.');
      return;
    }
    const newCode = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(newCode);
    setOtpSent(true);
    showToast(`Kode OTP dikirim ke ${orgEmail.trim()}: ${newCode}`);
  };

  const handleUseOtpAsPassword = () => {
    if (!otpSent) return;
    setOtpInput(generatedOtp);
    setNewPassword(generatedOtp);
    setErrorMsg(null);
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!isValidEmail(orgEmail)) {
      setErrorMsg('Masukkan format email yang valid.');
      return;
    }
    if (!existingByEmail && !orgName.trim()) {
      setErrorMsg('Nama penyelenggara atau organisasi wajib diisi.');
      return;
    }
    if (newPassword.trim().length < 6) {
      setErrorMsg('Kata sandi minimal 6 karakter.');
      return;
    }
    if (!otpSent) {
      setErrorMsg('Tekan "Kirim Kode OTP" untuk memverifikasi email Anda.');
      return;
    }
    if (otpInput.trim() !== generatedOtp) {
      setErrorMsg(`Kode OTP tidak sesuai. Periksa kembali kode OTP (${generatedOtp}).`);
      return;
    }

    const user = registerOrLoginPenyelenggaraWithOtp({
      name: orgName || existingByEmail?.name || '',
      email: orgEmail,
      password: newPassword.trim(),
      category,
      nim: category === 'Internal' ? orgNim : undefined,
      phone: orgPhone,
    });

    showToast(`Berhasil masuk sebagai ${user.name}.`);
    navigate('/');
  };

  const switchToOtpWithPrefill = () => {
    setErrorMsg(null);
    setOfferOtpSwitch(false);
    if (isValidEmail(identifier)) {
      setOrgEmail(identifier.trim());
    }
    if (password.trim().length >= 6) {
      setNewPassword(password.trim());
    }
    setAuthMode('otp-auth');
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
          <div className="text-center mb-4">
            <h1 className="font-display font-extrabold text-xl sm:text-2xl text-[#0B2E22]">
              Masuk Sebagai Penyelenggara
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              Masuk menggunakan email Anda, kata sandi, dan verifikasi kode OTP
            </p>
          </div>

          {/* Internal / Eksternal Selector */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F7DC3D]/25 rounded-full mb-3 relative">
            {(['Internal', 'Eksternal'] as PenyelenggaraCategory[]).map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setErrorMsg(null);
                    setOfferOtpSwitch(false);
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

          {/* Mode Switcher: Masuk + OTP vs Sudah Punya Akun */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-2xl mb-4">
            <button
              type="button"
              onClick={() => {
                setAuthMode('otp-auth');
                setErrorMsg(null);
                setOfferOtpSwitch(false);
              }}
              className={`relative isolate py-2 px-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                authMode === 'otp-auth' ? 'text-white' : 'text-slate-600 hover:text-[#0B2E22]'
              }`}
            >
              {authMode === 'otp-auth' && (
                <motion.span
                  layoutId="orgAuthModePill"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-xl bg-[#085E45] shadow-xs z-0"
                />
              )}
              <span className="relative z-10">Email &amp; OTP</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthMode('password-only');
                setErrorMsg(null);
                setOfferOtpSwitch(false);
              }}
              className={`relative isolate py-2 px-2.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                authMode === 'password-only'
                  ? 'text-white'
                  : 'text-slate-600 hover:text-[#0B2E22]'
              }`}
            >
              {authMode === 'password-only' && (
                <motion.span
                  layoutId="orgAuthModePill"
                  transition={SPRING_SNAPPY}
                  className="absolute inset-0 rounded-xl bg-[#085E45] shadow-xs z-0"
                />
              )}
              <span className="relative z-10">Sudah Terdaftar</span>
            </button>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs space-y-2"
            >
              <div className="flex items-start gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <span>{errorMsg}</span>
              </div>
              {offerOtpSwitch && (
                <button
                  type="button"
                  onClick={switchToOtpWithPrefill}
                  className="ml-6 font-bold text-[#085E45] hover:underline cursor-pointer block"
                >
                  Verifikasi email ini &amp; buat kata sandi lewat OTP →
                </button>
              )}
            </div>
          )}

          <AnimatePresence mode="wait">
            {authMode === 'otp-auth' ? (
              <motion.form
                key="otp-auth"
                variants={subViewVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                onSubmit={handleOtpSubmit}
                className="space-y-3.5"
              >
                {!existingByEmail && (
                  <div>
                    <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                      Nama Penyelenggara / Organisasi *
                    </label>
                    <input
                      type="text"
                      placeholder={
                        category === 'Internal'
                          ? 'Contoh: HIMA Ilmu Komunikasi UNJ'
                          : 'Contoh: Komunitas Kreatif Nusantara'
                      }
                      value={orgName}
                      onChange={(e) => setOrgName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {category === 'Internal' && (
                    <div>
                      <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                        NIM (Opsional)
                      </label>
                      <input
                        type="text"
                        placeholder="Contoh: 1401623010"
                        value={orgNim}
                        onChange={(e) => setOrgNim(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#085E45]"
                      />
                    </div>
                  )}
                  <div className={category === 'Internal' ? '' : 'sm:col-span-2'}>
                    <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                      No. Telepon Penyelenggara
                    </label>
                    <input
                      type="tel"
                      placeholder="0812xxxxxxxx"
                      value={orgPhone}
                      onChange={(e) => setOrgPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                    Email Anda *
                  </label>
                  <input
                    type="email"
                    placeholder={
                      category === 'Internal' ? 'nama@unj.ac.id' : 'emailanda@gmail.com'
                    }
                    value={orgEmail}
                    onChange={(e) => setOrgEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                    Kata Sandi Email / Akun *
                  </label>
                  <div className="relative">
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      placeholder="Minimal 6 karakter (atau pakai OTP)"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full pl-3.5 pr-11 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((prev) => !prev)}
                      aria-label={showNewPassword ? 'Sembunyikan sandi' : 'Tampilkan sandi'}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-slate-400 hover:text-[#085E45] cursor-pointer"
                    >
                      {showNewPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* OTP Box */}
                <div className="bg-[#F7F8F4] border border-slate-200 rounded-xl p-3 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                      <KeyRound className="w-3.5 h-3.5 text-[#085E45]" />
                      Kode OTP Email
                    </span>
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="text-xs font-bold text-[#085E45] hover:underline cursor-pointer"
                    >
                      {otpSent ? 'Kirim Ulang OTP' : 'Kirim Kode OTP'}
                    </button>
                  </div>

                  {otpSent && (
                    <div className="space-y-2">
                      <div className="text-[11px] text-[#085E45] bg-[#085E45]/10 px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          Kode OTP: <strong className="font-mono">{generatedOtp}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={handleUseOtpAsPassword}
                          className="font-bold underline cursor-pointer shrink-0"
                        >
                          Pakai sebagai Sandi
                        </button>
                      </div>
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

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white font-display font-bold text-sm shadow-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <MailCheck className="w-4 h-4 text-[#F7DC3D]" />
                  Verifikasi OTP &amp; Masuk
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="password-only"
                variants={subViewVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                onSubmit={handleLoginSubmit}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-bold text-[#0B2E22] mb-1">
                    Email Penyelenggara
                  </label>
                  <input
                    type="text"
                    placeholder="Masukkan email yang sudah terdaftar"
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

                <div className="flex items-center justify-end text-xs">
                  <button
                    type="button"
                    onClick={switchToOtpWithPrefill}
                    className="font-semibold text-[#085E45] hover:underline cursor-pointer"
                  >
                    Lupa sandi / Belum verifikasi OTP? →
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white font-display font-bold text-sm shadow-sm transition-all cursor-pointer"
                >
                  Masuk Sekarang
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <p className="text-[11px] text-center text-slate-500 mt-5 leading-relaxed">
            Dengan masuk, Anda menyetujui Ketentuan Layanan Penyelenggara UNJVERSE.
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};
