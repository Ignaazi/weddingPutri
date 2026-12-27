'use client';

import CoverDesktop from '@/components/desktop/CoverDesktop';
import DashboardDesktop from '@/components/desktop/DashboardDesktop';
import CoverMobile from '@/components/mobile/CoverMobile';
import WalimatulMobile from '@/components/mobile/WalimatulMobile';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';

function UndanganContent() {
  const [isOpen, setIsOpen] = useState(false);
  const searchParams = useSearchParams();

  // Ambil nama dari URL (?to=Nama+Tamu). Jika kosong, default "Nama Tamu"
  const guestName = searchParams.get('to') || 'Nama Tamu';

  const handleOpen = () => {
    setIsOpen(true);
    setTimeout(() => {
      const el = document.getElementById('walimatul');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  return (
    <main
      className={`relative w-full bg-[#F4F3EE] overflow-x-hidden ${
        !isOpen ? 'h-screen overflow-y-hidden' : 'min-h-screen'
      }`}
    >
      {/* ==================== TAMPILAN DESKTOP ==================== */}
      <div className="hidden md:block">
        <DashboardDesktop isOpen={isOpen} />
        <CoverDesktop
          isOpen={isOpen}
          onOpen={handleOpen}
          guestName={guestName}
        />
      </div>

      {/* ==================== TAMPILAN MOBILE ==================== */}
      <div className="block md:hidden">
        <CoverMobile
          isOpen={isOpen}
          onOpen={handleOpen}
          guestName={guestName}
        />
        <WalimatulMobile isOpen={isOpen} />
      </div>
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#F4F3EE]" />}>
      <UndanganContent />
    </Suspense>
  );
}