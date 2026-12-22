import { useEffect, useRef } from 'react';

const steps = [
  {
    number: '1',
    icon: 'ri-message-2-line',
    title: 'FREE CONSULTATION',
    description:
      'Contact us by phone or form. We\'ll discuss your project, timeline, and goals — no obligation, no pressure.',
  },
  {
    number: '2',
    icon: 'ri-clipboard-line',
    title: 'ON-SITE ESTIMATE',
    description:
      'We visit your property, assess the scope, and provide a detailed written estimate within 24–48 hours.',
  },
  {
    number: '3',
    icon: 'ri-hammer-line',
    title: 'EXPERT INSTALLATION',
    description:
      'Our experienced crew gets to work with premium materials, clean job-site practices, and daily progress updates.',
  },
  {
    number: '4',
    icon: 'ri-checkbox-circle-line',
    title: 'FINAL WALKTHROUGH',
    description:
      'We walk the completed project with you to ensure everything meets our high standards — and yours.',
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.process-step');
            els.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 150);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 relative overflow-hidden"
      style={{ backgroundColor: '#0f1d3a' }}
    >
      {/* Subtle diagonal line pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, transparent, transparent 1px, rgba(255,255,255,0.5) 1px, rgba(255,255,255,0.5) 2px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="container relative">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="amber-bar centered" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-3 tracking-wider">
            HOW IT WORKS
          </h2>
          <p
            className="text-white/70 text-base leading-relaxed max-w-lg mx-auto"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            From first call to final walkthrough — a simple, transparent process
            designed around your schedule and goals.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative">
          {/* Connecting line on desktop */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-[2px] bg-[#e07b1a]/30 z-0" />

          {steps.map((step) => (
            <div
              key={step.number}
              className="process-step relative z-10 text-center flex flex-col items-center"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.5s ease' }}
            >
              {/* Circle with icon and number badge */}
              <div className="flex justify-center mb-5">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ backgroundColor: '#1a2f52', border: '2px solid rgba(224,123,26,0.3)' }}>
                    <i className={`${step.icon} text-[#e07b1a] text-2xl w-8 h-8 flex items-center justify-center`} />
                  </div>
                  {/* Number badge */}
                  <div className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-[#e07b1a] flex items-center justify-center">
                    <span className="text-[#0f1d3a] text-xs font-heading font-bold">{step.number}</span>
                  </div>
                </div>
              </div>

              <h3 className="mb-3 text-white font-heading font-bold uppercase text-sm tracking-wider">
                {step.title}
              </h3>
              <p
                className="text-white/70 text-sm leading-relaxed max-w-[220px]"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}