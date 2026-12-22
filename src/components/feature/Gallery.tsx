import { useEffect, useRef } from 'react';

const galleryItems = [
  {
    src: 'https://readdy.ai/api/search-image?query=Professional%20hardscape%20paver%20patio%20with%20gray%20slate%20stone%20pavers%20arranged%20in%20a%20custom%20herringbone%20pattern%2C%20warm%20natural%20evening%20light%2C%20clean%20simple%20neutral%20background%2C%20high-end%20residential%20landscaping%20photography%2C%20crisp%20detail%2C%20harmonious%20composition&width=1800&height=1200&seq=hero-paver-patio&orientation=landscape',
    category: 'Hardscaping',
    title: 'Custom Slate Paver Patio',
    large: true,
  },
  {
    src: 'https://readdy.ai/api/search-image?query=Natural%20stone%20retaining%20wall%20with%20integrated%20stone%20patio%20steps%20leading%20to%20an%20upper%20terrace%2C%20neat%20landscaping%20around%20the%20base%2C%20soft%20daylight%2C%20clean%20simple%20neutral%20background%2C%20professional%20landscape%20construction%20photography%2C%20detailed%20craftsmanship&width=1200&height=900&seq=patio-steps&orientation=landscape',
    category: 'Construction',
    title: 'Retaining Wall & Patio Steps',
    large: false,
  },
  {
    src: 'https://readdy.ai/api/search-image?query=Curved%20cobblestone%20walkway%20winding%20through%20a%20manicured%20green%20lawn%20with%20fresh%20landscaping%20beds%20on%20both%20sides%2C%20soft%20morning%20light%2C%20clean%20simple%20natural%20background%2C%20residential%20hardscaping%20photography%2C%20crisp%20detail&width=1200&height=900&seq=cobblestone-walkway&orientation=landscape',
    category: 'Hardscaping',
    title: 'Cobblestone Walkway',
    large: false,
  },
  {
    src: 'https://readdy.ai/api/search-image?query=Freshly%20planted%20spring%20garden%20bed%20with%20colorful%20perennial%20flowers%20and%20green%20shrubs%2C%20dark%20mulch%20base%2C%20neat%20stone%20edging%2C%20bright%20natural%20daylight%2C%20clean%20simple%20background%2C%20professional%20landscaping%20photography&width=1200&height=900&seq=garden-installation&orientation=landscape',
    category: 'Landscaping',
    title: 'Spring Garden Installation',
    large: false,
  },
  {
    src: 'https://readdy.ai/api/search-image?query=Neatly%20mulched%20garden%20bed%20with%20fresh%20dark%20brown%20mulch%20around%20shrubs%20and%20ornamental%20plants%2C%20crisp%20clean%20edges%2C%20warm%20afternoon%20light%2C%20simple%20tidy%20background%2C%20professional%20landscaping%20photography&width=1200&height=900&seq=mulch-refresh&orientation=landscape',
    category: 'Landscaping',
    title: 'Garden Bed & Mulch Refresh',
    large: false,
  },
];

export default function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.gallery-item');
            items.forEach((item, i) => {
              setTimeout(() => {
                (item as HTMLElement).style.opacity = '1';
                (item as HTMLElement).style.transform = 'scale(1)';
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

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="gallery"
      className="py-24 relative"
      style={{ backgroundColor: '#0f1d3a' }}
    >
      <div className="container">
        {/* Section Header */}
        <div className="mb-12">
          <div className="amber-bar" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-3 tracking-wider">
            OUR WORK
          </h2>
          <p
            className="text-white/70 text-base leading-relaxed max-w-lg"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Real projects. Real craftsmanship. Every job completed right here in Lynn, MA
            and the surrounding North Shore communities.
          </p>
        </div>

        {/* Asymmetric Gallery Grid */}
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Large image on left */}
          <div
            className="gallery-item group relative overflow-hidden cursor-pointer lg:w-1/2"
            style={{
              opacity: 0,
              transform: 'scale(0.95)',
              transition: 'all 0.5s ease',
              minHeight: '400px',
            }}
          >
            <img
              src={galleryItems[0].src}
              alt={galleryItems[0].title}
              width="800"
              height="600"
              className="w-full h-full min-h-[400px] object-cover object-top transition-transform duration-600 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f1d3a]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <span className="text-[#e07b1a] text-xs font-heading font-semibold uppercase tracking-[0.12em] mb-1">
                {galleryItems[0].category}
              </span>
              <span className="text-white text-lg font-heading font-bold tracking-wider leading-tight">
                {galleryItems[0].title}
              </span>
            </div>
          </div>

          {/* 2x2 grid on right */}
          <div className="grid grid-cols-2 gap-3 lg:w-1/2">
            {galleryItems.slice(1).map((item) => (
              <div
                key={item.title}
                className="gallery-item group relative overflow-hidden cursor-pointer"
                style={{
                  opacity: 0,
                  transform: 'scale(0.95)',
                  transition: 'all 0.5s ease',
                  minHeight: '196px',
                }}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  width="400"
                  height="300"
                  className="w-full h-full min-h-[196px] object-cover object-top transition-transform duration-600 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f1d3a]/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <span className="text-[#e07b1a] text-xs font-heading font-semibold uppercase tracking-[0.12em] mb-0.5">
                    {item.category}
                  </span>
                  <span className="text-white text-sm font-heading font-bold tracking-wider leading-tight">
                    {item.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p
            className="text-white/60 text-sm mb-5"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Want to see your project here? Let&apos;s get started.
          </p>
          <button onClick={scrollToContact} className="btn-primary">
            REQUEST A FREE ESTIMATE
          </button>
        </div>
      </div>
    </section>
  );
}