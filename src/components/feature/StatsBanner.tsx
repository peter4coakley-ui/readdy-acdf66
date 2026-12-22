import { useEffect, useRef, useState, useCallback } from 'react';

const stats = [
  { value: '500', suffix: '+', label: 'PROJECTS COMPLETED' },
  { value: '10', suffix: '+', label: 'YEARS OF EXPERIENCE' },
  { value: '100', suffix: '%', label: 'FULLY INSURED' },
  { value: null, suffix: '', label: 'COST FOR ESTIMATES', special: 'Free' },
];

function AnimatedStat({
  value,
  suffix,
  label,
  special,
}: {
  value: string | null;
  suffix: string;
  label: string;
  special?: string;
}) {
  const [display, setDisplay] = useState('0');
  const ref = useRef<HTMLDivElement>(null);
  const hasRun = useRef(false);

  const startAnimation = useCallback(() => {
    if (hasRun.current) return;
    hasRun.current = true;

    if (special) {
      setDisplay(special);
      return;
    }

    const target = parseInt(value || '0', 10);
    let current = 0;
    const duration = 1500;
    const step = Math.ceil(target / 40);
    const interval = duration / 40;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      setDisplay(current.toString());
    }, interval);
  }, [value, special]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            startAnimation();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [startAnimation]);

  return (
    <div ref={ref} className="text-center">
      <div className="mb-1">
        {special ? (
          <span className="text-[clamp(2.5rem,5vw,4rem)] font-heading font-bold text-[#0f1d3a] leading-none">
            {special}
          </span>
        ) : (
          <span className="text-[clamp(2.5rem,5vw,4rem)] font-heading font-bold text-[#0f1d3a] leading-none">
            {display}
            {suffix}
          </span>
        )}
      </div>
      <div className="text-[#0f1d3a]/80 text-xs font-heading font-semibold uppercase tracking-[0.12em]">
        {label}
      </div>
    </div>
  );
}

export default function StatsBanner() {
  return (
    <section className="py-16" style={{ backgroundColor: '#e07b1a' }}>
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat) => (
            <AnimatedStat
              key={stat.label}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              special={stat.special}
            />
          ))}
        </div>
      </div>
    </section>
  );
}