'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, Check, Send } from 'lucide-react';
import { Cinzel, Great_Vibes } from 'next/font/google';
import { useState } from 'react';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
});

const TWINKLE_STARS = [
  { top: '8%', left: '12%', size: 'text-[16px]', delay: 0 },
  { top: '22%', left: '44%', size: 'text-[12px]', delay: 0.6 },
  { top: '5%', right: '18%', size: 'text-[18px]', delay: 1.1 },
  { bottom: '18%', left: '28%', size: 'text-[11px]', delay: 1.6 },
  { bottom: '12%', right: '10%', size: 'text-[14px]', delay: 0.3 },
];

type ErrorField = 'nama' | 'jumlah' | 'kehadiran' | null;

export default function RsvpMobile() {
  const [nama, setNama] = useState('');
  const [jumlah, setJumlah] = useState('-');
  const [kehadiran, setKehadiran] = useState<
    'Hadir' | 'Maaf, Tidak bisa hadir' | ''
  >('');
  const [errorField, setErrorField] = useState<ErrorField>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const clearError = () => {
    setErrorField(null);
    setErrorMsg('');
  };

  // Cek urutan 1: Nama wajib diisi dulu
  const checkNamaFirst = () => {
    if (!nama.trim()) {
      setErrorField('nama');
      setErrorMsg('Isi nama terlebih dahulu');
      return false;
    }
    return true;
  };

  // Cek urutan 2: Nama & Jumlah Tamu wajib diisi dulu sebelum Kehadiran
  const checkBeforeKehadiran = () => {
    if (!checkNamaFirst()) return false;
    if (jumlah === '-') {
      setErrorField('jumlah');
      setErrorMsg('Pilih jumlah tamu terlebih dahulu');
      return false;
    }
    return true;
  };

  const handleJumlahChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (!checkNamaFirst()) return;
    setJumlah(e.target.value);
    if (errorField === 'jumlah') clearError();
  };

  const handleKehadiranSelect = (opsi: 'Hadir' | 'Maaf, Tidak bisa hadir') => {
    if (!checkBeforeKehadiran()) return;
    setKehadiran(opsi);
    if (errorField === 'kehadiran') clearError();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!checkBeforeKehadiran()) return;
    if (!kehadiran) {
      setErrorField('kehadiran');
      setErrorMsg('Pilih konfirmasi kehadiran terlebih dahulu');
      return;
    }

    clearError();
    setShowSuccessPopup(true);
    setNama('');
    setJumlah('-');
    setKehadiran('');
  };

  const renderPopupAlert = (field: ErrorField) => (
    <AnimatePresence>
      {errorField === field && (
        <motion.div
          initial={{ opacity: 0, y: -4, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -4, scale: 0.96 }}
          transition={{ duration: 0.18 }}
          className="absolute left-0 top-full mt-1.5 z-20 flex items-center gap-1.5 rounded-md border border-amber-400 bg-amber-100 px-2.5 py-1.5 text-[11px] font-bold text-amber-900 shadow-md"
        >
          {/* Panah kecil di atas popup */}
          <span className="absolute -top-[5px] left-4 h-2 w-2 rotate-45 border-l border-t border-amber-400 bg-amber-100" />
          <AlertCircle className="h-3.5 w-3.5 shrink-0 text-amber-600" />
          <span>{errorMsg}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <section
      id="rsvp"
      className="relative z-10 w-full flex flex-col items-center px-6 pt-12 pb-10"
    >
      {/* CSS Glitter & Twinkle Sweep */}
      <style jsx>{`
        .fx-shimmer-glitter {
          color: transparent;
          background:
            radial-gradient(
              circle,
              rgba(255, 255, 255, 0.9) 0%,
              transparent 60%
            )
              20% 30% / 14px 14px no-repeat,
            radial-gradient(
              circle,
              rgba(255, 244, 179, 0.9) 0%,
              transparent 60%
            )
              75% 40% / 18px 18px no-repeat,
            linear-gradient(
              110deg,
              #5a601e 0%,
              #5a601e 35%,
              #c5a028 45%,
              #fff7c2 50%,
              #c5a028 55%,
              #5a601e 65%,
              #5a601e 100%
            )
              0 0 / 260% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          animation: fx-glitter-sweep 3s linear infinite;
        }

        @keyframes fx-glitter-sweep {
          0% {
            background-position:
              20% 30%,
              75% 40%,
              260% 0;
          }
          100% {
            background-position:
              20% 30%,
              75% 40%,
              -100% 0;
          }
        }
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-[330px] flex flex-col items-center space-y-5"
      >
        {/* JUDUL SECTION */}
        <div className="relative inline-block px-4 text-center">
          {TWINKLE_STARS.map((star, i) => (
            <motion.span
              key={i}
              animate={{
                opacity: [0, 1, 0],
                scale: [0.3, 1.25, 0.3],
                rotate: [0, 45, 90],
              }}
              transition={{
                duration: 1.6,
                repeat: Infinity,
                delay: star.delay,
                ease: 'easeInOut',
              }}
              style={{
                top: star.top,
                left: star.left,
                right: star.right,
                bottom: star.bottom,
              }}
              className={`absolute ${star.size} text-[#D4AF37] leading-none pointer-events-none select-none z-10`}
            >
              ✦
            </motion.span>
          ))}

          <p
            className={`${greatVibes.className} fx-shimmer-glitter text-[62px] leading-none py-1`}
          >
            Konfirmasi
          </p>
        </div>

        {/* KOTAK FORM RSVP (UJUNG SEDIKIT TUMPUL) */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="w-full bg-white/[0.92] backdrop-blur-[2px] rounded-xl px-5 py-6 shadow-sm border border-[#7E8432]/25 space-y-4"
        >
          {/* JUDUL & DESC DI DALAM KOTAK */}
          <div className="text-center space-y-1.5 pb-1">
            <h2
              className={`${cinzel.className} text-[24px] font-bold text-[#5A601E] tracking-[0.02em] leading-tight`}
            >
              RSVP
            </h2>
            <p className="text-[12.5px] font-bold text-[#4A5016] leading-relaxed">
              Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
              Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
            </p>
          </div>

          {/* 1. Nama */}
          <div className="relative space-y-1.5">
            <label className="block text-[12.5px] font-bold text-[#5A601E]">
              Nama <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={nama}
              onChange={(e) => {
                setNama(e.target.value);
                if (errorField === 'nama') clearError();
              }}
              placeholder="Masukkan nama Anda"
              className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-[13px] text-[#5A601E] placeholder:text-[#7E8432]/50 focus:outline-none focus:ring-1 ${
                errorField === 'nama'
                  ? 'border-amber-500 focus:border-amber-500 focus:ring-amber-400'
                  : 'border-[#7E8432]/30 focus:border-[#8D8D24] focus:ring-[#8D8D24]'
              }`}
            />
            {renderPopupAlert('nama')}
          </div>

          {/* 2. Jumlah Tamu ( Orang ) */}
          <div className="relative space-y-1.5">
            <label className="block text-[12.5px] font-bold text-[#5A601E]">
              Jumlah Tamu ( Orang ) <span className="text-red-500">*</span>
            </label>
            <select
              value={jumlah}
              onMouseDown={(e) => {
                if (!checkNamaFirst()) {
                  e.preventDefault();
                }
              }}
              onChange={handleJumlahChange}
              className={`w-full px-3.5 py-2.5 rounded-lg bg-white border text-[13px] text-[#5A601E] focus:outline-none focus:ring-1 ${
                errorField === 'jumlah'
                  ? 'border-amber-500 focus:border-amber-500 focus:ring-amber-400'
                  : 'border-[#7E8432]/30 focus:border-[#8D8D24] focus:ring-[#8D8D24]'
              }`}
            >
              <option value="-">-</option>
              <option value="1 Orang">1 Orang</option>
              <option value="2 Orang">2 Orang</option>
              <option value="Other">Other</option>
            </select>
            {renderPopupAlert('jumlah')}
          </div>

          {/* 3. Konfirmasi Kehadiran (Radio Box Biru saat dipilih) */}
          <div className="relative space-y-2">
            <label className="block text-[12.5px] font-bold text-[#5A601E]">
              Konfirmasi Kehadiran <span className="text-red-500">*</span>
            </label>
            <div className="flex flex-col gap-2">
              {(['Hadir', 'Maaf, Tidak bisa hadir'] as const).map((opsi) => {
                const isSelected = kehadiran === opsi;
                return (
                  <label
                    key={opsi}
                    onClick={(e) => {
                      e.preventDefault();
                      handleKehadiranSelect(opsi);
                    }}
                    className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border cursor-pointer transition-all text-[13px] ${
                      isSelected
                        ? 'border-blue-600 bg-blue-50/70 text-blue-700 font-bold'
                        : errorField === 'kehadiran'
                          ? 'border-amber-400 bg-white text-[#5A601E] font-medium'
                          : 'border-[#7E8432]/30 bg-white text-[#5A601E] font-medium'
                    }`}
                  >
                    <input
                      type="radio"
                      name="kehadiran"
                      value={opsi}
                      checked={isSelected}
                      onChange={() => {}}
                      className="w-4 h-4 accent-blue-600 cursor-pointer"
                    />
                    <span>{opsi}</span>
                  </label>
                );
              })}
            </div>
            {renderPopupAlert('kehadiran')}
          </div>

          {/* Tombol Submit */}
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#8D8D24] text-white text-[13px] font-bold tracking-wide shadow-sm active:scale-[0.98] transition-transform"
          >
            <Send className="w-3.5 h-3.5" />
            Submit
          </button>
        </form>
      </motion.div>
      
      {/* ========== POPUP SUKSES SUBMIT (GAYA BOOTSTRAP / NICEADMIN - HIJAU LEBIH TERANG) ========== */}
      <AnimatePresence>
        {showSuccessPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSuccessPopup(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[320px] rounded-lg bg-white px-6 py-7 text-center shadow-lg space-y-4"
            >
              {/* Ikon Centang Hijau Cerah */}
              <motion.div
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#22c55e]/30 bg-[#22c55e]/15 text-[#22c55e]"
              >
                <Check className="h-9 w-9 stroke-[2.5]" />
              </motion.div>

              <div className="space-y-2">
                <h3 className="text-[20px] font-semibold text-[#212529]">
                  Berhasil Terkirim!
                </h3>
                <p className="text-[13.5px] text-[#6c757d] leading-relaxed">
                  Terima kasih banyak atas konfirmasi kehadiran serta waktu yang
                  telah Bapak/Ibu/Saudara/i luangkan. Kami sangat menantikan
                  kehadiran dan doa restu Anda di hari bahagia kami.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowSuccessPopup(false)}
                className="mt-1 inline-flex w-full justify-center rounded-md bg-[#22c55e] px-5 py-2.5 text-[14px] font-medium text-white shadow-sm hover:bg-[#16a34a] active:scale-[0.98] transition-all"
              >
                OK
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}