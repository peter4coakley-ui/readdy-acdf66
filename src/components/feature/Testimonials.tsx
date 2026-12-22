import { useEffect, useRef } from 'react';
import { testimonials } from '@/mocks/testimonials';

function Stars() {
  return (
    <div className="flex items-center gap-1">
      {[0, 1, 2, 3, 4].map((i) => (
        <div key={i} className="w-4 h-4 flex items-center justify-center">
          <i className="ri-star-fill text-[#e07b1a] text-base w-4 h-4 flex items-center justify-center" />
        </div>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.testimonial-animate');
            items.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 90);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24" style={{ backgroundColor: '#0f1d3a' }}>
      <div className="container">
        <div className="text-center mb-12">
          <div className="amber-bar centered" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4 tracking-wider">
            WHAT OUR CUSTOMERS SAY
          </h2>
          <p
            className="text-white/70 text-base leading-relaxed max-w-[700px] mx-auto"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Don&apos;t just take our word for it — here is what homeowners across Lynn and the North
            Shore have to say about working with RMS Landscaping &amp; Construction.
          </p>
        </div>

        <div
          className="testimonial-animate flex flex-col items-center justify-center gap-2 mb-12"
          style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.5s ease' }}
        >
          <div className="flex items-center gap-1.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="w-6 h-6 flex items-center justify-center">
                <i className="ri-star-fill text-[#e07b1a] text-2xl w-6 h-6 flex items-center justify-center" />
              </div>
            ))}
          </div>
          <p className="text-white font-heading font-bold text-base tracking-[0.15em]">
            5.0 OUT OF 5 &mdash; BASED ON {testimonials.length} REVIEWS
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="testimonial-animate bg-white p-6 flex flex-col"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.5s ease',
                boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
              }}
            >
              <div className="mb-4">
                <Stars />
              </div>
              <p
                className="text-[#1a1a1a] text-sm leading-relaxed mb-6 flex-1"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="pt-4 border-t border-[#e5e0d6]">
                <p className="text-[#0f1d3a] font-heading font-bold uppercase tracking-wider text-sm">
                  {t.name}
                </p>
                <p
                  className="text-[#6b7280] text-xs mt-0.5"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  {t.town}, MA &middot; {t.service}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}