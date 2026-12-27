'use client';

import { motion } from 'framer-motion';
import { CalendarDays, Clock, Hourglass, MapPin, Timer } from 'lucide-react';
import { Cinzel, Great_Vibes } from 'next/font/google';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
});

const photos = [
  { src: '/PembukaCowo.png', alt: 'Mempelai Pria Azzakir' },
  { src: '/PembukaCewe.png', alt: 'Mempelai Wanita Putri' },
];

const TWINKLE_STARS = [
  { top: '8%', left: '10%', size: 'text-[15px]', delay: 0 },
  { top: '20%', right: '10%', size: 'text-[13px]', delay: 0.6 },
  { bottom: '18%', left: '16%', size: 'text-[12px]', delay: 1.1 },
  { bottom: '10%', right: '14%', size: 'text-[14px]', delay: 0.4 },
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
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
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
      className="relative z-10 w-full flex flex-col items-center pt-16 pb-12 overflow-hidden"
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
              className={`${greatVibes.className} text-4xl text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] leading-[0.85]`}
            >
             &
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

      {/* ========== 2. TANGGAL BESAR + SAVE THE DATE + COUNTDOWN + LOKASI & MAPS ========== */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full flex flex-col items-center text-center mt-48 px-6"
      >
        {/* Tanggal Besar + Blink Glitter */}
        <div className="relative inline-block px-6 py-1">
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

          <div
            className={`${cinzel.className} fx-shimmer-glitter font-bold tracking-wide`}
          >
            <p className="text-[58px] leading-none">30</p>
            <p className="text-[50px] leading-[1.05] tracking-[0.12em]">DES</p>
            <p className="text-[48px] leading-none tracking-[0.08em]">2026</p>
          </div>
        </div>

        {/* Save the Date (Satu Baris, Great Vibes, Tanpa Blink) */}
        <div className="mt-5 drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]">
          <p
            className={`${greatVibes.className} text-[46px] leading-none text-[#5A601E] whitespace-nowrap`}
          >
            Save the Date
          </p>
        </div>

        {/* 4 Kotak Countdown dengan Icon SVG Lebih Besar */}
        <div className="grid grid-cols-4 gap-2.5 mt-6 w-full max-w-[330px]">
          {[
            { value: pad(timeLeft.days), label: 'Hari', Icon: CalendarDays },
            { value: pad(timeLeft.hours), label: 'Jam', Icon: Clock },
            { value: pad(timeLeft.minutes), label: 'Menit', Icon: Hourglass },
            { value: pad(timeLeft.seconds), label: 'Detik', Icon: Timer },
          ].map(({ value, label, Icon }) => (
            <div
              key={label}
              className="rounded-xl bg-[#8D8D24] text-white py-3.5 px-1.5 flex flex-col items-center justify-center shadow-sm border border-[#7E8432]/30"
            >
              <Icon className="w-6 h-6 mb-1.5 opacity-95" />
              <span className="text-[20px] font-bold leading-none tabular-nums">
                {value}
              </span>
              <span className="text-[10.5px] mt-1 font-medium opacity-95">
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* KOTAK GRID LOKASI + JADWAL AKAD & RESEPSI + EMBED GOOGLE MAPS (SELEBAR RSVP) */}
        <div className="w-full max-w-[330px] mt-8 rounded-xl bg-white/[0.95] backdrop-blur-[2px] border border-[#7E8432]/25 px-5 py-6 shadow-md space-y-4">
          {/* Header Lokasi (Tanpa Icon, Rapat & Bold) */}
          <div className="text-center space-y-0.5">
            <h3
              className={`${cinzel.className} text-[19px] font-bold text-[#5A601E] leading-tight tracking-wide`}
            >
              Lokasi Acara
            </h3>
            <p className="text-[15.5px] font-bold text-[#4A5016] leading-tight">
              Restaurant Lebak Sari Indah
            </p>
          </div>

          {/* Info Waktu Akad & Resepsi */}
          <div className="flex flex-col gap-2.5 text-left">
            {/* Akad Nikah */}
            <div className="rounded-xl bg-[#8D8D24]/10 border border-[#7E8432]/25 px-4 py-3 space-y-1.5">
              <p
                className={`${cinzel.className} text-[15px] font-bold text-[#5A601E] leading-tight`}
              >
                Akad Nikah
              </p>
              <div className="space-y-1 text-[13px] font-bold text-[#4A5016] leading-tight">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 shrink-0 text-[#8D8D24]" />
                  <span>Rabu, 30 Desember 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 shrink-0 text-[#8D8D24]" />
                  <span>07.30 WIB</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 shrink-0 text-[#8D8D24]" />
                  <span>Restaurant Lebak Sari Indah</span>
                </div>
              </div>
            </div>

            {/* Resepsi */}
            <div className="rounded-xl bg-[#8D8D24]/10 border border-[#7E8432]/25 px-4 py-3 space-y-1.5">
              <p
                className={`${cinzel.className} text-[15px] font-bold text-[#5A601E] leading-tight`}
              >
                Resepsi
              </p>
              <div className="space-y-1 text-[13px] font-bold text-[#4A5016] leading-tight">
                <div className="flex items-center gap-2">
                  <CalendarDays className="w-4 h-4 shrink-0 text-[#8D8D24]" />
                  <span>Rabu, 30 Desember 2026</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 shrink-0 text-[#8D8D24]" />
                  <span>11.00 - 15.00 WIB</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 shrink-0 text-[#8D8D24]" />
                  <span>Restaurant Lebak Sari Indah</span>
                </div>
              </div>
            </div>
          </div>

          {/* Embed Google Maps */}
          <div className="w-full h-[290px] rounded-xl overflow-hidden border border-[#7E8432]/25 shadow-inner">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3712.449719645935!2d107.2730526!3d-6.335195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e699d90a9c50cab%3A0xc4d3b2ffc14a6a8c!2sRestaurant%20Lebak%20Sari%20Indah!5e1!3m2!1sen!2sid!4v1798380296377!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Lokasi Restaurant Lebak Sari Indah"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}