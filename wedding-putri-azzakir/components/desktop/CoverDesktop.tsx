'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { MailOpen } from 'lucide-react';
import { Cinzel, Great_Vibes } from 'next/font/google';
import Image from 'next/image';

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
});

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

interface CoverDesktopProps {
  isOpen: boolean;
  onOpen: () => void;
  guestName?: string;
}

export default function CoverDesktop({ isOpen, onOpen, guestName }: CoverDesktopProps) {
  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-between px-10 py-10 bg-[#F4F3EE] text-center overflow-hidden"
        >
          {/* BACKGROUND BARU DESKTOP */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/bg-jawa.png"
              alt="Background Jawa Desktop"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
          </div>

          {/* SPACER ATAS */}
          <div className="relative z-10 h-16 md:h-20" />

          {/* KONTEN TENGAH: "The Wedding of" + NAMA MEMPELAI */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative z-10 w-full max-w-2xl mx-auto -mt-8"
          >
            <p
              className={`${greatVibes.className} text-[#7E8432] text-7xl md:text-8xl leading-[0.82] drop-shadow-xs`}
            >
              The
              <br />
              Wedding of
            </p>

            <h1
              className={`${cinzel.className} mt-3 text-[#6F7529] text-2xl md:text-3xl font-normal tracking-[0.18em] uppercase`}
            >
              Azzakir &amp; Putri
            </h1>
          </motion.div>

          {/* KONTEN BAWAH: KOTAK PUTIH SEMI-TRANSPARAN & TOMBOL ESTETIK */}
          <div className="relative z-10 w-full max-w-sm mx-auto pb-4 flex flex-col items-center space-y-5">
            {/* Kotak Putih Bersih Semi-Transparan (tanpa blur, border, atau shadow) */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="w-full rounded-[40px] py-6 px-8 bg-white/80"
            >
              <p className="text-sm text-[#7E8432] font-normal leading-relaxed">
                Kepada Yth.
                <br />
                Bapak/ Ibu/ Saudara/ i
              </p>

              <p
                className={`${cinzel.className} text-2xl font-normal text-[#7E8432] mt-3`}
              >
                {guestName || 'Nama Tamu'}
              </p>
            </motion.div>

            {/* Tombol Buka Undangan Estetik */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="w-full flex justify-center"
            >
              <button
                onClick={onOpen}
                className="group relative cursor-pointer px-10 py-3.5 flex items-center justify-center gap-3 bg-gradient-to-r from-[#6B7127] via-[#7E8432] to-[#6B7127] text-[#FAF9F5] rounded-full border border-[#EAE6C8]/60 ring-1 ring-[#6F7529]/30 ring-offset-2 ring-offset-white/30 shadow-[0_10px_24px_rgba(90,96,30,0.28)] transition-all duration-300 hover:scale-[1.03] active:scale-95"
              >
                <MailOpen className="w-4 h-4 text-[#F4F0D0] transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span className="text-xs font-semibold tracking-[0.25em] uppercase">
                  Buka Undangan
                </span>
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}