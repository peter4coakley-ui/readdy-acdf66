import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';

const siteUrl = 'https://rmslandscapeconstruction.com';
const pageUrl = `${siteUrl}/retaining-walls`;
const title = 'Retaining Wall Installation Lynn MA | RMS Landscaping and Construction';
const metaDescription =
  'Retaining wall installation in Lynn, MA and the North Shore by RMS Landscaping & Construction. Natural stone and concrete block walls built to hold grade through New England winters.';

const faqs = [
  {
    q: 'What factors affect the cost of a retaining wall in Lynn, MA?',
    a: 'The biggest drivers are the wall height and total length, the material you choose, and how much site preparation the property needs. Height matters most because taller walls require more base, more material, and often engineering. Access is another factor — a tight backyard or a steep slope means more careful handling of material and spoils. Drainage requirements and whether a permit is involved also shape the estimate. We walk the property first, then give you a written estimate that breaks out materials, labor, timeline, and site prep.',
  },
  {
    q: 'How long does retaining wall installation take?',
    a: 'Most residential walls take a few days to a couple of weeks of active construction, depending on length, height, material, and access. A short garden-height wall can move quickly; a long, tall wall on a difficult slope with significant excavation takes longer. We give you a realistic timeline in the written estimate rather than an optimistic guess, and we keep you updated on progress daily.',
  },
  {
    q: 'Do I need a permit for a retaining wall in Massachusetts?',
    a: 'It depends on the wall. Walls over four feet tall and projects involving significant grade changes generally require town approval, and local rules vary from town to town. We pull all necessary permits for structural work as part of the project, so you are not left coordinating with the building department yourself. If your wall does not require a permit, we will tell you that too.',
  },
  {
    q: 'Can an old timber retaining wall be replaced?',
    a: 'Yes, and it is one of the most common projects we take on. Timber walls have a limited lifespan in New England — rot, frost heaving, and soil pressure eventually bow or collapse them. We remove the failing structure, address the drainage that likely caused the problem, and rebuild in natural stone or concrete block segmental systems that are built to hold grade for decades rather than years.',
  },
];

export default function RetainingWalls() {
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
      name: 'Retaining Wall Installation',
      serviceType: 'Retaining Wall Installation',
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
        'Marblehead, MA',
        'Danvers, MA',
        'Beverly, MA',
        'Middleton, MA',
      ],
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'retaining-walls-schema';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const existing = document.getElementById('retaining-walls-schema');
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
            src="https://readdy.ai/api/search-image?query=Natural%20stone%20retaining%20wall%20terraced%20into%20a%20sloped%20New%20England%20backyard%2C%20dry-stacked%20granite%20blocks%20with%20plantings%20cascading%20over%20the%20wall%20top%2C%20stone%20steps%20leading%20up%20the%20grade%2C%20green%20lawn%20above%20and%20mulched%20bed%20below%2C%20warm%20late%20afternoon%20light%2C%20professional%20landscape%20photography%2C%20crisp%20detail%2C%20rich%20earthy%20tones&width=1600&height=900&seq=service-retaining-walls-hero-01&orientation=landscape"
            alt="Retaining wall installation with natural stone in Lynn, MA"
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
              Retaining Wall Installation in Lynn, MA &amp; the North Shore
            </h1>
            <p
              className="text-white/75 text-base md:text-lg leading-relaxed max-w-2xl mt-6"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Engineered retaining walls in natural stone and concrete block, built to hold grade
              on North Shore slopes and survive Massachusetts freeze-thaw cycles.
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
              RMS Landscaping &amp; Construction builds retaining walls in natural stone and
              concrete block segmental systems for residential and commercial properties. We are
              based in Lynn, MA and install walls across the North Shore, from Saugus and Revere
              to Marblehead, Danvers, Beverly, and Middleton. Every wall we build starts with the
              part you never see — a proper footing, compacted base, and drainage — because that
              is what keeps a wall standing through New England winters.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              What a Retaining Wall Does on a Sloped North Shore Property
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Much of Lynn and the surrounding towns sits on grade, and grade is the reason most
              retaining walls exist. A wall does three jobs at once. It holds soil back so a
              slope stays where it belongs instead of creeping downhill with every spring thaw.
              It converts unusable slope into flat, usable yard — a lawn a family can actually
              use, a level spot for a patio or fire pit area. And it manages water, guiding
              runoff where you want it instead of letting it saturate the soil, wash out beds, or
              push against a foundation.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Done well, a wall also frames the landscape. Terraced beds, stone steps up a grade,
              and capped walls read as intentional design rather than a fix. That is why we treat
              a retaining wall as part of the whole property rather than a standalone structure —
              it usually works best in conversation with a{' '}
              <Link to="/paver-patios" className="text-[#e07b1a] font-semibold hover:underline">
                paver patio
              </Link>{' '}
              or a regraded lawn.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Natural Stone vs. Concrete Block Segmental Walls
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              These are the two systems we build, and the right choice depends on the site, the
              load, and the look you want.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Natural Stone
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Natural stone is the choice when appearance carries equal weight with structure.
              Granite and fieldstone give a wall depth, texture, and a sense of permanence that no
              manufactured unit can match, and it suits the older homes and established
              neighborhoods throughout Lynn and the North Shore. Natural stone works best for
              garden-height walls, terraces, and decorative retaining features where the wall is
              meant to be seen. It demands more skilled labor and more time, and at greater
              heights it typically needs engineering and a reinforced design.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Concrete Block Segmental Walls
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Segmental block systems are engineered, interlocking units designed specifically to
              retain soil. They are the practical answer for taller walls, longer runs, and any
              situation where structural performance matters more than hand-laid character. The
              units stack and pin together, geogrid reinforcement can be added as height
              increases, and the finished wall can be capped and faced in a range of textures —
              including profiles that read convincingly as stone. They install faster and more
              predictably than natural stone, which is why they are our default for larger grade
              changes.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              What Goes Behind the Wall
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A retaining wall is mostly hidden, and that hidden portion is what determines
              whether it lasts ten years or fifty. Four things matter:
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Footing
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The base course has to sit on something stable and level, set below the frost line
              where required. A wall built on disturbed or organic soil will move, no matter how
              good the block looks on the outside.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Compacted Base and Backfill
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              We excavate to the required depth, then place and compact granular base material in
              lifts. Compaction is done in stages, not in one pass — that is what prevents
              settling later. Behind the wall, free-draining gravel backfill relieves pressure on
              the structure.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Drainage
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Most retaining wall failures are water failures. Saturated soil is dramatically
              heavier than dry soil, and when it freezes and expands, the pressure multiplies. We
              install perforated drain pipe, filter fabric, and clean stone behind the wall, with
              outlets that move water away from the structure. A wall without drainage is a wall
              on a timer.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Freeze-Thaw
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Massachusetts cycles between freezing and thawing repeatedly through winter and
              early spring. Each cycle moves water, and moving water moves soil. We build to
              withstand harsh Massachusetts winters and freeze-thaw cycles — deeper base, proper
              compaction, and drainage designed for the site rather than a generic template. You
              can read more about how water behaves on local properties in our post on{' '}
              <Link
                to="/blog/yard-drainage-solutions-massachusetts"
                className="text-[#e07b1a] font-semibold hover:underline"
              >
                yard drainage problems in Massachusetts
              </Link>
              .
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Massachusetts Permitting
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Retaining walls are regulated because they are structures that hold load, and a
              failure can damage property or injure someone. In Massachusetts, a wall over four
              feet tall, or any project involving a significant grade change, generally requires
              town approval — and requirements differ between Lynn, Saugus, Swampscott, and every
              other municipality. We handle all necessary permits for structural work as part of
              the job, so you are not the one chasing signatures at the building department.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              If your wall is closer to property lines, taller than four feet, or holds back a
              meaningful amount of soil, expect permitting to be part of the conversation from the
              first visit. We would rather identify that early than discover it mid-project. For a
              closer look at how the process works, see our post on{' '}
              <Link
                to="/blog/retaining-wall-permit-massachusetts"
                className="text-[#e07b1a] font-semibold hover:underline"
              >
                retaining wall permits in Massachusetts
              </Link>
              .
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Signs Your Property Needs a Retaining Wall
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Grade problems announce themselves if you know what to look for. Watch for:
            </p>
            <ul className="space-y-3 mb-5">
              {[
                'Erosion — soil washing off a slope, exposed roots, or gullies forming after heavy rain.',
                'A lawn that stays soggy long after the rest of the yard has dried out.',
                'Mulch and soil washing onto a walkway or driveway, or a patio edge starting to undercut.',
                'A timber wall that is bowing, leaning, rotting at the base, or has lost its backfill.',
                'Water pooling against a foundation or seeping into a basement after storms.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <i className="ri-check-line text-[#e07b1a] text-lg mt-0.5 w-5 h-5 flex items-center justify-center flex-shrink-0" />
                  <span
                    className="text-[#1a1a1a] text-base leading-relaxed"
                    style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              When Repair Beats a Rebuild
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              We will tell you honestly when a wall does not need to be replaced. A stone wall
              with a few settled capstones, a short section of block that shifted, or a wall whose
              only real problem is a clogged drain can often be repaired and repointed for far
              less than a rebuild. The rule of thumb: if the wall is structurally sound and the
              failure is local or drainage-related, repair is usually the right call. If the wall
              is bowing along its length, sitting on a base that was never built properly, or made
              of timber that has passed its service life, patching only buys a season or two — and
              a rebuild costs less than doing the work twice.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Our Four-Step Process
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The same process applies whether the project is a single garden wall or a terraced
              grade change with steps.
            </p>
            <ol className="space-y-4 mb-5">
              {[
                {
                  title: 'Free Consultation',
                  body: 'We talk through the problem, the slope, and what you want the space to do. No obligation, no pressure.',
                },
                {
                  title: 'On-Site Written Estimate in 24–48 Hours',
                  body: 'We visit the property, assess grade and access, and deliver a detailed written estimate within 24 to 48 hours that breaks out materials, labor, timeline, and site prep.',
                },
                {
                  title: 'Installation',
                  body: 'Our crew handles excavation, base and compaction, drainage, and the wall itself with clean job-site practices and daily progress updates. Permits are pulled where structural work requires them.',
                },
                {
                  title: 'Final Walkthrough',
                  body: 'We walk the finished wall with you to confirm alignment, cap, drainage outlets, and finish details meet our standards — and yours.',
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

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              The Towns We Serve
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              We are based in Lynn, MA and build retaining walls across the North Shore, including{' '}
              <strong>Saugus</strong>, <strong>Revere</strong>, <strong>Swampscott</strong>,{' '}
              <strong>Nahant</strong>, <strong>Lynnfield</strong>, <strong>Peabody</strong>,{' '}
              <strong>Salem</strong>, <strong>Marblehead</strong>, <strong>Danvers</strong>,{' '}
              <strong>Beverly</strong>, and <strong>Middleton</strong>. Coastal towns bring their
              own conditions — salt spray, wind, and sandy soils — and we build for those as well
              as for the clay-heavy inland grade. With over 500 completed projects, 10+ years of
              experience, and a crew that averages 8+ years in the field, we know how walls
              behave in this climate. Take a look at{' '}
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
              for more on how walls, drainage, and grade behave in this climate.
            </p>

            {/* CTA */}
            <div className="mt-14 p-8 text-center" style={{ backgroundColor: '#f5f0e8' }}>
              <div className="amber-bar centered" />
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Ready for a Wall That Holds?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                Request a free, no-obligation estimate for retaining wall installation in Lynn,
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