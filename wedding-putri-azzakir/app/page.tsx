'use client';

import CoverDesktop from '@/components/desktop/CoverDesktop';
import DashboardDesktop from '@/components/desktop/DashboardDesktop';
import CoverMobile from '@/components/mobile/CoverMobile';
import WalimatulMobile from '@/components/mobile/WalimatulMobile';
import { useState } from 'react';

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);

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
        <CoverDesktop isOpen={isOpen} onOpen={handleOpen} />
      </div>

      {/* ==================== TAMPILAN MOBILE ==================== */}
      <div className="block md:hidden">
        <CoverMobile isOpen={isOpen} onOpen={handleOpen} />
        <WalimatulMobile isOpen={isOpen} />
      </div>
    </main>
  );
}