import { useEffect, useRef } from 'react';

export default function CTABanner() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.cta-animate');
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-28 overflow-hidden"
      style={{ minHeight: '400px' }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            'url(https://readdy.ai/api/search-image?query=Curved%20cobblestone%20walkway%20winding%20through%20a%20manicured%20green%20lawn%20with%20fresh%20landscaping%20beds%20on%20both%20sides%2C%20soft%20morning%20light%2C%20clean%20simple%20natural%20background%2C%20residential%20hardscaping%20photography%2C%20crisp%20detail&width=1200&height=900&seq=cobblestone-walkway&orientation=landscape)',
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(15,29,58,0.82)' }} />

      <div className="container relative z-10 text-center">
        {/* Small label */}
        <div
          className="cta-animate mb-4"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <span className="text-[#e07b1a] text-xs font-heading font-semibold uppercase tracking-[0.15em]">
            SERVING LYNN, MA &amp; THE NORTH SHORE
          </span>
        </div>

        {/* Headline */}
        <h2
          className="cta-animate text-3xl md:text-5xl font-heading font-bold text-white mb-4 leading-tight"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          READY TO TRANSFORM
          <br />
          <span className="text-[#e07b1a]">YOUR OUTDOOR SPACE?</span>
        </h2>

        {/* Subtext */}
        <p
          className="cta-animate text-white/75 mb-8 max-w-xl mx-auto text-sm md:text-base leading-relaxed"
          style={{
            opacity: 0,
            transform: 'translateY(20px)',
            transition: 'all 0.6s ease',
            fontFamily: "'Source Sans 3', sans-serif",
          }}
        >
          Get a free, no-obligation estimate from RMS Landscaping &amp; Construction.
          We&apos;ll assess your project and provide a detailed quote — at no cost to you.
        </p>

        {/* Buttons */}
        <div
          className="cta-animate flex flex-col sm:flex-row gap-4 justify-center"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.6s ease' }}
        >
          <button onClick={scrollToContact} className="btn-primary text-base px-10 py-4">
            GET MY FREE ESTIMATE
          </button>
          <a href="tel:3347696576" className="btn-outline text-base px-10 py-4">
            CALL (334) 769-6576
          </a>
        </div>
      </div>
    </section>
  );
}