import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

interface ServiceItem {
  icon: string;
  title: string;
  description: string;
  href?: string;
}

const services: ServiceItem[] = [
  {
    icon: 'ri-layout-grid-line',
    title: 'PAVER INSTALLATION',
    description:
      'Custom patio, walkway, and driveway paver installation using premium materials. Herringbone, running bond, and custom patterns crafted to last decades.',
  },
  {
    icon: 'ri-stack-line',
    title: 'RETAINING WALLS',
    description:
      'Engineered retaining walls built with natural stone and concrete block systems. Structural integrity meets stunning aesthetics for any grade change.',
    href: '/retaining-walls',
  },
  {
    icon: 'ri-leaf-line',
    title: 'LANDSCAPE DESIGN',
    description:
      'Complete landscape design and installation — from plant selection and bed creation to full-yard transformations that elevate curb appeal.',
    href: '/landscape-design',
  },
  {
    icon: 'ri-tools-fill',
    title: 'GRADING & EXCAVATION',
    description:
      'Professional site preparation, grading, and excavation services. We handle the groundwork so every project starts on a solid foundation.',
  },
  {
    icon: 'ri-flower-line',
    title: 'GARDEN BEDS & MULCHING',
    description:
      'Seasonal garden bed installation, edging, and fresh mulch application. Keep your property looking pristine year-round with our maintenance services.',
  },
  {
    icon: 'ri-hammer-line',
    title: 'OUTDOOR CONSTRUCTION',
    description:
      'Steps, outdoor kitchens, fire pit areas, and structural outdoor features. We bring your complete outdoor living vision to life.',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll('.service-card');
            cards.forEach((card, i) => {
              setTimeout(() => {
                (card as HTMLElement).style.opacity = '1';
                (card as HTMLElement).style.transform = 'translateY(0)';
              }, i * 100);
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
    <section
      ref={sectionRef}
      id="services"
      className="py-24 relative"
      style={{ backgroundColor: '#f5f0e8' }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="amber-bar centered" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#0f1d3a] mb-4 tracking-wider">
            WHAT WE BUILD
          </h2>
          <p
            className="text-[#6b7280] text-base leading-relaxed max-w-[600px] mx-auto"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            From intricate paver patios to complete landscape overhauls, RMS delivers
            craftsmanship that stands the test of New England seasons.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const cardClass =
              'service-card group block bg-white p-8 transition-all duration-300 hover:-translate-y-1 border-l-[3px] border-l-transparent hover:border-l-[#e07b1a]';
            const cardStyle: React.CSSProperties = {
              opacity: 0,
              transform: 'translateY(30px)',
              transition: 'all 0.5s ease, border-left-color 0.3s ease',
              boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
            };
            const handleEnter = (e: React.MouseEvent<HTMLElement>) => {
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(0,0,0,0.1)';
            };
            const handleLeave = (e: React.MouseEvent<HTMLElement>) => {
              e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06)';
            };

            const inner = (
              <>
                {/* Amber Icon */}
                <div className="w-12 h-12 flex items-center justify-center mb-5">
                  <i className={`${service.icon} text-[#e07b1a] text-2xl w-8 h-8 flex items-center justify-center`} />
                </div>

                <h3 className="text-[#0f1d3a] text-lg font-heading font-bold uppercase tracking-wider mb-3">
                  {service.title}
                </h3>
                <p
                  className="text-[#6b7280] text-sm leading-relaxed"
                  style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
                >
                  {service.description}
                </p>
              </>
            );

            if (service.href) {
              return (
                <Link
                  key={service.title}
                  to={service.href}
                  className={`${cardClass} cursor-pointer`}
                  style={cardStyle}
                  onMouseEnter={handleEnter}
                  onMouseLeave={handleLeave}
                >
                  {inner}
                </Link>
              );
            }

            return (
              <div
                key={service.title}
                className={cardClass}
                style={cardStyle}
                onMouseEnter={handleEnter}
                onMouseLeave={handleLeave}
              >
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}