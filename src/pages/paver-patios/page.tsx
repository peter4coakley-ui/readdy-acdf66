import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';

const siteUrl = 'https://rmslandscapeconstruction.com';
const pageUrl = `${siteUrl}/paver-patios`;
const title = 'Paver Patio Installation Lynn MA | RMS Landscaping and Construction';
const metaDescription =
  'Paver patio installation in Lynn, MA and the North Shore by RMS Landscaping & Construction. Custom concrete, brick, and natural stone patios built to last.';

export default function PaverPatios() {
  useEffect(() => {
    document.title = title;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', metaDescription);

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: 'Paver Patio Installation',
      serviceType: 'Paver Patio Installation',
      description: metaDescription,
      url: pageUrl,
      provider: {
        '@type': 'LandscapeContractor',
        name: 'RMS Landscaping & Construction',
        telephone: '+1-334-769-6576',
        email: 'Rmslconstruction@gmail.com',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Lynn',
          addressRegion: 'MA',
          addressCountry: 'US',
        },
      },
      areaServed: [
        'Lynn, MA',
        'Saugus, MA',
        'Revere, MA',
        'Swampscott, MA',
        'Nahant, MA',
        'Lynnfield, MA',
        'Peabody, MA',
        'Salem, MA',
      ],
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'paver-patios-schema';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const existing = document.getElementById('paver-patios-schema');
      if (existing) existing.remove();
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="relative pt-40 pb-24 overflow-hidden" style={{ backgroundColor: '#0f1d3a' }}>
          <img
            src="https://readdy.ai/api/search-image?query=Custom%20paver%20patio%20installation%20in%20a%20New%20England%20backyard%2C%20interlocking%20concrete%20pavers%20laid%20in%20a%20herringbone%20pattern%2C%20warm%20gray%20and%20tan%20tones%2C%20neatly%20edged%20garden%20beds%20and%20lush%20green%20lawn%2C%20a%20residential%20Massachusetts%20home%20in%20the%20background%2C%20warm%20golden%20hour%20sunlight%2C%20professional%20landscape%20photography%2C%20crisp%20detail%2C%20inviting%20premium%20outdoor%20living%20space&width=1600&height=900&seq=service-paver-patios-hero-01&orientation=landscape"
            alt="Paver patio installation in Lynn, MA and the North Shore"
            width="1600"
            height="900"
            className="absolute inset-0 w-full h-full object-cover object-top opacity-30"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(15,29,58,0.92) 0%, rgba(15,29,58,0.78) 100%)' }}
          />
          <div className="container relative">
            <span className="inline-block bg-[#e07b1a] text-[#0f1d3a] text-xs font-heading font-bold uppercase tracking-wider px-3 py-1 mb-5">
              Our Services
            </span>
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-white tracking-wider leading-tight max-w-3xl">
              Paver Patio Installation in Lynn, MA &amp; the North Shore
            </h1>
            <p
              className="text-white/75 text-base md:text-lg leading-relaxed max-w-2xl mt-6"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Custom paver patios built for New England weather. From concept to the final
              stone, RMS Landscaping &amp; Construction designs and installs paver patios that
              stand the test of Massachusetts seasons.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/#contact" className="btn-primary">
                GET YOUR FREE ESTIMATE
              </Link>
              <a href="tel:3347696576" className="btn-outline">
                <i className="ri-phone-line w-4 h-4 flex items-center justify-center" />
                (334) 769-6576
              </a>
            </div>
          </div>
        </section>

        {/* Body */}
        <article className="py-16 md:py-20 bg-white">
          <div className="container max-w-[760px]">
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A paver patio is one of the highest-value upgrades you can make to a North Shore
              home. It turns unused backyard space into an outdoor room built for cookouts,
              quiet mornings, and everything in between. If you have been searching for{' '}
              <strong>paver patio installation in Lynn, MA</strong>, RMS Landscaping &amp;
              Construction delivers craftsmanship that lasts decades — not a season or two.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              What Paver Patio Installation Involves
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Paver patio installation is far more than laying stones on the ground. A patio
              that survives Massachusetts freeze-thaw cycles depends on what you never see:
              the base. We begin by excavating the area to the correct depth, then build up
              layers of compacted gravel and a screeded sand setting bed. That foundation keeps
              the pavers level and stable through winter heaving, spring rains, and the
              everyday traffic of family life. Once the base is right, we lay each paver,
              cut borders and edge restraints to lock the patio in place, install joint sand,
              and compact the surface so it performs for years.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              The Materials We Use
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              We work with premium, weather-rated materials so your patio looks great and holds
              up. Our most common options include:
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Concrete Pavers
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The most popular and budget-friendly choice. Modern concrete pavers come in dozens
              of colors, textures, and shapes, resist fading, and hold their color far longer
              than poured concrete ever will.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Brick Pavers
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Classic brick brings timeless New England character to a patio. It is durable,
              warm-toned, and pairs beautifully with the traditional homes found throughout
              Lynn and the surrounding towns.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Natural Stone
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              For a truly high-end look, natural stone such as bluestone, granite, and travertine
              delivers unmatched depth and texture. It is a premium investment that lifts the
              entire property and lasts a lifetime when professionally installed.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              The Benefits of a Paver Patio
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Pavers outperform poured concrete on nearly every front. They handle New England
              freeze-thaw cycles with ease, and if a single paver is ever chipped or stained,
              it can be lifted and replaced individually instead of patching an entire slab.
              Their flexible joints allow for excellent drainage, reducing pooling and runoff.
              And with endless patterns, borders, and inlays, the design flexibility is
              unmatched — your patio can match your home's style exactly. Add it all up and a
              paver patio delivers stronger resale value and curb appeal than almost any other
              landscape project. See more of what we build on our{' '}
              <Link to="/#services" className="text-[#e07b1a] font-semibold hover:underline">
                services page
              </Link>
              .
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Our Installation Process
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Our process is simple and transparent. It starts with a free consultation where we
              discuss your goals, followed by an on-site assessment and a detailed written
              estimate within 24–48 hours. Once you approve, our crew handles excavation, base
              preparation, layout, and installation with clean job-site practices and daily
              progress updates. We finish with a final walkthrough to confirm every edge, joint,
              and detail meets our standards — and yours. You can{' '}
              <Link to="/#about" className="text-[#e07b1a] font-semibold hover:underline">
                learn more about our team
              </Link>{' '}
              and why North Shore homeowners trust us.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              The Towns We Serve
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              We are based in Lynn, MA and proudly install paver patios across the entire North
              Shore, including <strong>Saugus</strong>, <strong>Revere</strong>,{' '}
              <strong>Swampscott</strong>, <strong>Nahant</strong>,{' '}
              <strong>Lynnfield</strong>, <strong>Peabody</strong>, and{' '}
              <strong>Salem</strong>. Local knowledge matters: we understand the soil, grades,
              and coastal conditions that shape how a patio should be built here. If you are not
              sure whether we cover your town, just ask — and take a look at our{' '}
              <Link to="/faq" className="text-[#e07b1a] font-semibold hover:underline">
                frequently asked questions
              </Link>{' '}
              for details on pricing, timelines, and permits.
            </p>

            {/* CTA */}
            <div className="mt-14 p-8 text-center" style={{ backgroundColor: '#f5f0e8' }}>
              <div className="amber-bar centered" />
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Ready for Your New Paver Patio?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                Request a free, no-obligation estimate for paver patio installation in Lynn,
                MA and across the North Shore. We respond within 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/#contact" className="btn-primary">
                  REQUEST A FREE ESTIMATE
                </Link>
                <a href="tel:3347696576" className="btn-outline-dark">
                  <i className="ri-phone-line w-4 h-4 flex items-center justify-center" />
                  (334) 769-6576
                </a>
              </div>
              <p
                className="text-[#6b7280] text-sm mt-5"
                style={{ fontFamily: "'Source Sans 3', sans-serif" }}
              >
                Or email us at{' '}
                <a
                  href="mailto:Rmslconstruction@gmail.com"
                  className="text-[#e07b1a] font-semibold hover:underline"
                >
                  Rmslconstruction@gmail.com
                </a>
              </p>
            </div>
          </div>
        </article>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}