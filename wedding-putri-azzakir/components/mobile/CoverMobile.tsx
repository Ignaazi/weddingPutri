'use client';

import { motion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { Cinzel, Great_Vibes } from 'next/font/google';
import Image from 'next/image';

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const TWINKLE_STARS = [
  { top: '4%', left: '6%', size: 'text-[15px]', delay: 0 },
  { top: '18%', right: '4%', size: 'text-[13px]', delay: 0.6 },
  { bottom: '20%', left: '10%', size: 'text-[12px]', delay: 1.1 },
  { bottom: '10%', right: '8%', size: 'text-[14px]', delay: 0.4 },
];

interface CoverMobileProps {
  isOpen: boolean;
  onOpen: () => void;
  guestName?: string;
}

export default function CoverMobile({
  isOpen,
  onOpen,
  guestName,
}: CoverMobileProps) {
  return (
    <section
      id="cover"
      className="relative min-h-screen w-full z-30 flex flex-col items-center justify-between px-6 py-8 bg-[#F4F3EE] text-center overflow-hidden"
    >
      {/* CSS Glitter & Twinkle Sweep */}
      <style jsx>{`
        .fx-shimmer-glitter {
          color: transparent;
          background:
            radial-gradient(
              circle,
              rgba(255, 240, 170, 0.7) 0%,
              transparent 60%
            )
              20% 30% / 14px 14px no-repeat,
            radial-gradient(
              circle,
              rgba(212, 175, 55, 0.7) 0%,
              transparent 60%
            )
              75% 40% / 18px 18px no-repeat,
            linear-gradient(
              110deg,
              #5a601e 0%,
              #5a601e 35%,
              #a8861e 45%,
              #d4af37 50%,
              #a8861e 55%,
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

      {/* BACKGROUND BARU MOBILE */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/bg-jawa-mobile.png"
          alt="Background Jawa Mobile"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
      </div>

      {/* SPACER ATAS */}
      <div className="relative z-10 h-20 sm:h-24" />

      {/* KONTEN TENGAH: "The / Wedding of" + NAMA MEMPELAI */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="relative z-10 w-full max-w-full mx-auto -mt-10"
      >
        <div className="relative inline-block px-5 pt-1 pb-2">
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
            className={`${greatVibes.className} fx-shimmer-glitter text-[54px] font-bold leading-[0.98] px-6 pt-2 pb-1 whitespace-nowrap drop-shadow-[0_1px_6px_rgba(255,255,255,0.85)]`}
          >
            The
            <br />
            Wedding of
          </p>
        </div>

        <h1
          className={`${cinzel.className} -mt-3 text-[#5A601E] text-2xl sm:text-[26px] font-bold tracking-[0.14em] uppercase`}
        >
          Azzakir &amp; Putri
        </h1>
      </motion.div>

      {/* KONTEN BAWAH: KOTAK PUTIH & TOMBOL */}
      <div className="relative z-10 w-full max-w-[270px] mx-auto pb-5 flex flex-col items-center space-y-5">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="w-full rounded-xl py-4 px-5 bg-white/88 border border-[#7E8432]/30 shadow-sm"
        >
          <p className="text-[14px] text-[#5A601E] font-bold leading-snug">
            Kepada Yth.
            <br />
            Bapak/ Ibu/ Saudara/ i
          </p>

          <p
            className={`${cinzel.className} text-xl font-bold text-[#5A601E] mt-2 leading-tight`}
          >
            {guestName || 'Nama Tamu'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="w-full flex justify-center"
        >
          <button
            onClick={onOpen}
            className="group relative cursor-pointer px-9 py-3.5 flex items-center justify-center gap-2.5 bg-gradient-to-r from-[#6B7127] via-[#7E8432] to-[#6B7127] text-[#FAF9F5] rounded-full border border-[#EAE6C8]/60 ring-1 ring-[#6F7529]/30 ring-offset-2 ring-offset-white/30 shadow-[0_10px_24px_rgba(90,96,30,0.28)] transition-all duration-300 hover:scale-[1.03] active:scale-95"
          >
            <MailOpen className="w-4 h-4 text-[#F4F0D0] transition-transform duration-300 group-hover:-translate-y-0.5" />
            <span className="text-[12px] font-bold tracking-[0.2em] uppercase">
              {isOpen ? 'Scroll ke Bawah' : 'Buka Undangan'}
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}