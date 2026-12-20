'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

function KubahArch({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 330 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-full h-auto block ${className}`}
      preserveAspectRatio="none"
    >
      <path
        d="M0 120V110C0 84 20 64 46 64C51 64 56 65 60 66C68 41 91 24 118 24C121 24 125 24 128 25C136 10 150 0 165 0C180 0 194 10 202 25C205 24 209 24 212 24C239 24 262 41 270 66C274 65 279 64 284 64C310 64 330 84 330 110V120H0Z"
        fill="rgba(255, 255, 255, 0.92)"
      />
    </svg>
  );
}

export default function PembukaMobile() {
  return (
    <section className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-6 pt-20 pb-12 overflow-hidden">
      {/* ========== CARD KUBAH UTAMA (z-10, DI DEPAN) ========== */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-[330px] flex flex-col items-center mb-36"
      >
        {/* SHAPE KUBAH BERUNDAK ATAS */}
        <KubahArch className="-mb-px" />

        {/* BADAN CARD */}
        <div className="w-full bg-white/[0.92] px-6 pt-4 pb-8 text-center flex flex-col items-center">
          <h2 className="text-[15px] font-semibold tracking-wide text-[#6F7529] leading-snug mb-5">
            Assalamu&apos;alaikum
            <br />
            Warahmatullahi Wabarakatuh
          </h2>

          <p className="text-[13px] leading-[1.85] font-medium text-[#7E8432]">
            Dengan memohon Rahmat dan Ridho Allah Subhanahu Wa Ta&apos;ala kami
            bermaksud untuk mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara
            pernikahan kami:
          </p>

          {/* FOTO MEMPELAI DENGAN FrameFoto.png */}
          <div className="w-full mt-10 space-y-6 flex flex-col items-center">
            {/* Mempelai Pria */}
            <div className="flex flex-col items-center space-y-3">
              <div className="relative w-[260px] h-[320px] flex items-center justify-center">
                <div className="relative z-0 w-[66%] h-[68%] rounded-full overflow-hidden bg-[#7a7473]">
                  <Image
                    src="/PembukaCowo.png"
                    alt="Foto Mempelai Pria Azzakir"
                    fill
                    sizes="220px"
                    className="object-cover object-center scale-[1.75] origin-[50%_70%]"
                    priority
                  />
                </div>
                <Image
                  src="/FrameFoto.png"
                  alt="Frame Foto Mempelai Pria"
                  fill
                  sizes="260px"
                  className="object-contain pointer-events-none z-10"
                />
              </div>

              <div className="space-y-1">
                <p className="text-base font-semibold text-[#6F7529]">Azzakir</p>
                <p className="text-[12px] leading-relaxed text-[#7E8432]">
                  Putra Bapak &amp; Ibu :
                </p>
              </div>
            </div>

            <span className="block text-2xl font-serif text-[#7E8432]">&amp;</span>

            {/* Mempelai Wanita */}
            <div className="flex flex-col items-center space-y-3">
              <div className="relative w-[260px] h-[320px] flex items-center justify-center">
                <div className="relative z-0 w-[66%] h-[68%] rounded-full overflow-hidden bg-[#7a7473]">
                  <Image
                    src="/PembukaCewe.png"
                    alt="Foto Mempelai Wanita Putri"
                    fill
                    sizes="220px"
                    className="object-cover object-center scale-[1.75] origin-[50%_70%]"
                    priority
                  />
                </div>
                <Image
                  src="/FrameFoto.png"
                  alt="Frame Foto Mempelai Wanita"
                  fill
                  sizes="260px"
                  className="object-contain pointer-events-none z-10"
                />
              </div>

              <div className="space-y-1">
                <p className="text-base font-semibold text-[#6F7529]">Putri</p>
                <p className="text-[12px] leading-relaxed text-[#7E8432]">
                  Putri Bapak &amp; Ibu :
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* SHAPE KUBAH BERUNDAK BAWAH */}
        <KubahArch className="rotate-180 -mt-px" />
      </motion.div>

    {/* ========== ORNAMEN PENUTUP BAWAH (bgmb-bawah-pembuka.png) ========== */}
<div className="absolute bottom-10 left-0 right-0 z-0 pointer-events-none w-full">
  <Image
    src="/bgmb-bawah-pembuka.png"
    alt="Ornamen Bawah Pembuka"
    width={750}
    height={1334}
    className="w-full h-auto object-contain object-bottom"
  />
</div>
    </section>
  );
}