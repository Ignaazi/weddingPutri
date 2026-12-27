'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Cinzel, Great_Vibes } from 'next/font/google';
import Image from 'next/image';
import { useState } from 'react';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
});

interface GaleryPhoto {
  id: number;
  src: string;
  alt: string;
}

const GALERY_PHOTOS: GaleryPhoto[] = [
  { id: 1, src: '/galery1.png', alt: 'Galeri Foto 1' },
  { id: 2, src: '/galery2.png', alt: 'Galeri Foto 2' },
  { id: 3, src: '/galery3.png', alt: 'Galeri Foto 3' },
  { id: 4, src: '/galery4.png', alt: 'Galeri Foto 4' },
  { id: 5, src: '/galery5.png', alt: 'Galeri Foto 5' },
  { id: 6, src: '/galery6.png', alt: 'Galeri Foto 6' },
  { id: 7, src: '/galery7.png', alt: 'Galeri Foto 7' },
  { id: 8, src: '/galery8.png', alt: 'Galeri Foto 8' },
  { id: 9, src: '/galery9.png', alt: 'Galeri Foto 9' },
  { id: 10, src: '/galery10.png', alt: 'Galeri Foto 10' },
  { id: 11, src: '/galery11.png', alt: 'Galeri Foto 11' },
  { id: 12, src: '/galery12.png', alt: 'Galeri Foto 12' },
];

const TWINKLE_STARS = [
  { top: '8%', left: '12%', size: 'text-[16px]', delay: 0 },
  { top: '22%', left: '44%', size: 'text-[12px]', delay: 0.6 },
  { top: '5%', right: '18%', size: 'text-[18px]', delay: 1.1 },
  { bottom: '18%', left: '28%', size: 'text-[11px]', delay: 1.6 },
  { bottom: '12%', right: '10%', size: 'text-[14px]', delay: 0.3 },
];

export default function GaleryMobile() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex(
      selectedIndex === 0 ? GALERY_PHOTOS.length - 1 : selectedIndex - 1
    );
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex(
      selectedIndex === GALERY_PHOTOS.length - 1 ? 0 : selectedIndex + 1
    );
  };

  return (
    <section
      id="galeri"
      className="relative z-10 w-full flex flex-col items-center px-2.5 pt-4 pb-28 overflow-x-hidden"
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

      <div className="w-full max-w-[440px] flex flex-col items-center space-y-5">
        {/* JUDUL SECTION: OUR MOMENTS (GLITTER + BINTANG 4-SUDUT BERKELIP) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-1"
        >
          <div className="relative inline-block px-4">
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
              className={`${greatVibes.className} fx-shimmer-glitter text-[58px] leading-none py-1`}
            >
              Our Moments
            </p>
          </div>

          <h2
            className={`${cinzel.className} text-[32px] font-bold text-[#5A601E] tracking-[0.06em] leading-tight`}
          >
            Galeri Foto
          </h2>
        </motion.div>

        {/* GRID FOTO 2 KOLOM GEDE & PANJANG (PORTRAIT 3:4) */}
        <div className="grid grid-cols-2 gap-2 w-full">
          {GALERY_PHOTOS.map((photo, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.button
                key={photo.id}
                type="button"
                initial={{
                  opacity: 0,
                  x: isLeft ? -35 : 35,
                  y: 25,
                  scale: 0.85,
                }}
                whileInView={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                }}
                whileTap={{ scale: 0.96 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 2) * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() => setSelectedIndex(index)}
                className="group relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#EAE8DF] shadow-sm focus:outline-none"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 220px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* ========== LIGHTBOX FULLSCREEN PREVIEW ========== */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Tutup foto"
              className="absolute top-5 right-5 p-2 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Foto sebelumnya"
              className="absolute left-3 p-2 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors z-10"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={GALERY_PHOTOS[selectedIndex].id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[380px] h-[78vh]"
            >
              <Image
                src={GALERY_PHOTOS[selectedIndex].src}
                alt={GALERY_PHOTOS[selectedIndex].alt}
                fill
                sizes="100vw"
                className="object-contain rounded-lg"
              />
              <p className="absolute -bottom-7 left-0 right-0 text-center text-[12px] text-white/80 tracking-wider">
                {selectedIndex + 1} / {GALERY_PHOTOS.length}
              </p>
            </motion.div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Foto berikutnya"
              className="absolute right-3 p-2 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors z-10"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}