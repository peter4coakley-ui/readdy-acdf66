import { useEffect, useRef } from 'react';

const checklist = [
  'Fully licensed and insured in Massachusetts',
  'Residential and commercial projects',
  'Free, no-obligation estimates',
  'Quality materials sourced from trusted suppliers',
  'Experienced crew with 10+ years in the field',
  'Serving Lynn, Saugus, Revere, Swampscott & beyond',
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.about-animate');
            els.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 120);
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

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 relative overflow-hidden"
      style={{ backgroundColor: '#f5f0e8' }}
    >
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-0 items-stretch">
          {/* LEFT COLUMN — Image side with navy background */}
          <div
            className="about-animate relative p-8 lg:p-12 flex items-center justify-center"
            style={{
              backgroundColor: '#0f1d3a',
              opacity: 0,
              transform: 'translateY(30px)',
              transition: 'all 0.6s ease',
            }}
          >
            <div className="relative w-full">
              {/* Main image */}
              <img
                src="https://readdy.ai/api/search-image?query=Natural%20stone%20retaining%20wall%20with%20integrated%20stone%20patio%20steps%20leading%20to%20an%20upper%20terrace%2C%20neat%20landscaping%20around%20the%20base%2C%20soft%20daylight%2C%20clean%20simple%20neutral%20background%2C%20professional%20landscape%20construction%20photography%2C%20detailed%20craftsmanship&width=1200&height=900&seq=patio-steps&orientation=landscape"
                alt="RMS crew working on retaining wall and patio steps"
                width="600"
                height="400"
                className="w-full h-72 lg:h-96 object-cover object-top"
                loading="lazy"
                decoding="async"
              />

              {/* Floating badge */}
              <div
                className="absolute bottom-4 left-4 px-5 py-4"
                style={{ backgroundColor: '#0f1d3a' }}
              >
                <div className="text-[#e07b1a] text-3xl font-heading font-bold leading-none">10+</div>
                <div className="text-white text-xs font-heading uppercase tracking-wider mt-1">
                  Years<br />Experience
                </div>
              </div>

              {/* Small secondary image */}
              <div className="absolute -bottom-3 -right-3 w-32 h-24 overflow-hidden" style={{ border: '3px solid #f5f0e8' }}>
                <img
                  src="https://readdy.ai/api/search-image?query=Freshly%20planted%20spring%20garden%20bed%20with%20colorful%20perennial%20flowers%20and%20green%20shrubs%2C%20dark%20mulch%20base%2C%20neat%20stone%20edging%2C%20bright%20natural%20daylight%2C%20clean%20simple%20background%2C%20professional%20landscaping%20photography&width=1200&height=900&seq=garden-installation&orientation=landscape"
                  alt="Garden bed installation"
                  width="128"
                  height="96"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — Text side */}
          <div className="about-animate p-8 lg:p-12 flex flex-col justify-center" style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.6s ease' }}>
            <div className="amber-bar" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#0f1d3a] mb-1 tracking-wider">
              ROOTED IN LYNN.
            </h2>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#0f1d3a] mb-6 tracking-wider">
              BUILT WITH PRIDE.
            </h2>

            <p
              className="text-[#1a1a1a] text-sm leading-relaxed mb-4"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              RMS Landscaping &amp; Construction has been transforming outdoor spaces across
              Lynn, Massachusetts and the North Shore for over a decade. We combine skilled
              craftsmanship with premium materials to deliver results that exceed expectations
              — every single time.
            </p>
            <p
              className="text-[#1a1a1a] text-sm leading-relaxed mb-8"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Whether you need a custom paver patio, a structural retaining wall, or a complete
              landscape refresh, our team brings the same level of dedication to every project
              — residential or commercial.
            </p>

            {/* Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {checklist.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <i className="ri-check-line text-[#e07b1a] text-sm w-4 h-4 flex items-center justify-center" />
                  </div>
                  <span
                    className="text-[#1a1a1a] text-sm"
                    style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button onClick={scrollToContact} className="btn-primary">
                GET FREE ESTIMATE
              </button>
              <a href="tel:3347696576" className="btn-outline-dark">
                <i className="ri-phone-line w-4 h-4 flex items-center justify-center" />
                (334) 769-6576
              </a>
            </div>

            <p
              className="text-[#6b7280] text-xs mt-4"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Serving Lynn, MA &amp; The North Shore
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}