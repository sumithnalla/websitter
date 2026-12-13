import { ReactNode } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F3F3F3] text-black selection:bg-[#ccff00] selection:text-black">
      <div className="fixed inset-0 pointer-events-none z-0 bg-grid-pattern opacity-100" />
      <div className="relative z-10">
        <Navigation />
        {children}
        <Footer />
      </div>
    </div>
  );
}
