import { useEffect, useRef } from 'react';

const areas = [
  {
    city: 'Lynn, MA',
    description:
      'As a Lynn-based landscaping and hardscaping company, we take special pride in serving our hometown. From Diamond District historic properties to Wyoma Square commercial lots, we deliver custom paver patios, retaining walls, landscape design, grading, and excavation services to residential and commercial clients throughout Lynn. We are deeply familiar with local zoning, permit requirements, and the unique soil conditions of the area.',
  },
  {
    city: 'Saugus, MA',
    description:
      'RMS provides complete landscaping and hardscaping services to homeowners and businesses in Saugus. Whether you need a new paver driveway, a garden bed refresh, or a structural retaining wall near the Saugus River watershed, our team brings the same dedication and craftsmanship to every Saugus project.',
  },
  {
    city: 'Revere, MA',
    description:
      'We serve residential and commercial properties across Revere, including beach-adjacent homes that require specialized drainage and erosion-conscious landscaping solutions. Our hardscaping services — paver patios, walkways, and outdoor living spaces — are designed to handle Revere\'s coastal climate with durable, weather-resistant materials.',
  },
  {
    city: 'Swampscott, MA',
    description:
      'From historic seaside estates to modern family homes, RMS delivers premium landscape design and hardscape installation throughout Swampscott. Our retaining wall and grading services are engineered for the sloped terrain common in this area, ensuring long-term stability and beautiful curb appeal.',
  },
  {
    city: 'Nahant, MA',
    description:
      'Nahant\'s unique coastal environment demands landscaping contractors who understand salt spray, wind exposure, and sandy soils. RMS brings specialized expertise in coastal landscaping and hardscaping to every Nahant project — from paver walkways resistant to freeze-thaw damage to garden beds planted with salt-tolerant species.',
  },
  {
    city: 'Lynnfield, MA',
    description:
      'We offer full-service landscaping and outdoor construction in Lynnfield, including custom paver installations, landscape design, lawn grading, and seasonal maintenance. Whether you are refreshing a suburban backyard or building a complete outdoor entertainment area, RMS delivers results that elevate your property.',
  },
  {
    city: 'Peabody, MA',
    description:
      'RMS is proud to serve Peabody homeowners and commercial property managers with reliable, high-quality landscaping and hardscaping services. We handle everything from small garden bed installations to large-scale paver patios, retaining walls, and full yard transformations across Peabody\'s diverse neighborhoods.',
  },
  {
    city: 'Salem, MA',
    description:
      'From the historic McIntire District to modern developments near Salem State University, RMS provides expert landscaping, hardscaping, and outdoor construction services throughout Salem. We understand the architectural character of this historic city and design outdoor spaces that complement and enhance your property.',
  },
];

export default function ServiceAreas() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.area-animate');
            items.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 80);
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
      className="py-24 relative overflow-hidden"
      style={{ backgroundColor: '#f5f0e8' }}
    >
      <div className="container">
        <div className="text-center mb-16">
          <div className="amber-bar centered" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#0f1d3a] mb-4 tracking-wider">
            PROUDLY SERVING THE NORTH SHORE
          </h2>
          <p
            className="text-[#6b7280] text-base leading-relaxed max-w-[700px] mx-auto"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            RMS Landscaping &amp; Construction provides professional hardscaping, landscaping, and outdoor
            construction services to residential and commercial clients across Essex County and the
            greater North Shore region of Massachusetts. No project is too big or too small — we bring
            the same level of care and attention to detail whether you are in Lynn, Salem, Peabody, or
            any surrounding community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {areas.map((area) => (
            <div
              key={area.city}
              className="area-animate bg-white p-6 border-l-[3px] border-l-[#e07b1a]"
              style={{
                opacity: 0,
                transform: 'translateY(20px)',
                transition: 'all 0.5s ease',
                boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                  <i className="ri-map-pin-line text-[#e07b1a] text-lg w-5 h-5 flex items-center justify-center" />
                </div>
                <h3 className="text-[#0f1d3a] text-base font-heading font-bold uppercase tracking-wider">
                  {area.city}
                </h3>
              </div>
              <p
                className="text-[#6b7280] text-sm leading-relaxed"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                {area.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p
            className="text-[#6b7280] text-sm mb-2"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Don&apos;t see your town listed? We also serve surrounding communities including Marblehead,
            Danvers, Beverly, and Middleton.
          </p>
          <p
            className="text-[#0f1d3a] text-sm font-heading font-semibold uppercase tracking-wider"
          >
            Contact us to confirm service availability in your area.
          </p>
        </div>
      </div>
    </section>
  );
}