import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';

const siteUrl = 'https://rmslandscapeconstruction.com';
const pageUrl = `${siteUrl}/landscape-design`;
const title = 'Landscape Design & Installation in Lynn, MA | RMS';
const metaDescription =
  'RMS Landscaping & Construction designs and installs landscapes across Lynn, MA and the North Shore — plant selection, garden beds, grading, and full-yard transformations. Free estimates.';

const faqs = [
  {
    q: 'Do you handle both the design and the installation?',
    a: 'Yes. Landscape design and installation are the same service for us, not two handoffs. We walk the property, work out the plant selection, bed layout, and grading, and then our own crew installs it. That matters because the design decisions that look best on paper — bed depth, soil prep, how a walkway meets a planting bed — are the ones that get lost when a designer hands plans to a separate installer. Because we are also the ones building the paver patios and retaining walls, the softscape and hardscape are planned together rather than around each other.',
  },
  {
    q: 'Can you work with part of an existing landscape instead of starting over?',
    a: 'In most cases, yes, and it is often the smarter approach. Mature shrubs and trees are difficult and expensive to replace, so we look at what is healthy and worth keeping before suggesting a full overhaul. A common project is refreshing beds and edging, correcting grading and drainage, and adding structure with a new walkway or patio while keeping the plantings that already work. We will tell you honestly when an existing landscape is worth building on and when starting fresh gives you a better result for the money.',
  },
  {
    q: 'Do you install garden beds and mulch?',
    a: 'Yes. Garden bed installation with clean edging and fresh mulch is part of the landscape service, whether it is a single bed along the front of the house or a full property refresh. We excavate and amend the soil, set the edging for a crisp line, select plants that suit the sun and soil on your site, and finish with mulch at the right depth. Beds done this way hold their shape through the season instead of washing out at the first heavy rain.',
  },
  {
    q: 'How do I get started?',
    a: 'Call us at (334) 769-6576 or send a request through the estimate form. We start with a free consultation to understand the property, what you want the space to do, and your budget range, then visit the site and deliver a detailed written estimate within 24 to 48 hours. There is no obligation and no pressure — if the project is not the right fit yet, we will tell you that too.',
  },
];

export default function LandscapeDesign() {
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
      name: 'Landscape Design & Installation',
      serviceType: 'Landscape Design & Installation',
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
    script.id = 'landscape-design-schema';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const existing = document.getElementById('landscape-design-schema');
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
            src="https://readdy.ai/api/search-image?query=Freshly%20planted%20spring%20garden%20bed%20with%20colorful%20perennial%20flowers%20and%20green%20shrubs%2C%20dark%20mulch%20base%2C%20neat%20stone%20edging%2C%20bright%20natural%20daylight%2C%20clean%20simple%20background%2C%20professional%20landscaping%20photography&width=1600&height=900&seq=garden-installation&orientation=landscape"
            alt="Landscape design and garden bed installation in Lynn, MA"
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
              Landscape Design &amp; Installation in Lynn, MA &amp; the North Shore
            </h1>
            <p
              className="text-white/75 text-base md:text-lg leading-relaxed max-w-2xl mt-6"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Complete landscape design and installation — plant selection, garden beds, grading,
              and full-yard transformations, built to hold up through New England seasons.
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
              RMS Landscaping &amp; Construction provides landscape design and installation for
              residential and commercial properties in Lynn, Massachusetts and across the North
              Shore. That covers the whole arc of a project: working out what the property needs,
              selecting plants that suit the site, creating and edging garden beds, correcting
              grading, and installing it all — including full-yard transformations. Estimates are
              free and detailed, delivered within 24 to 48 hours of the on-site visit. Call{' '}
              <a href="tel:3347696576" className="text-[#e07b1a] font-semibold hover:underline">
                (334) 769-6576
              </a>{' '}
              to start.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              What Our Landscape Design &amp; Installation Includes
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Landscape work is easy to underestimate. A bed that looks simple from the street is
              the result of soil work, grading, and plant decisions that nobody sees once it is
              finished. Here is what the service actually covers.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Complete Landscape Design and Installation
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              We plan and install the landscape as one project rather than a set of separate
              pieces. That means looking at the property as a whole — where the sun falls through
              the day, where water runs, how the front of the house reads from the street, and
              how the yard is actually used — and then building a plan around it. Because we also
              build{' '}
              <Link to="/paver-patios" className="text-[#e07b1a] font-semibold hover:underline">
                paver patios
              </Link>{' '}
              and{' '}
              <Link to="/retaining-walls" className="text-[#e07b1a] font-semibold hover:underline">
                retaining walls
              </Link>
              , the planting plan and the hardscape get designed together. A bed that butts up
              against a patio edge, or a slope that needs a wall before anything will grow on it,
              is a decision made in the design phase rather than discovered mid-install.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Plant Selection and Bed Creation
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Plant selection is where a landscape either works or quietly fails over the next
              three years. We match plants to the light and soil a given spot actually has, not
              what a generic plan assumes — which is why the same plant can thrive in one yard on
              the North Shore and struggle in another a mile away. Bed creation follows: cutting a
              clean edge, removing the existing turf or soil, amending what is there, and setting
              plants at the right spacing so the bed fills in instead of looking sparse or
              overcrowded.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Garden Beds, Edging, and Fresh Mulch
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Garden bed installation with proper edging and fresh mulch is one of the highest
              return improvements on a property. Edging does real work — it holds the bed line
              through freeze-thaw, keeps grass from creeping in, and gives the landscape a crisp,
              intentional look. Mulch at the correct depth holds moisture, moderates soil
              temperature, and suppresses weeds. Done together, the beds stay sharp through the
              season instead of washing out after the first heavy rain.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Grading and Site Preparation
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Grading comes before planting, always. If water is running toward the foundation or
              pooling in the middle of the lawn, no amount of plant selection fixes it. We handle
              site preparation and grading so the ground drains away from the house and the
              landscape starts on a solid foundation. This is the part of the project that is
              invisible when it is done right and obvious when it is skipped.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Full-Yard Transformations
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              When the whole property needs rethinking, we take it from bare ground to finished
              landscape — grading, beds, planting, walkways, and the outdoor construction pieces
              that make a yard usable. Curb appeal is usually the first thing homeowners notice,
              but the more valuable change is a yard that works: a level spot for the kids, a
              path that does not turn to mud, a front entry that looks cared for.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Our Process
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The same four steps apply whether the project is a single front bed or a full-yard
              transformation.
            </p>
            <ol className="space-y-4 mb-5">
              {[
                {
                  title: 'Free Consultation',
                  body: 'We talk through the property, how you want to use it, and what you are hoping to change. No obligation, no pressure.',
                },
                {
                  title: 'On-Site Estimate in 24–48 Hours',
                  body: 'We visit the site, assess sun, soil, grade, and access, then deliver a detailed written estimate within 24 to 48 hours that breaks out materials, labor, timeline, and site prep.',
                },
                {
                  title: 'Expert Installation',
                  body: 'Our crew installs with premium materials from trusted New England suppliers, clean job-site practices, and daily progress updates. Any change in scope is discussed openly with updated pricing before work continues.',
                },
                {
                  title: 'Final Walkthrough',
                  body: 'We walk the finished landscape with you to confirm the plantings, bed lines, grading, and finish details meet our standards — and yours.',
                },
              ].map((step, i) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span
                    className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-sm font-heading font-bold"
                    style={{ backgroundColor: '#0f1d3a', color: '#e07b1a' }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-[#0f1d3a] text-lg font-heading font-bold tracking-wider mb-1">
                      {step.title}
                    </h3>
                    <p
                      className="text-[#1a1a1a] text-base leading-relaxed"
                      style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
                    >
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Built for New England Yards
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A landscape plan that works in a mild climate can fail here. Massachusetts cycles
              between freezing and thawing repeatedly through winter and early spring, and each
              cycle moves water and shifts soil. Plants that are not hardy through those swings
              die back or heave out of the ground. Beds without proper grading turn into ponds.
              We plan for that from the start.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              In practice that means choosing plant material that survives New England winters,
              grading so water moves away from the house rather than sitting against it,
              accounting for sun and soil on the specific site, and leaning toward
              low-maintenance planting so the landscape still looks cared for after a busy
              summer. It also means building with premium materials from trusted New England
              suppliers, and constructing to withstand harsh Massachusetts winters and freeze-thaw
              cycles. You can read more about how water behaves on local properties in our post
              on{' '}
              <Link
                to="/blog/yard-drainage-solutions-massachusetts"
                className="text-[#e07b1a] font-semibold hover:underline"
              >
                yard drainage problems in Massachusetts
              </Link>
              , or browse{' '}
              <Link
                to="/blog/landscape-design-ideas-small-yards"
                className="text-[#e07b1a] font-semibold hover:underline"
              >
                landscape design ideas for small yards
              </Link>{' '}
              for a sense of what is possible on a tighter property.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Residential &amp; Commercial Landscape Design
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              We work on both sides of that line. Residential projects tend to be about how a
              family uses the yard — a patio that connects to the lawn, beds that frame the front
              of the house, a path that stays walkable through winter. Commercial properties
              have a different job: the landscape has to read as maintained and welcoming from
              the moment someone pulls in, hold up under more foot traffic, and stay manageable
              season after season. The materials and plant choices differ, but the standard does
              not.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              RMS is fully licensed in Massachusetts and carries general liability insurance plus
              workers&apos; compensation coverage, so you are not exposed if something goes wrong
              on the property. We pull all necessary permits for the structural portions of a
              project.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Landscaping in Lynn &amp; the North Shore
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              We are based in Lynn, MA and serve the surrounding North Shore, including{' '}
              <strong>Lynn</strong>, <strong>Saugus</strong>, <strong>Revere</strong>, and{' '}
              <strong>Swampscott</strong>, along with the neighboring communities around them.
              Coastal towns bring their own conditions — salt spray, wind, and sandy soils — and
              we choose plant material and build beds with that in mind, just as we plan for the
              clay-heavy inland grade. With over 500 completed projects, 10+ years of experience,
              and a crew that averages 8+ years in the field, we know what grows and what holds
              up here. Take a look at{' '}
              <Link to="/#gallery" className="text-[#e07b1a] font-semibold hover:underline">
                our completed work
              </Link>{' '}
              or read the{' '}
              <Link to="/faq" className="text-[#e07b1a] font-semibold hover:underline">
                frequently asked questions
              </Link>{' '}
              for details on pricing, timelines, and permits. You can also browse our{' '}
              <Link to="/blog" className="text-[#e07b1a] font-semibold hover:underline">
                landscaping blog
              </Link>{' '}
              for more on how landscapes, drainage, and grade behave in this climate.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Frequently Asked Questions
            </h2>
            <div className="space-y-6 mb-5">
              {faqs.map((faq) => (
                <div key={faq.q}>
                  <h3 className="text-lg font-heading font-bold text-[#0f1d3a] tracking-wider mb-2">
                    {faq.q}
                  </h3>
                  <p
                    className="text-[#1a1a1a] text-base leading-relaxed"
                    style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
                  >
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-14 p-8 text-center" style={{ backgroundColor: '#f5f0e8' }}>
              <div className="amber-bar centered" />
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Ready to Reimagine Your Landscape?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                Request a free, no-obligation estimate for landscape design and installation in
                Lynn, MA and across the North Shore. We respond within 24 hours.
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