import { useEffect, useRef } from 'react';

const reasons = [
  {
    icon: 'ri-award-line',
    title: 'Premium Materials & Craftsmanship',
    description:
      'We source only top-grade materials from trusted New England suppliers — from Unilock and Techo-Bloc pavers to natural stone and commercial-grade concrete blocks. Every project is built to withstand harsh Massachusetts winters, freeze-thaw cycles, and decades of use. Our masons and landscapers average 8+ years of hands-on experience, and we never cut corners on compaction, base preparation, or drainage. When you hire RMS, you are investing in work that will look beautiful and perform flawlessly for 20+ years.',
  },
  {
    icon: 'ri-shield-check-line',
    title: 'Fully Licensed & Fully Insured',
    description:
      'Peace of mind matters. RMS Landscaping & Construction carries full general liability insurance and workers compensation coverage for every crew member on your property. We are fully licensed to operate in Massachusetts, and we pull all necessary permits for structural work — retaining walls over 4 feet, significant grade changes, and any project requiring town approval. You should never have to worry about liability or compliance when you hire a contractor, and with RMS, you never will.',
  },
  {
    icon: 'ri-file-text-line',
    title: 'Free, Transparent Estimates — Always',
    description:
      'We believe you deserve to know exactly what your project will cost before a single shovel hits the ground. Every RMS estimate is free, detailed, and delivered within 48 hours of our on-site visit. Our estimates break down materials, labor, timeline, and any site-prep requirements so there are no surprises. We do not use high-pressure sales tactics or hidden fees. If your scope changes mid-project, we discuss it with you openly and provide updated pricing before proceeding.',
  },
  {
    icon: 'ri-home-heart-line',
    title: 'Locally Owned, Community Rooted',
    description:
      'RMS is not a franchise or a corporate chain. We live and work right here on the North Shore. Our team members are your neighbors — they shop at the same stores, send their kids to the same schools, and take pride in making their community more beautiful one property at a time. We have built lasting relationships with homeowners, property managers, and business owners throughout Lynn, Saugus, Revere, Swampscott, and beyond. When you call RMS, you are supporting a local small business that genuinely cares about the result.',
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.why-animate');
            items.forEach((el, i) => {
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

  return (
    <section ref={sectionRef} className="py-24 bg-white">
      <div className="container">
        <div className="text-center mb-16">
          <div className="amber-bar centered" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#0f1d3a] mb-4 tracking-wider">
            WHY HOMEOWNERS CHOOSE RMS
          </h2>
          <p
            className="text-[#6b7280] text-base leading-relaxed max-w-[700px] mx-auto"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            With over 500 completed projects across the North Shore, RMS Landscaping &amp; Construction
            has earned a reputation for quality, reliability, and honest pricing. Here is what sets us apart
            from other landscaping and hardscaping contractors in Massachusetts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="why-animate flex gap-5"
              style={{ opacity: 0, transform: 'translateY(30px)', transition: 'all 0.5s ease' }}
            >
              <div className="w-12 h-12 flex items-center justify-center flex-shrink-0 mt-1">
                <i className={`${reason.icon} text-[#e07b1a] text-2xl w-8 h-8 flex items-center justify-center`} />
              </div>
              <div>
                <h3 className="text-[#0f1d3a] text-lg font-heading font-bold uppercase tracking-wider mb-3">
                  {reason.title}
                </h3>
                <p
                  className="text-[#6b7280] text-sm leading-relaxed"
                  style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.75' }}
                >
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}