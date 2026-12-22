import { useEffect, useState } from 'react';

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <a
      href="tel:3347696576"
      className="fixed bottom-6 right-6 z-40 md:hidden flex items-center gap-2.5 px-5 py-3.5 shadow-lg transition-all duration-500 bg-[#e07b1a] text-[#0f1d3a]"
      style={{
        borderRadius: '0',
        transform: visible ? 'translateY(0)' : 'translateY(100px)',
        opacity: visible ? 1 : 0,
        transition: 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
      }}
      aria-label="Call RMS Landscaping"
    >
      <i className="ri-phone-line text-lg w-5 h-5 flex items-center justify-center" />
      <span className="font-heading font-bold text-sm uppercase tracking-wider">CALL NOW</span>
    </a>
  );
}