import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-16 right-3 sm:bottom-4 sm:right-4 z-40 w-10 h-10 rounded-full bg-[#49354F]/90 text-[#FFFAFC] border border-[#E8CA87]/60 shadow-lg backdrop-blur-md flex items-center justify-center hover:scale-105 active:scale-95 transition-transform cursor-pointer"
    >
      <ArrowUp className="w-4 h-4 text-[#E8CA87]" />
    </button>
  );
}
