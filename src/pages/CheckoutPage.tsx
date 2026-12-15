import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CreditCard,
  Minus,
  Plus,
  QrCode,
  ShieldAlert,
  Ticket as TicketIcon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useUnjverse } from '../context/UnjverseContext';
import { Ticket } from '../types/unjverse';
import { formatFullIndonesianDate, formatRupiah, isValidEmail } from '../utils/formatters';
import { subViewVariants } from '../utils/motion';

type CheckoutStep = 'select' | 'checkout' | 'payment' | 'success';

const PAYMENT_METHODS = ['GoPay', 'QRIS UNJVERSE', 'Transfer Bank VA'];

export const CheckoutPage: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const {
    events,
    currentUser,
    isVisitor,
    isOrganizer,
    purchaseTickets,
    setPendingAction,
  } = useUnjverse();

  const event = events.find((e) => e.id === eventId);

  const [step, setStep] = useState<CheckoutStep>('select');
  const [selectedTierId, setSelectedTierId] = useState<string>(
    event?.ticketTiers[0]?.id || ''
  );
  const [quantity, setQuantity] = useState<number>(1);

  const [buyerName, setBuyerName] = useState(currentUser?.name || '');
  const [buyerEmail, setBuyerEmail] = useState(currentUser?.email || '');
  const [buyerPhone, setBuyerPhone] = useState(currentUser?.phone || '');
  const [paymentMethod, setPaymentMethod] = useState<string>(PAYMENT_METHODS[0]);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [issuedTicket, setIssuedTicket] = useState<Ticket | null>(null);

  useEffect(() => {
    if (!currentUser && event) {
      setPendingAction({ type: 'buy', eventId: event.id });
      navigate('/pilih-peran');
    }
  }, [currentUser, event, navigate, setPendingAction]);

  if (!event) {
    return (
      <div className="bg-white rounded-3xl p-8 text-center space-y-4 border border-slate-200">
        <h1 className="font-display font-bold text-xl text-[#0B2E22]">
          Event tidak ditemukan
        </h1>
        <Link
          to="/"
          className="inline-block px-5 py-2.5 rounded-xl bg-[#085E45] text-white text-sm font-bold"
        >
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  if (isOrganizer || !isVisitor) {
    return (
      <div className="max-w-lg mx-auto bg-white rounded-3xl p-8 text-center space-y-4 border border-slate-200 shadow-xs">
        <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-7 h-7" />
        </div>
        <h1 className="font-display font-extrabold text-xl text-[#0B2E22]">
          Akses Pembelian Tiket Terbatas
        </h1>
        <p className="text-sm text-slate-600">
          Fitur pembelian tiket hanya tersedia untuk akun Pengunjung. Akun
          Penyelenggara hanya digunakan untuk mengelola event dan press release.
        </p>
        <Link
          to="/"
          className="inline-block px-5 py-3 rounded-xl bg-[#085E45] text-white text-sm font-bold"
        >
          Kembali ke Beranda
        </Link>
      </div>
    );
  }

  const activeTier =
    event.ticketTiers.find((t) => t.id === selectedTierId) || event.ticketTiers[0];
  const remainingQuota = activeTier
    ? Math.max(0, activeTier.quota - activeTier.sold)
    : 0;
  const totalAmount = activeTier ? activeTier.price * quantity : 0;
  const isFreeOrder = totalAmount === 0;

  const handleContinueToCheckout = () => {
    setErrorMsg(null);
    if (!activeTier) {
      setErrorMsg('Silakan pilih jenis tiket.');
      return;
    }
    if (quantity <= 0 || quantity > remainingQuota) {
      setErrorMsg(`Jumlah tiket tidak boleh melebihi sisa kuota (${remainingQuota}).`);
      return;
    }
    setStep('checkout');
  };

  const handleContinueToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!buyerName.trim() || !isValidEmail(buyerEmail) || !buyerPhone.trim()) {
      setErrorMsg('Lengkapi nama lengkap, email yang valid, dan nomor HP.');
      return;
    }

    if (isFreeOrder && activeTier) {
      const result = purchaseTickets({
        eventId: event.id,
        tierId: activeTier.id,
        quantity,
        buyerName,
        buyerEmail,
        buyerPhone,
        paymentMethod: 'Pendaftaran Gratis',
        simulateSuccess: true,
      });

      if (!result.success || !result.ticket) {
        setErrorMsg(result.error || 'Gagal menerbitkan e-ticket gratis.');
        return;
      }

      setIssuedTicket(result.ticket);
      setStep('success');
      return;
    }

    setStep('payment');
  };

  const handlePaymentDecision = (simulateSuccess: boolean) => {
    setErrorMsg(null);
    if (!activeTier) return;
    const result = purchaseTickets({
      eventId: event.id,
      tierId: activeTier.id,
      quantity,
      buyerName,
      buyerEmail,
      buyerPhone,
      paymentMethod,
      simulateSuccess,
    });

    if (!result.success || !result.ticket) {
      setErrorMsg(
        result.error ||
          'Pembayaran belum berhasil. Silakan periksa kembali metode pembayaran Anda.'
      );
      return;
    }

    setIssuedTicket(result.ticket);
    setStep('success');
  };

  return (
    <div className="max-w-2xl mx-auto pb-10 space-y-4 sm:space-y-5 min-w-0 w-full">
        {step !== 'success' && (
          <button
            type="button"
            onClick={() => {
              if (step === 'select') navigate(`/event/${event.id}`);
              else if (step === 'checkout') setStep('select');
              else if (step === 'payment') setStep('checkout');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#085E45] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {step === 'select' ? 'Kembali ke Detail Event' : 'Langkah Sebelumnya'}
          </button>
        )}

        {/* Step Indicator: 3 steps for free events, 4 steps for paid events */}
        <div
          className={`grid ${
            isFreeOrder ? 'grid-cols-3' : 'grid-cols-4'
          } gap-1.5 sm:gap-2 text-center text-[10px] sm:text-[11px] font-bold`}
        >
          {(isFreeOrder
            ? [
                { key: 'select', label: '1. Tiket' },
                { key: 'checkout', label: '2. Data' },
                { key: 'success', label: '3. E-Ticket' },
              ]
            : [
                { key: 'select', label: '1. Tiket' },
                { key: 'checkout', label: '2. Data' },
                { key: 'payment', label: '3. Bayar' },
                { key: 'success', label: '4. E-Ticket' },
              ]
          ).map((item, idx) => {
            const order = isFreeOrder
              ? ['select', 'checkout', 'success']
              : ['select', 'checkout', 'payment', 'success'];
            const currentIdx = order.indexOf(step);
            const active = idx <= currentIdx;
            return (
              <div
                key={item.key}
                className={`py-2 px-1.5 rounded-xl transition-colors ${
                  active
                    ? 'bg-gradient-to-r from-[#085E45] to-[#0B3C2B] text-[#F7DC3D]'
                    : 'bg-white text-slate-400 border border-slate-200'
                }`}
              >
                {item.label}
              </div>
            );
          })}
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm flex items-start gap-2.5"
          >
            <AlertCircle className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {step === 'select' && (
            <motion.div
              key="select"
              variants={subViewVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border border-[#085E45]/10 space-y-5"
            >
              <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100">
                <img
                  src={event.posterUrl}
                  alt={event.title}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-top shrink-0"
                />
                <div className="min-w-0">
                  <h1 className="font-display font-extrabold text-base sm:text-lg text-[#0B2E22] line-clamp-2">
                    {event.title}
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {formatFullIndonesianDate(event.date)} · {event.startTime} WIB
                  </p>
                  <p className="text-xs text-[#085E45] font-semibold mt-0.5 truncate">
                    {event.location}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h2 className="font-display font-bold text-sm sm:text-base text-[#0B2E22]">
                  Pilih Jenis Tiket
                </h2>
                {event.ticketTiers.map((tier) => {
                  const rem = Math.max(0, tier.quota - tier.sold);
                  const selected = tier.id === selectedTierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      disabled={rem === 0}
                      onClick={() => {
                        setSelectedTierId(tier.id);
                        setQuantity(1);
                      }}
                      className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between gap-4 cursor-pointer ${
                        selected
                          ? 'border-[#085E45] bg-[#eef5f0]'
                          : 'border-slate-200 hover:border-[#085E45]/50 bg-white'
                      } ${rem === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                      <div className="min-w-0">
                        <p className="font-display font-bold text-sm text-[#0B2E22]">
                          {tier.name}
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">
                          {tier.description}
                        </p>
                        <p className="text-[11px] font-semibold text-slate-500 mt-1 tabular-nums">
                          {rem > 0 ? `Tersisa ${rem} tiket` : 'Kuota Habis'}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="font-display font-extrabold text-sm sm:text-base text-[#085E45] tabular-nums">
                          {tier.price === 0 ? 'Gratis' : formatRupiah(tier.price)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between bg-[#F7F8F4] p-4 rounded-2xl">
                <div>
                  <p className="font-display font-bold text-sm text-[#0B2E22]">
                    Jumlah Tiket
                  </p>
                  <p className="text-xs text-slate-500 tabular-nums">
                    Maksimal {remainingQuota} tersedia
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Kurangi jumlah"
                    className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#0B2E22] hover:bg-slate-50 cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-display font-bold text-base w-6 text-center tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.min(Math.max(1, remainingQuota), q + 1))
                    }
                    aria-label="Tambah jumlah"
                    className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#0B2E22] hover:bg-slate-50 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-500">
                    {isFreeOrder ? 'Biaya Pendaftaran' : 'Total Pembayaran'}
                  </p>
                  <p className="font-display font-extrabold text-lg sm:text-xl text-[#085E45] tabular-nums">
                    {isFreeOrder ? 'Gratis' : formatRupiah(totalAmount)}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleContinueToCheckout}
                  disabled={remainingQuota === 0}
                  className="px-5 sm:px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 disabled:opacity-50 text-white font-display font-bold text-sm transition-all cursor-pointer"
                >
                  {isFreeOrder ? 'Lanjut Isi Data' : 'Lanjut Checkout'}
                </button>
              </div>
            </motion.div>
          )}

          {step === 'checkout' && activeTier && (
            <motion.form
              key="checkout"
              variants={subViewVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              onSubmit={handleContinueToPayment}
              className="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border border-[#085E45]/10 space-y-5"
            >
              <h1 className="font-display font-extrabold text-lg sm:text-xl text-[#0B2E22]">
                Ringkasan Pesanan
              </h1>

              <div className="bg-[#F7F8F4] p-4 rounded-2xl space-y-1.5 border border-slate-200/60">
                <div className="flex justify-between gap-2 text-sm font-bold text-[#0B2E22]">
                  <span className="truncate">{event.title}</span>
                  <span className="tabular-nums shrink-0">
                    {totalAmount === 0 ? 'Gratis' : formatRupiah(totalAmount)}
                  </span>
                </div>
                <p className="text-xs text-slate-600 tabular-nums">
                  {activeTier.name} × {quantity} Tiket
                </p>
              </div>

              <div className="space-y-3">
                <h2 className="font-display font-bold text-sm text-[#0B2E22]">
                  Data Pemesan
                </h2>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email Pengiriman E-Ticket
                  </label>
                  <input
                    type="email"
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Nomor Handphone
                  </label>
                  <input
                    type="tel"
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#085E45]"
                  />
                </div>
              </div>

              {!isFreeOrder && (
                <div className="space-y-2.5">
                  <h2 className="font-display font-bold text-sm text-[#0B2E22]">
                    Metode Pembayaran
                  </h2>
                  <div className="space-y-2">
                    {PAYMENT_METHODS.map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium flex items-center justify-between cursor-pointer ${
                          paymentMethod === method
                            ? 'border-[#085E45] bg-[#eef5f0] text-[#0B2E22] font-bold'
                            : 'border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <CreditCard className="w-4 h-4 text-[#085E45]" />
                          {method}
                        </span>
                        {paymentMethod === method && (
                          <Check className="w-4 h-4 text-[#085E45]" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white font-display font-bold text-sm transition-all cursor-pointer"
              >
                {isFreeOrder
                  ? 'Dapatkan E-Ticket Gratis'
                  : `Lanjut ke Pembayaran (${formatRupiah(totalAmount)})`}
              </button>
            </motion.form>
          )}

          {!isFreeOrder && step === 'payment' && activeTier && (
            <motion.div
              key="payment"
              variants={subViewVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="bg-white rounded-3xl p-4 sm:p-6 shadow-sm border border-[#085E45]/10 space-y-5"
            >
              <h1 className="font-display font-extrabold text-lg sm:text-xl text-[#0B2E22]">
                Konfirmasi Pembayaran
              </h1>

              <div className="p-4 rounded-2xl bg-[#F7F8F4] border border-slate-200 space-y-2 text-xs sm:text-sm">
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">Event</span>
                  <span className="font-bold text-[#0B2E22] text-right">{event.title}</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">Tiket</span>
                  <span className="font-semibold">
                    {activeTier.name} × {quantity}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-slate-600">Metode</span>
                  <span className="font-semibold">{paymentMethod}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200 text-sm sm:text-base">
                  <span className="font-bold text-[#0B2E22]">Total Pembayaran</span>
                  <span className="font-display font-extrabold text-[#085E45] tabular-nums">
                    {totalAmount === 0 ? 'Gratis' : formatRupiah(totalAmount)}
                  </span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#085E45]/5 border border-[#085E45]/15 flex flex-col items-center text-center gap-2">
                <QrCode className="w-16 h-16 text-[#085E45]" />
                <p className="text-xs text-slate-600 max-w-sm">
                  Pindai kode QR atau tekan tombol konfirmasi di bawah untuk
                  menyelesaikan transaksi Anda.
                </p>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => handlePaymentDecision(true)}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white font-display font-bold text-sm transition-all cursor-pointer"
                >
                  Bayar Sekarang
                </button>

                <button
                  type="button"
                  onClick={() => handlePaymentDecision(false)}
                  className="w-full py-2.5 rounded-xl text-slate-500 hover:text-red-700 hover:bg-red-50 font-semibold text-xs transition-colors cursor-pointer"
                >
                  Batalkan Pembayaran
                </button>
              </div>
            </motion.div>
          )}

          {step === 'success' && issuedTicket && (
            <motion.div
              key="success"
              variants={subViewVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="relative bg-white rounded-3xl overflow-hidden shadow-md border border-[#085E45]/15 text-center"
            >
              <div className="p-5 sm:p-8 space-y-5 relative z-10">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#085E45] to-[#1A6B42] text-[#F7DC3D] flex items-center justify-center mx-auto shadow-md">
                  <Check className="w-9 h-9 stroke-[2.5]" />
                </div>

                <div>
                  <h1 className="font-display font-extrabold text-2xl text-[#0B2E22]">
                    {issuedTicket.totalPrice === 0
                      ? 'Pendaftaran Berhasil!'
                      : 'Pembelian Berhasil!'}
                  </h1>
                  <p className="text-sm text-slate-600 mt-1.5 max-w-md mx-auto">
                    {issuedTicket.totalPrice === 0
                      ? `E-Ticket gratis Anda telah terbit dan dikirim ke ${issuedTicket.buyerEmail}, serta tersimpan di menu Tiket Saya.`
                      : 'Tiket Anda telah terbit dan tersimpan di menu Tiket Saya.'}
                  </p>
                </div>

                <div className="bg-[#F7F8F4] rounded-2xl p-4 sm:p-5 border border-[#085E45]/15 max-w-sm mx-auto space-y-4">
                  <div>
                    <p className="font-display font-bold text-base text-[#0B2E22]">
                      {issuedTicket.eventTitle}
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {formatFullIndonesianDate(issuedTicket.eventDate)} ·{' '}
                      {issuedTicket.eventTime}
                    </p>
                    <p className="text-xs font-semibold text-[#085E45] mt-0.5">
                      {issuedTicket.eventLocation}
                    </p>
                  </div>

                  <div className="bg-white p-4 rounded-2xl inline-flex flex-col items-center shadow-xs border border-slate-100">
                    <QRCodeSVG
                      value={issuedTicket.qrCodeValue}
                      size={150}
                      bgColor="#FFFFFF"
                      fgColor="#0B2E22"
                      level="M"
                    />
                    <p className="font-mono text-xs font-bold text-[#085E45] mt-2.5">
                      {issuedTicket.id}
                    </p>
                  </div>

                  <div className="text-xs text-slate-600 flex justify-between pt-2 border-t border-slate-200">
                    <span>
                      {issuedTicket.tierName} × {issuedTicket.quantity}
                    </span>
                    <span className="font-bold text-[#0B2E22] tabular-nums">
                      {issuedTicket.totalPrice === 0
                        ? 'Gratis'
                        : formatRupiah(issuedTicket.totalPrice)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-sm mx-auto">
                  <Link
                    to="/profil?tab=tickets"
                    className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 transition-all"
                  >
                    <TicketIcon className="w-4 h-4 text-[#F7DC3D]" />
                    Lihat Tiket
                  </Link>
                  <Link
                    to="/"
                    className="flex-1 py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#F7DC3D] to-[#ECC31D] hover:brightness-95 text-[#0B2E22] font-display font-bold text-sm transition-all"
                  >
                    Kembali ke Beranda
                  </Link>
                </div>
              </div>

              <svg
                viewBox="0 0 600 90"
                className="w-full h-14 block"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  fill="#F7DC3D"
                  opacity="0.65"
                  d="M0,45 Q160,10 340,52 T600,25 L600,90 L0,90 Z"
                />
                <path
                  fill="#085E45"
                  d="M0,62 Q180,22 380,62 T600,40 L600,90 L0,90 Z"
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
  );
};
