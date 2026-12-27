'use client';

import { motion } from 'framer-motion';
import { Cinzel, Great_Vibes } from 'next/font/google';
import Image from 'next/image';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const greatVibes = Great_Vibes({
  subsets: ['latin'],
  weight: ['400'],
});

const TWINKLE_STARS = [
  { top: '-10%', left: '5%', size: 'text-[14px]', delay: 0 },
  { top: '15%', right: '2%', size: 'text-[12px]', delay: 0.5 },
  { bottom: '5%', left: '15%', size: 'text-[11px]', delay: 1.0 },
  { bottom: '15%', right: '12%', size: 'text-[13px]', delay: 0.3 },
];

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
        fill="rgba(255, 255, 255, 0.94)"
      />
    </svg>
  );
}

// Torsos male female (Putra dari : / Putri dari :)
function CoupleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g>
        <path d="M90.937,63.235c-0.185-1.43-0.998-2.653-2.166-3.218l-15.023-7.167l-6.353-3.03c2.775-1.747,5.028-4.445,6.503-7.695 c1.169-2.581,1.866-5.502,1.866-8.625c0-1.753-0.278-3.416-0.666-5.023c-1.89-7.782-7.968-13.515-15.263-13.515h0h0 c-6.494,0-12.011,4.557-14.48,11.047c-0.253,0.664-0.484,1.341-0.67,2.043c-0.347,1.3-0.613,2.64-0.725,4.035 c-0.037,0.465-0.057,0.936-0.057,1.413c0,0.415,0.012,0.826,0.036,1.234c0.166,2.852,0.904,5.515,2.056,7.87 c1.523,3.121,3.78,5.695,6.527,7.35l-6.084,2.833l-15.51,7.223c-1.011,0.474-1.761,1.447-2.074,2.62 c-0.104,0.391-0.159,0.804-0.159,1.229v14.45v2.593c0,2.284,1.591,4.136,3.557,4.136H87.42c1.965,0,3.557-1.852,3.557-4.136 v-2.593v-14.45C90.977,63.648,90.964,63.439,90.937,63.235z" />
        <path d="M39.227,50.335l2.85-1.452c-3.165-4.206-5.065-9.555-5.065-15.383c0-4.041,0.917-7.85,2.531-11.21 c-1.566-0.772-3.238-1.212-4.983-1.212c-8.365,0-15.186,9.612-15.544,21.665H19v5.119c0,1.074,0.871,1.945,1.945,1.945h7.089 c0.081,0.051,0.159,0.108,0.24,0.157l-17.448,8.122c-1.087,0.511-1.804,1.739-1.804,3.111v13.771 c0,1.846,1.289,3.341,2.875,3.341h11.531v-14.45c0-3.739,2.068-7.121,5.275-8.623L39.227,50.335z" />
      </g>
    </svg>
  );
}

// Male User (Bapak)
function MaleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 1024 1024"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M695.424 311.381333a183.381333 183.381333 0 1 1-366.762667 0 183.381333 183.381333 0 0 1 366.762667 0zM154.154667 896a357.845333 357.845333 0 1 1 715.690666 0H154.154667z" />
    </svg>
  );
}

// Female User (Ibu)
function FemaleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="currentColor"
      viewBox="0 0 612.002 612.002"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <g>
        <path d="M117.887,296.56h376.221c3.078,0,5.823-1.925,6.873-4.816c1.053-2.889,0.179-6.129-2.18-8.101 c-56.397-47.21-60.381-118.698-60.239-139.723c2.042-44.519-9.714-81.5-34.003-106.948C381.47,12.786,347.393,0,306.002,0 c-41.375,0-75.451,12.776-98.537,36.952c-24.281,25.422-36.044,62.365-34.028,106.837c0.162,21.033-3.757,92.577-60.239,139.855 c-2.36,1.973-3.23,5.212-2.182,8.102C112.068,294.637,114.811,296.56,117.887,296.56z" />
        <path d="M536.756,545.98c-0.932-27.225-4.126-54.574-8.874-81.376c-5.756-32.468-13.085-80.065-41.43-101.224 c-16.392-12.234-37.62-16.247-56.389-23.624c-11.133-4.375-20.865-8.702-29.981-13.95H211.919 c-9.115,5.247-18.846,9.575-29.98,13.95c-18.77,7.375-39.998,11.389-56.389,23.624c-28.353,21.158-35.674,68.756-41.43,101.224 c-4.752,26.802-7.941,54.153-8.875,81.376c-0.722,21.087,9.687,24.044,27.335,30.41c22.088,7.968,44.897,13.881,67.858,18.727 c44.342,9.364,90.049,16.561,135.563,16.885c45.51-0.323,91.221-7.52,135.563-16.885c22.961-4.846,45.771-10.761,67.858-18.727 C527.066,570.024,537.478,567.067,536.756,545.98z" />
      </g>
    </svg>
  );
}

export default function PembukaMobile() {
  return (
    <section className="relative z-10 min-h-screen w-full flex flex-col items-center justify-center px-5 pt-20 pb-12 overflow-hidden">
      {/* CSS Glitter & Twinkle Sweep */}
      <style jsx>{`
        .fx-shimmer-glitter {
          color: transparent;
          background:
            radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, transparent 60%) 20% 30% / 14px 14px no-repeat,
            radial-gradient(circle, rgba(255, 244, 179, 0.9) 0%, transparent 60%) 75% 40% / 18px 18px no-repeat,
            linear-gradient(
              110deg,
              #5a601e 0%,
              #5a601e 35%,
              #c5a028 45%,
              #fff7c2 50%,
              #c5a028 55%,
              #5a601e 65%,
              #5a601e 100%
            ) 0 0 / 260% 100%;
          -webkit-background-clip: text;
          background-clip: text;
          animation: fx-glitter-sweep 3s linear infinite;
        }
        @keyframes fx-glitter-sweep {
          0% { background-position: 20% 30%, 75% 40%, 260% 0; }
          100% { background-position: 20% 30%, 75% 40%, -100% 0; }
        }
      `}</style>

      {/* ========== JUDUL KELAP-KELIP DI ATAS CARD ========== */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
        className="relative z-10 inline-block px-6 mb-5"
      >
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

        <h2
          className={`${greatVibes.className} fx-shimmer-glitter text-[46px] leading-tight text-center drop-shadow-[0_1px_6px_rgba(255,255,255,0.9)]`}
        >
          Sang Mempelai
        </h2>
      </motion.div>

      {/* ========== CARD KUBAH UTAMA (z-10, DI DEPAN) ========== */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 w-full max-w-[345px] flex flex-col items-center mb-36"
      >
        {/* SHAPE KUBAH BERUNDAK ATAS */}
        <KubahArch className="-mb-px" />

        {/* BADAN CARD */}
        <div className="w-full bg-white/[0.94] px-5 pt-4 pb-8 text-center flex flex-col items-center">
          <h3
            className={`${cinzel.className} text-[19px] font-bold tracking-wide text-[#5A601E] leading-snug mb-3.5`}
          >
            Assalamualaikum wr wb
          </h3>

          <p className="text-[14px] leading-[1.7] font-bold text-[#6F7529]">
            Dengan memohon Rahmat dan Ridho Allah Subhanahu Wa Ta&apos;ala kami
            bermaksud untuk mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara
            pernikahan kami:
          </p>

          {/* FOTO MEMPELAI DENGAN FrameFoto.png */}
          <div className="w-full mt-9 space-y-6 flex flex-col items-center">
            {/* Mempelai Pria */}
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="relative w-[260px] h-[320px] flex items-center justify-center">
                <div className="relative z-0 w-[66%] h-[68%] rounded-full overflow-hidden bg-[#7a7473]">
                  <Image
                    src="/PembukaCowo.png"
                    alt="Foto Mempelai Pria Azzakir Fathul Arrafi"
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

              <div className="w-full space-y-2.5">
                <p
                  className={`${cinzel.className} text-[21px] font-bold text-[#5A601E] leading-tight`}
                >
                  Azzakir Fathul Arrafi
                </p>

                <div className="w-full rounded-xl bg-[#8D8D24]/10 border border-[#7E8432]/25 px-4 py-3 text-left space-y-2">
                  <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#8D8D24]">
                    <CoupleIcon className="w-4 h-4 shrink-0" />
                    <span>Putra dari :</span>
                  </div>
                  <div className="grid grid-cols-[16px_52px_8px_1fr] items-start gap-x-1.5 gap-y-1.5 text-[13.5px] font-bold text-[#4A5016] leading-snug pl-0.5">
                    <MaleIcon className="w-4 h-4 text-[#8D8D24] mt-0.5" />
                    <span>Bapak</span>
                    <span>:</span>
                    <span>Kusnadi</span>

                    <FemaleIcon className="w-4 h-4 text-[#8D8D24] mt-0.5" />
                    <span>Ibu</span>
                    <span>:</span>
                    <span>Indah Puspayanti Suseno</span>
                  </div>
                </div>
              </div>
            </div>

            <span
              className={`${cinzel.className} block text-3xl font-bold text-[#8D8D24] py-1`}
            >
              &amp;
            </span>

            {/* Mempelai Wanita */}
            <div className="w-full flex flex-col items-center space-y-3">
              <div className="relative w-[260px] h-[320px] flex items-center justify-center">
                <div className="relative z-0 w-[66%] h-[68%] rounded-full overflow-hidden bg-[#7a7473]">
                  <Image
                    src="/PembukaCewe.png"
                    alt="Foto Mempelai Wanita Putri Andini Wonte"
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

              <div className="w-full space-y-2.5">
                <p
                  className={`${cinzel.className} text-[21px] font-bold text-[#5A601E] leading-tight`}
                >
                  Putri Andini Wonte
                </p>

                <div className="w-full rounded-xl bg-[#8D8D24]/10 border border-[#7E8432]/25 px-4 py-3 text-left space-y-2">
                  <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-wider text-[#8D8D24]">
                    <CoupleIcon className="w-4 h-4 shrink-0" />
                    <span>Putri dari :</span>
                  </div>
                  <div className="grid grid-cols-[16px_52px_8px_1fr] items-start gap-x-1.5 gap-y-1.5 text-[13.5px] font-bold text-[#4A5016] leading-snug pl-0.5">
                    <MaleIcon className="w-4 h-4 text-[#8D8D24] mt-0.5" />
                    <span>Bapak</span>
                    <span>:</span>
                    <span>Johnly Alex Wonte</span>

                    <FemaleIcon className="w-4 h-4 text-[#8D8D24] mt-0.5" />
                    <span>Ibu</span>
                    <span>:</span>
                    <span>Sona</span>
                  </div>
                </div>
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