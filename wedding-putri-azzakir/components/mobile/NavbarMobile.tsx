'use client';

import {
    ArrowUp,
    CalendarCheck,
    HeartHandshake,
    MailCheck,
    MailOpen,
    MessageSquareHeart,
    Pause,
    Play,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface NavbarMobileProps {
  /** Path file audio di folder public, contoh: '/music/lagu.mp3' */
  audioSrc?: string;
}

export default function NavbarMobile({ audioSrc = '/music/lagu.mp3' }: NavbarMobileProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Deteksi scroll untuk memunculkan tombol panah ke atas
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Toggle Play / Pause musik
  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch((err) => {
        console.log('Autoplay dicegah browser:', err);
      });
      setIsPlaying(true);
    }
  };

  // Fungsi smooth scroll ke paling atas
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Fungsi scroll ke section tertentu berdasarkan ID
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { id: 'walimatul', icon: MailOpen, label: 'Pembuka' },
    { id: 'mempelai', icon: HeartHandshake, label: 'Mempelai' },
    { id: 'acara', icon: CalendarCheck, label: 'Acara' },
    { id: 'rsvp', icon: MailCheck, label: 'RSVP' },
    { id: 'ucapan', icon: MessageSquareHeart, label: 'Ucapan' },
  ];

  return (
    <>
      {/* Audio Player Tersembunyi */}
      <audio ref={audioRef} src={audioSrc} loop preload="auto" />

      {/* WRAPPER FIXED MENGAPUNG DI BAWAH */}
      <div className="fixed bottom-4 left-0 right-0 z-50 flex flex-col items-center px-4 pointer-events-none">
        {/* Baris Atas Navbar: Tombol Musik (Kiri) & Tombol Panah Atas (Kanan) */}
        <div className="w-full max-w-[360px] flex items-center justify-between mb-3">
          {/* Tombol Lagu (Kiri) */}
          <button
            onClick={toggleMusic}
            aria-label={isPlaying ? 'Pause Musik' : 'Putar Musik'}
            className="pointer-events-auto w-11 h-11 rounded-full bg-[#7E8432] text-white shadow-md flex items-center justify-center active:scale-95 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 fill-white" />
            ) : (
              <Play className="w-5 h-5 fill-white ml-0.5" />
            )}
          </button>

          {/* Tombol Kotak Panah Atas (Kanan) */}
          {showScrollTop && (
            <button
              onClick={scrollToTop}
              aria-label="Kembali ke Atas"
              className="pointer-events-auto w-11 h-11 rounded-xl bg-[#7E8432] text-white shadow-md flex items-center justify-center active:scale-95 transition-all"
            >
              <ArrowUp className="w-5 h-5 stroke-[2.5]" />
            </button>
          )}
        </div>

        {/* BAR NAVBAR UTAMA (5 IKON) */}
        <nav className="pointer-events-auto w-full max-w-[360px] h-14 bg-[#7E8432]/65 backdrop-blur-[4px] rounded-2xl px-4 flex items-center justify-between shadow-lg border border-white/20">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                aria-label={item.label}
                className="p-2 text-white hover:scale-110 active:scale-95 transition-transform"
              >
                <Icon className="w-6 h-6 stroke-[1.75]" />
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}