import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Sparkles,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UnjOrbitEmblem } from '../components/UnjverseLogo';
import { useUnjverse } from '../context/UnjverseContext';
import { TamuCategory } from '../types/unjverse';
import { isValidEmail, isValidPhone } from '../utils/formatters';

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

  // OTP simulation state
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
    showToast(`Kode OTP simulasi dikirim: ${newCode}`);
  };

  const completeFlowchartPostLogin = () => {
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
    navigate('/beranda');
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
    if (category === 'Mahasiswa Umum/Luar UNJ' && !isValidPhone(phone)) {
      setErrorMsg('Nomor handphone wajib diisi dengan format Indonesia yang valid (08xx).');
      return;
    }
    if (category === 'Mahasiswa UNJ' && !phone.trim()) {
      setErrorMsg('Nomor handphone atau kontak aktif wajib diisi.');
      return;
    }

    if (!otpSent) {
      setErrorMsg('Silakan klik "Kirim OTP" lalu masukkan kode verifikasi untuk masuk.');
      return;
    }
    if (otpInput.trim() !== generatedOtp) {
      setErrorMsg(
        `Kode OTP tidak sesuai (Login Gagal — kembali ke Input Akun Tamu). Kode demo aktif: ${generatedOtp}`
      );
      return;
    }

    loginAsTamu({
      name,
      email,
      phone,
      nim: category === 'Mahasiswa UNJ' ? nim : undefined,
      category,
    });
    showToast('Verifikasi OTP berhasil! Selamat datang di UNJVERSE.');
    completeFlowchartPostLogin();
  };

  const handleDemoFill = () => {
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

  const handleGoogleDemoLogin = () => {
    loginWithGoogleDemo(category);
    showToast('Login Google (Mode Simulasi Demo) berhasil!');
    completeFlowchartPostLogin();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0B2E22] via-[#085E45] to-[#234a1b] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md bg-[#FAFBF7] rounded-[2.25rem] overflow-hidden shadow-2xl border border-white/25">
        {/* Top Green Wave Header matching PDF Page 2 Screen 2 */}
        <div className="relative bg-gradient-to-br from-[#085E45] via-[#0B3C2B] to-[#085E45] pt-5 pb-14 px-6 text-white">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-white/95 hover:text-[#F7DC3D] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali
          </button>

          <svg
            viewBox="0 0 400 85"
            className="absolute bottom-0 left-0 w-full h-12"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path fill="#0D7053" opacity="0.7" d="M0,22 Q115,64 235,20 T400,38 L400,85 L0,85 Z" />
            <path fill="#F7DC3D" d="M0,45 Q110,8 230,48 T400,22 L400,85 L0,85 Z" />
            <path fill="#FAFBF7" d="M0,60 Q130,22 250,56 T400,40 L400,85 L0,85 Z" />
          </svg>
        </div>

        {/* Overlapping UNJ Orbit Emblem Crest matching PDF Page 2 */}
        <div className="relative z-10 -mt-12 flex justify-center">
          <UnjOrbitEmblem className="w-28 h-20 drop-shadow-md" />
        </div>

        <div className="px-6 pb-8 pt-1">
          <div className="text-center mb-5">
            <h1 className="font-display font-extrabold text-2xl text-[#0B2E22]">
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
                  : 'Akses Halaman Pengguna'}
              </p>
            )}
          </div>

          {/* Segmented Category Switcher matching PDF Page 2 */}
          <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F7DC3D]/25 rounded-full mb-5">
            {(['Mahasiswa UNJ', 'Mahasiswa Umum/Luar UNJ'] as TamuCategory[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setErrorMsg(null);
                  }}
                  className={`py-2 px-3 rounded-full text-xs font-bold transition-all cursor-pointer truncate ${
                    category === cat
                      ? 'bg-gradient-to-r from-[#F7DC3D] to-[#ECC31D] text-[#0B2E22] shadow-xs'
                      : 'text-[#0B2E22]/70 hover:text-[#0B2E22]'
                  }`}
                >
                  {cat === 'Mahasiswa UNJ' ? 'Mahasiswa UNJ' : 'Mahasiswa Umum/Luar'}
                </button>
              )
            )}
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
                  category === 'Mahasiswa UNJ'
                    ? 'nama@unj.ac.id'
                    : 'nama@gmail.com'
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
            <div className="bg-white border border-slate-200 rounded-xl p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                  <KeyRound className="w-3.5 h-3.5 text-[#085E45]" />
                  Verifikasi OTP (Simulasi)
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
                    Kode OTP demo Anda: <strong className="font-mono">{generatedOtp}</strong>
                  </p>
                  <input
                    type="text"
                    placeholder="Masukkan 6 digit kode OTP"
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-mono focus:outline-none focus:border-[#085E45]"
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleDemoFill}
                className="text-xs font-semibold text-[#085E45] hover:underline inline-flex items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Isi Data Demo Cepat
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
            onClick={handleGoogleDemoLogin}
            className="w-full py-3 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-[#0B2E22] font-semibold text-sm flex items-center justify-center gap-2.5 transition-colors cursor-pointer"
          >
            <span className="font-bold text-base text-[#085E45]">G</span>
            <span>Akun Google (Simulasi Demo)</span>
          </button>

          <p className="text-[11px] text-center text-slate-500 mt-4 leading-relaxed">
            Autentikasi ini berjalan dalam mode simulasi demo. Dengan masuk, Anda
            menyetujui Ketentuan Layanan UNJVERSE.
          </p>
        </div>
      </div>
    </div>
  );
};
