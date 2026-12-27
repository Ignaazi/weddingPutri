'use client';

import { motion } from 'framer-motion';
import { Cinzel } from 'next/font/google';
import Image from 'next/image';
import AcaraMobile from './AcaraMobile';
import GaleryMobile from './GaleryMobile';
import NavbarMobile from './NavbarMobile';
import PembukaMobile from './PembukaMobile';
import RsvpMobile from './RsvpMobile';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
});

interface WalimatulMobileProps {
  isOpen: boolean;
}

export default function WalimatulMobile({ isOpen }: WalimatulMobileProps) {
  if (!isOpen) return null;

  return (
    <div className="relative min-h-screen w-full bg-[#F4F3EE] text-[#5A601E] overflow-x-hidden">
      {/* BACKGROUND FIXED (bg-all.jpg DIAM) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Image
          src="/bg-all.jpg"
          alt="Background Walimatul Mobile"
          fill
          sizes="100vw"
          className="object-cover object-bottom"
          priority
        />
      </div>

      {/* KONTEN SCROLLABLE */}
      <main className="relative z-10 w-full flex flex-col items-center pb-28">
        
        {/* SECTION 1: WALIMATUL */}
        <section
          id="walimatul"
          className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
            <Image
              src="/bgmb-atas-walimatul.png"
              alt="Bingkai Atas Walimatul"
              fill
              sizes="100vw"
              className="object-cover object-top -translate-y-8"
              priority
            />
            <Image
              src="/bgmb-bawah-walimatul.png"
              alt="Bingkai Bawah Walimatul"
              fill
              sizes="100vw"
              className="object-cover object-bottom translate-y-6"
              priority
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 w-full max-w-[215px] flex flex-col items-center space-y-3 px-4 pt-28 pb-16 text-center"
          >
            <p className="text-[11px] leading-[1.65] font-medium text-[#6F7529] text-balance drop-shadow-[0_1px_6px_rgba(255,255,255,0.95)]">
              &ldquo;Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia
              menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar
              kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan
              di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian
              itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum
              yang berpikir.&rdquo;
            </p>

            <div className="w-8 h-px bg-[#7E8432]/40" />

            <p
              className={`${cinzel.className} text-[10px] font-semibold tracking-[0.2em] text-[#5A601E] drop-shadow-[0_1px_6px_rgba(255,255,255,0.95)]`}
            >
              QS. Ar-Rum : 21
            </p>
          </motion.div>
        </section>

        {/* SECTION 2: PEMBUKA (Assalamu'alaikum & Foto Mempelai) */}
        <div id="mempelai" className="w-full">
          <PembukaMobile />
        </div>

        {/* SECTION 3: ACARA (Akad & Resepsi) */}
        <div id="acara" className="w-full">
          <AcaraMobile />
        </div>

        {/* SECTION 4: RSVP & UCAPAN */}
        <div id="rsvp" className="w-full -mt-10">
          <RsvpMobile />
        </div>

        {/* SECTION 5: GALERI FOTO */}
        <div id="galeri" className="w-full">
          <GaleryMobile />
        </div>

      </main>

      {/* NAVBAR MENGAPUNG */}
      <NavbarMobile audioSrc="/music/romantis.mp3" />
    </div>
  );
}