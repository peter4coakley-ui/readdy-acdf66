import { useEffect, useRef } from 'react';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.hero-animate');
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

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToServices = () => {
    const el = document.querySelector('#services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden clip-diagonal"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://readdy.ai/api/search-image?query=Professional%20hardscape%20paver%20patio%20with%20gray%20slate%20stone%20pavers%20arranged%20in%20a%20custom%20herringbone%20pattern%2C%20warm%20natural%20evening%20light%2C%20clean%20simple%20neutral%20background%2C%20high-end%20residential%20landscaping%20photography%2C%20crisp%20detail%2C%20harmonious%20composition&width=1800&height=1200&seq=hero-paver-patio&orientation=landscape)',
        }}
      />

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(15,29,58,0.88) 0%, rgba(26,47,82,0.65) 50%, rgba(15,29,58,0.80) 100%)',
        }}
      />

      <div className="container relative z-10 pt-32 pb-24">
        <div className="max-w-3xl">
          {/* Location Badge */}
          <div
            className="hero-animate flex items-center gap-2 mb-6"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
          >
            <span className="w-2 h-2 rounded-full bg-[#e07b1a] animate-pulse" />
            <span className="text-[#e07b1a] text-xs font-heading font-semibold uppercase tracking-[0.15em]">
              📍 LYNN, MASSACHUSETTS &amp; SURROUNDING AREAS
            </span>
          </div>

          {/* Headline */}
          <h1
            className="hero-animate leading-none mb-6"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
          >
            <span className="block text-[clamp(3rem,8vw,5rem)] font-heading font-bold text-white">
              YOUR OUTDOOR
            </span>
            <span className="block text-[clamp(3rem,8vw,5rem)] font-heading font-bold text-[#e07b1a]">
              VISION,
            </span>
            <span className="block text-[clamp(3rem,8vw,5rem)] font-heading font-bold text-white">
              BUILT TO LAST.
            </span>
          </h1>

          {/* Subtext */}
          <p
            className="hero-animate text-white/80 text-base md:text-lg mb-8 max-w-xl leading-relaxed"
            style={{ fontFamily: "'Source Sans 3', sans-serif", opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
          >
            Premium hardscaping, landscaping, and outdoor construction for residential
            and commercial properties across Lynn, MA and the North Shore.
          </p>

          {/* CTAs */}
          <div
            className="hero-animate flex flex-col sm:flex-row gap-4 mb-12"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
          >
            <button onClick={scrollToContact} className="btn-primary text-base px-8 py-4">
              GET YOUR FREE ESTIMATE
            </button>
            <button onClick={scrollToServices} className="btn-outline text-base px-8 py-4">
              VIEW OUR SERVICES
            </button>
          </div>

          {/* Trust Badges */}
          <div
            className="hero-animate flex flex-wrap gap-6"
            style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
          >
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center bg-white/10">
                <i className="ri-shield-check-line text-[#e07b1a] text-sm w-4 h-4 flex items-center justify-center" />
              </div>
              <span className="text-white/80 text-xs font-heading uppercase tracking-wider">Fully Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center bg-white/10">
                <i className="ri-star-line text-[#e07b1a] text-sm w-4 h-4 flex items-center justify-center" />
              </div>
              <span className="text-white/80 text-xs font-heading uppercase tracking-wider">Free Estimates</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 flex items-center justify-center bg-white/10">
                <i className="ri-map-pin-line text-[#e07b1a] text-sm w-4 h-4 flex items-center justify-center" />
              </div>
              <span className="text-white/80 text-xs font-heading uppercase tracking-wider">Residential &amp; Commercial</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToServices}
        className="absolute bottom-20 left-1/2 -translate-x-1/2 text-white/50 hover:text-[#e07b1a] transition-colors duration-200 animate-bounce"
        aria-label="Scroll down"
      >
        <i className="ri-arrow-down-line text-2xl w-6 h-6 flex items-center justify-center" />
      </button>
    </section>
  );
}