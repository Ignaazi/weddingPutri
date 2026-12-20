'use client';

import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { Cinzel, Great_Vibes } from 'next/font/google';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
});

const photos = [
  { src: '/PembukaCowo.png', alt: 'Mempelai Pria Azzakir' },
  { src: '/PembukaCewe.png', alt: 'Mempelai Wanita Putri' },
];

// Ubah target tanggal acara di sini (format: YYYY-MM-DDTHH:mm:ss)
const TARGET_DATE = new Date('2026-12-30T07:30:00+07:00').getTime();

export default function AcaraMobile() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Switch otomatis foto cowo & cewe setiap 3.5 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % photos.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  // Countdown otomatis setiap 1 detik
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = TARGET_DATE - now;

      if (distance <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <section
      id="acara"
      className="relative z-10 min-h-screen w-full flex flex-col items-center pt-16 pb-32 overflow-hidden"
    >
      {/* ========== 1. FRAME FOTO PNG + SWITCH + BUNGA GERAK ========== */}
      <div className="relative w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 w-[300px] h-[380px] flex items-center justify-center mt-2"
        >
          {/* Lubang oval dalam frame: langsung crossfade foto tanpa warna hijau */}
          <div className="relative z-0 w-[64%] h-[66%] rounded-full overflow-hidden">
            {photos.map((photo, index) => (
              <motion.div
                key={photo.src}
                initial={false}
                animate={{
                  opacity: currentIndex === index ? 1 : 0,
                  scale: currentIndex === index ? 1 : 1.05,
                }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
                className="absolute inset-0 w-full h-full"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="240px"
                  className="object-cover object-center scale-[1.75] origin-[50%_70%]"
                  priority
                />
              </motion.div>
            ))}
          </div>

          {/* Bingkai FrameFoto.png */}
          <Image
            src="/FrameFoto.png"
            alt="Bingkai Foto Acara"
            fill
            sizes="300px"
            className="object-contain pointer-events-none z-10"
            priority
          />

          {/* Teks Nama Mempelai di Tengah Frame */}
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none text-center mt-6">
            <span
              className={`${greatVibes.className} text-4xl text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] leading-[0.85]`}
            >
              Azzakir
            </span>
            <span
              className={`${greatVibes.className} text-4xl text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] leading-[0.95] ml-4`}
            >
              Putri
            </span>
          </div>
        </motion.div>

        {/* Bunga Bawah (bgmb-atas-acara.png) menimpa bawah frame & tetap gerak */}
        <div className="absolute top-[255px] left-0 right-0 z-20 pointer-events-none select-none w-full">
          <Image
            src="/bgmb-atas-acara.png"
            alt=""
            width={750}
            height={800}
            className="w-full h-auto opacity-0"
            priority
          />

          {/* Ornamen Tengah */}
          <motion.div
            animate={{ scale: [1, 1.03, 1], opacity: [0.95, 1, 0.95] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 origin-top"
            style={{ clipPath: 'inset(0 26% 0 26%)' }}
          >
            <Image
              src="/bgmb-atas-acara.png"
              alt="Ornamen Tengah"
              fill
              sizes="100vw"
              className="object-contain object-top"
              priority
            />
          </motion.div>

          {/* Bunga Kiri - Goyang lembut */}
          <motion.div
            animate={{ rotate: [0, 1.8, -0.8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 origin-[0%_10%]"
            style={{ clipPath: 'inset(0 65% 0 0)' }}
          >
            <Image
              src="/bgmb-atas-acara.png"
              alt="Bunga Kiri"
              fill
              sizes="100vw"
              className="object-contain object-top"
              priority
            />
          </motion.div>

          {/* Bunga Kanan - Goyang lembut berlawanan */}
          <motion.div
            animate={{ rotate: [0, -1.8, 0.8, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 origin-[100%_10%]"
            style={{ clipPath: 'inset(0 0 0 65%)' }}
          >
            <Image
              src="/bgmb-atas-acara.png"
              alt="Bunga Kanan"
              fill
              sizes="100vw"
              className="object-contain object-top"
              priority
            />
          </motion.div>
        </div>
      </div>

      {/* ========== 2. TANGGAL BESAR + SAVE THE DATE + COUNTDOWN ========== */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-[340px] flex flex-col items-center text-center mt-48 px-4"
      >
        {/* Tanggal Besar */}
        <div
          className={`${cinzel.className} text-[#8A8E2B] tracking-wide drop-shadow-[0_1px_6px_rgba(255,255,255,0.85)]`}
        >
          <p className="text-[54px] font-normal leading-none">30</p>
          <p className="text-[48px] font-normal leading-[1.05] tracking-[0.12em]">
            DES
          </p>
          <p className="text-[46px] font-normal leading-none tracking-[0.08em]">
            2026
          </p>
        </div>

        {/* SAVE the DATE */}
        <div className="flex items-center justify-center gap-2 mt-4 text-[#8A8E2B] drop-shadow-[0_1px_6px_rgba(255,255,255,0.85)]">
          <span className={`${cinzel.className} text-[20px] tracking-[0.15em]`}>
            SAVE
          </span>
          <span className={`${greatVibes.className} text-[44px] leading-none px-1 -mt-2`}>
            the
          </span>
          <span className={`${cinzel.className} text-[20px] tracking-[0.15em]`}>
            DATE
          </span>
        </div>

        {/* 4 Lingkaran Countdown */}
        <div className="grid grid-cols-4 gap-3 mt-8 w-full max-w-[300px]">
          {[
            { value: pad(timeLeft.days), label: 'Hari' },
            { value: pad(timeLeft.hours), label: 'Jam' },
            { value: pad(timeLeft.minutes), label: 'Menit' },
            { value: pad(timeLeft.seconds), label: 'Detik' },
          ].map((item) => (
            <div
              key={item.label}
              className="aspect-square rounded-full bg-[#8D8D24] text-white flex flex-col items-center justify-center shadow-sm"
            >
              <span className="text-[18px] font-semibold leading-none tabular-nums">
                {item.value}
              </span>
              <span className="text-[11px] mt-1 font-normal opacity-95">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* ========== 3. AKAD NIKAH & RESEPSI (TANPA CARD, LANGSUNG DI ATAS BG) ========== */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-[330px] flex flex-col items-center text-center px-6 mt-14 space-y-12"
      >
        {/* Akad Nikah */}
        <div className="space-y-2.5 drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)]">
          <h3 className={`${cinzel.className} text-[32px] font-normal text-[#8A8E2B]`}>
            Akad Nikah
          </h3>
          <p className="text-[14px] font-medium text-[#5A601E]">
            Rabu, 30 Desember 2026
          </p>
          <p className="text-[14px] font-medium text-[#5A601E]">07.30 WIB</p>

          <div className="pt-2 space-y-1">
            <p className="text-[14px] font-semibold text-[#5A601E]">
              Nama Gedung / Masjid
            </p>
            <p className="text-[12px] leading-relaxed text-[#5A601E]/90">
              Jl. Alamat Lengkap Lokasi Acara,
              <br />
              Kecamatan, Kota / Kabupaten
            </p>
          </div>

          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 mt-3 px-5 py-2 rounded-full bg-[#8D8D24] text-white text-[12px] font-medium tracking-wide shadow-sm active:scale-95 transition-transform"
          >
            <MapPin className="w-3.5 h-3.5" />
            Lihat Lokasi
          </a>
        </div>

        {/* Resepsi */}
        <div className="space-y-2.5 drop-shadow-[0_1px_8px_rgba(255,255,255,0.9)]">
          <h3 className={`${cinzel.className} text-[32px] font-normal text-[#8A8E2B]`}>
            Resepsi
          </h3>
          <p className="text-[14px] font-medium text-[#5A601E]">
            Rabu, 30 Desember 2026
          </p>
          <p className="text-[14px] font-medium text-[#5A601E]">
            11.00 - 15.00 WIB
          </p>

          <div className="pt-2 space-y-1">
            <p className="text-[14px] font-semibold text-[#5A601E]">
              Nama Gedung / Pendopo
            </p>
            <p className="text-[12px] leading-relaxed text-[#5A601E]/90">
              Jl. Alamat Lengkap Lokasi Resepsi,
              <br />
              Kecamatan, Kota / Kabupaten
            </p>
          </div>

          <a
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 mt-3 px-5 py-2 rounded-full bg-[#8D8D24] text-white text-[12px] font-medium tracking-wide shadow-sm active:scale-95 transition-transform"
          >
            <MapPin className="w-3.5 h-3.5" />
            Lihat Lokasi
          </a>
        </div>
      </motion.div>
    </section>
  );
}