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
import { QRCodeSVG } from 'qrcode.react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { useUnjverse } from '../context/UnjverseContext';
import { Ticket } from '../types/unjverse';
import { formatFullIndonesianDate, formatRupiah, isValidEmail } from '../utils/formatters';

type CheckoutStep = 'select' | 'checkout' | 'payment' | 'success';

const PAYMENT_METHODS = [
  'GoPay (Simulasi)',
  'QRIS UNJVERSE (Simulasi)',
  'Transfer Bank VA (Simulasi)',
];

export const CheckoutPage: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const navigate = useNavigate();
  const {
    events,
    currentUser,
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
      navigate('/login/tamu');
    }
  }, [currentUser, event, navigate, setPendingAction]);

  if (!event) {
    return (
      <AppShell>
        <div className="bg-white rounded-3xl p-8 text-center space-y-4">
          <h1 className="font-display font-bold text-xl">Event tidak ditemukan</h1>
          <Link
            to="/beranda"
            className="inline-block px-5 py-2.5 rounded-xl bg-[#085E45] text-white text-sm font-bold"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </AppShell>
    );
  }

  const activeTier =
    event.ticketTiers.find((t) => t.id === selectedTierId) || event.ticketTiers[0];
  const remainingQuota = activeTier
    ? Math.max(0, activeTier.quota - activeTier.sold)
    : 0;
  const totalAmount = activeTier ? activeTier.price * quantity : 0;

  const handleContinueToCheckout = () => {
    setErrorMsg(null);
    if (!activeTier) {
      setErrorMsg('Silakan pilih jenis tiket.');
      return;
    }
    if (quantity <= 0 || quantity > remainingQuota) {
      setErrorMsg(`Jumlah tiket tidak boleh melebihi sisa stok (${remainingQuota}).`);
      return;
    }
    setStep('checkout');
  };

  const handleContinueToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!buyerName.trim() || !isValidEmail(buyerEmail) || !buyerPhone.trim()) {
      setErrorMsg('Lengkapi nama pembeli, email yang valid, dan nomor HP.');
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
          'Pembayaran gagal. Pesanan belum berhasil, silakan coba kembali.'
      );
      return;
    }

    setIssuedTicket(result.ticket);
    setStep('success');
  };

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto pb-10 space-y-5">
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

        {/* Step Indicator */}
        <div className="grid grid-cols-4 gap-2 text-center text-[11px] font-bold">
          {[
            { key: 'select', label: '1. Pilih Tiket' },
            { key: 'checkout', label: '2. Checkout' },
            { key: 'payment', label: '3. Pembayaran' },
            { key: 'success', label: '4. E-Ticket' },
          ].map((item, idx) => {
            const order = ['select', 'checkout', 'payment', 'success'];
            const currentIdx = order.indexOf(step);
            const active = idx <= currentIdx;
            return (
              <div
                key={item.key}
                className={`py-2 px-2 rounded-xl transition-colors ${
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

        {/* STEP 2: Pilih Tiket */}
        {step === 'select' && (
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#085E45]/10 space-y-5">
            <div className="flex items-center gap-4 pb-4 border-b border-slate-100">
              <img
                src={event.posterUrl}
                alt={event.title}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-2xl object-cover shrink-0"
              />
              <div>
                <h1 className="font-display font-extrabold text-lg text-[#0B2E22]">
                  {event.title}
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  {formatFullIndonesianDate(event.date)} · {event.startTime} WIB
                </p>
                <p className="text-xs text-[#085E45] font-semibold mt-0.5">
                  {event.location}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-base text-[#0B2E22]">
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
                    <div>
                      <p className="font-display font-bold text-sm text-[#0B2E22]">
                        {tier.name}
                      </p>
                      <p className="text-xs text-slate-600 mt-0.5">
                        {tier.description}
                      </p>
                      <p className="text-[11px] font-semibold text-slate-500 mt-1 tabular-nums">
                        {rem > 0 ? `Tersisa ${rem} tiket` : 'Stok Habis'}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-display font-extrabold text-base text-[#085E45] tabular-nums">
                        {formatRupiah(tier.price)}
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
                  Maksimal {remainingQuota} tiket tersedia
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

            <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">Total Pembayaran</p>
                <p className="font-display font-extrabold text-xl text-[#085E45] tabular-nums">
                  {formatRupiah(totalAmount)}
                </p>
              </div>
              <button
                type="button"
                onClick={handleContinueToCheckout}
                disabled={remainingQuota === 0}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 disabled:opacity-50 text-white font-display font-bold text-sm transition-all cursor-pointer"
              >
                Lanjut ke Checkout
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: Checkout */}
        {step === 'checkout' && activeTier && (
          <form
            onSubmit={handleContinueToPayment}
            className="bg-white rounded-3xl p-6 shadow-sm border border-[#085E45]/10 space-y-5"
          >
            <h1 className="font-display font-extrabold text-xl text-[#0B2E22]">
              Checkout &amp; Ringkasan Pesanan
            </h1>

            <div className="bg-[#F7F8F4] p-4 rounded-2xl space-y-2 border border-slate-200/60">
              <div className="flex justify-between text-sm font-bold text-[#0B2E22]">
                <span>{event.title}</span>
                <span className="tabular-nums">{formatRupiah(totalAmount)}</span>
              </div>
              <p className="text-xs text-slate-600 tabular-nums">
                {activeTier.name} × {quantity} Tiket
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-display font-bold text-sm text-[#0B2E22]">
                Data Pembeli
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

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white font-display font-bold text-sm transition-all cursor-pointer"
            >
              Lanjut ke Pembayaran ({formatRupiah(totalAmount)})
            </button>
          </form>
        )}

        {/* STEP 4 & 5: Pembayaran & Decision "Apakah pembayaran berhasil?" */}
        {step === 'payment' && activeTier && (
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-[#085E45]/10 space-y-5">
            <div className="flex items-center justify-between">
              <h1 className="font-display font-extrabold text-xl text-[#0B2E22]">
                Konfirmasi Pembayaran
              </h1>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F7DC3D]/40 text-[#0B2E22]">
                Mode Simulasi Demo
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-[#F7F8F4] border border-slate-200 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Event</span>
                <span className="font-bold text-[#0B2E22]">{event.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Tiket</span>
                <span className="font-semibold">
                  {activeTier.name} × {quantity}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Metode</span>
                <span className="font-semibold">{paymentMethod}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-slate-200 text-base">
                <span className="font-bold text-[#0B2E22]">Total Pembayaran</span>
                <span className="font-display font-extrabold text-[#085E45] tabular-nums">
                  {formatRupiah(totalAmount)}
                </span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#085E45]/5 border border-[#085E45]/15 flex flex-col items-center text-center gap-2">
              <QrCode className="w-16 h-16 text-[#085E45]" />
              <p className="text-xs text-slate-600 max-w-sm">
                Ini adalah simulasi pembayaran demonstrasi (bukan transaksi uang
                sungguhan). Pilih hasil konfirmasi pembayaran sesuai alur flowchart:
              </p>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => handlePaymentDecision(true)}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#085E45] to-[#0B3C2B] hover:brightness-110 text-white font-display font-bold text-sm transition-all cursor-pointer"
              >
                Bayar Sekarang (Pembayaran Berhasil)
              </button>

              <button
                type="button"
                onClick={() => handlePaymentDecision(false)}
                className="w-full py-3 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4" />
                Simulasikan Pembayaran Gagal (Kembali ke Pembayaran)
              </button>
            </div>
          </div>
        )}

        {/* STEP 6: Pembelian Berhasil + Unique QR Code + PDF Page 5 bottom green-yellow wave */}
        {step === 'success' && issuedTicket && (
          <div className="relative bg-white rounded-3xl overflow-hidden shadow-md border border-[#085E45]/15 text-center">
            <div className="p-6 sm:p-8 space-y-6 relative z-10">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#085E45] to-[#1A6B42] text-[#F7DC3D] flex items-center justify-center mx-auto shadow-md">
                <Check className="w-9 h-9 stroke-[2.5]" />
              </div>

              <div>
                <h1 className="font-display font-extrabold text-2xl text-[#0B2E22]">
                  Pembelian Berhasil!
                </h1>
                <p className="text-sm text-slate-600 mt-1.5 max-w-md mx-auto">
                  Tiket kamu sudah berhasil disimpan. Cek tiketmu di menu Tiket Saya.
                </p>
              </div>

              <div className="bg-[#F7F8F4] rounded-2xl p-5 border border-[#085E45]/15 max-w-sm mx-auto space-y-4">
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
                    size={156}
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
                    {formatRupiah(issuedTicket.totalPrice)}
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
                  Kembali ke Home
                </Link>
              </div>
            </div>

            {/* Decorative bottom gradient wave matching PDF Page 5 Screen 6 */}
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
          </div>
        )}
      </div>
    </AppShell>
  );
};
