import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { howLongHardscapingTakePost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `There is no single answer to how long hardscaping takes in Massachusetts, and a duration given over the phone is a guess. The same paver patio or retaining wall can run very differently from one property to the next. What is predictable is the order of the work: consultation, on-site estimate, permitting where required, excavation and grading, base preparation and compaction, installation, and a final walkthrough. What varies is permitting, weather and ground conditions, material availability, site access, and the scope itself. RMS Landscaping & Construction does not quote a duration before someone has walked the property; the estimate follows the on-site visit.`;

const headingClass =
  'text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4';

const subheadingClass =
  'text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3 mt-6';

const bodyStyle = { fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' };

const paragraphClass = 'text-[#1a1a1a] text-base leading-relaxed mb-5';

const linkClass = 'text-[#e07b1a] font-semibold hover:underline';

const listClass =
  'text-[#1a1a1a] text-base leading-relaxed mb-5 space-y-3 list-disc pl-5';

export default function HowLongDoesHardscapingTakeMassachusettsPost() {
  useEffect(() => {
    document.title = post.seoTitle;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute(
      'content',
      'No single number answers how long hardscaping takes in Massachusetts. Here is the order of the work and what stretches a project.',
    );

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'How Long Does Hardscaping Take in Massachusetts?',
      description:
        'No single number answers how long hardscaping takes in Massachusetts. Here is the order of the work and what stretches a project.',
      datePublished: '2026-12-18',
      dateModified: '2026-12-18',
      author: {
        '@type': 'Organization',
        name: 'RMS Landscaping & Construction',
      },
      publisher: {
        '@type': 'Organization',
        name: 'RMS Landscaping & Construction',
        logo: {
          '@type': 'ImageObject',
          url: 'https://storage.readdy-site.link/project_files/9c0e7ba3-fbc3-4d2a-a826-3d1303d6cc80/497915c9-6dc0-4339-9fb3-9a37ede46872_compressed_ChatGPT-Image-Jul-2-2026-08_47_39-PM.webp',
        },
      },
      image: post.thumbnail,
      mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
      articleBody,
      keywords:
        'how long does hardscaping take massachusetts, hardscaping project timeline Massachusetts, paver patio installation timeline North Shore, retaining wall project timeline Lynn MA, RMS Landscaping and Construction',
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'blogposting-schema';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const existing = document.getElementById('blogposting-schema');
      if (existing) existing.remove();
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Article hero */}
        <section
          className="relative pt-40 pb-24 overflow-hidden"
          style={{ backgroundColor: '#0f1d3a' }}
        >
          <img
            src={post.thumbnail}
            alt={post.thumbnailAlt}
            width="1600"
            height="900"
            className="absolute inset-0 w-full h-full object-cover object-top opacity-30"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(15,29,58,0.92) 0%, rgba(15,29,58,0.78) 100%)',
            }}
          />
          <div className="container relative">
            <span className="inline-block bg-[#e07b1a] text-[#0f1d3a] text-xs font-heading font-bold uppercase tracking-wider px-3 py-1 mb-5">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-white tracking-wider leading-tight max-w-3xl">
              How Long Does Hardscaping Take in Massachusetts?
            </h1>
            <div
              className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-6 text-white/70 text-sm"
              style={bodyStyle}
            >
              <span className="flex items-center gap-2">
                <i className="ri-calendar-line text-[#e07b1a] w-4 h-4 flex items-center justify-center" />
                {post.dateLabel}
              </span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span className="flex items-center gap-2">
                <i className="ri-time-line text-[#e07b1a] w-4 h-4 flex items-center justify-center" />
                {post.readTime}
              </span>
              <span className="w-1 h-1 rounded-full bg-white/40" />
              <span>By RMS Landscaping &amp; Construction</span>
            </div>
          </div>
        </section>

        {/* Article body */}
        <article className="py-16 md:py-20 bg-white">
          <div className="container max-w-[760px]">
            <p className={paragraphClass} style={bodyStyle}>
              There is no single answer to how long hardscaping takes in Massachusetts, and a
              duration handed to you over the phone is a guess dressed up as a schedule. The same
              paver patio or retaining wall can run very differently from one property to the next.
              What is predictable is the order of the work. What varies is permitting, weather and
              ground conditions, material availability, site access, and the scope itself. RMS
              Landscaping &amp; Construction does not quote a duration before someone has walked
              the property — the estimate follows the on-site visit, because until the grade, the
              soil and the access have been seen, there is nothing real to schedule against.
            </p>
            <p className={paragraphClass} style={bodyStyle}>
              What follows is the honest version: the sequence every project moves through, the
              handful of things that actually stretch it, and what you can do on your side to keep
              a project from losing weeks it did not need to lose.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>The Order Every RMS Project Follows</h2>
            <p className={paragraphClass} style={bodyStyle}>
              The stages are the same whether the job is a patio, a walkway, a wall or a full
              outdoor room. What changes is how much work each stage carries.
            </p>

            <h3 className={subheadingClass}>1. The free consultation</h3>
            <p className={paragraphClass} style={bodyStyle}>
              It starts with a call or a form submission: what you want built, roughly when, and
              what the space is meant to do. There is no obligation and no pressure at this stage —
              the purpose is to understand the project well enough to schedule a site visit that is
              actually useful.
            </p>

            <h3 className={subheadingClass}>2. The on-site estimate</h3>
            <p className={paragraphClass} style={bodyStyle}>
              Someone walks the property. This is where the real information appears: the grade,
              the soil, how a machine reaches the work area, what has to be removed, and where
              water currently goes. A free, detailed written estimate follows within 48 hours of
              that visit, breaking down materials, labor, timeline and site-prep requirements.
            </p>

            <h3 className={subheadingClass}>3. Permitting, where it applies</h3>
            <p className={paragraphClass} style={bodyStyle}>
              Not every project needs a permit, but structural work often does. RMS pulls the
              permits structural work requires, including retaining walls over four feet and
              significant grade changes. Our article on{' '}
              <Link to="/blog/retaining-wall-permit-massachusetts" className={linkClass}>
                whether a retaining wall needs a permit in Massachusetts
              </Link>{' '}
              covers how that decision is usually made.
            </p>

            <h3 className={subheadingClass}>4. Excavation and grading</h3>
            <p className={paragraphClass} style={bodyStyle}>
              Material comes out and the subgrade is shaped. On a sloped lot this is substantial
              work in its own right, because the finished surface has to sit at the right height
              and drain away from the house. Cut-and-fill, hauling, and unforeseen buried material
              all live in this stage.
            </p>

            <h3 className={subheadingClass}>5. Base preparation and compaction</h3>
            <p className={paragraphClass} style={bodyStyle}>
              The aggregate base goes in and gets compacted in lifts. This is the stage nobody sees
              later and the reason RMS does not cut corners on compaction, base preparation or
              drainage — the full explanation is in our post on{' '}
              <Link
                to="/blog/paver-patio-base-preparation-massachusetts"
                className={linkClass}
              >
                paver patio base preparation in Massachusetts
              </Link>
              .
            </p>

            <h3 className={subheadingClass}>6. Installation</h3>
            <p className={paragraphClass} style={bodyStyle}>
              Pavers are laid in the chosen pattern and cut at the edges, or wall units are stacked
              and capped. This is the part that visibly moves, and it usually feels faster than the
              days that preceded it — which is exactly the trade you want to have made.
            </p>

            <h3 className={subheadingClass}>7. The final walkthrough</h3>
            <p className={paragraphClass} style={bodyStyle}>
              The job is reviewed with you on site before it is called done, so anything that needs
              attention is addressed while the crew is still there rather than becoming a phone
              call later.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>What Actually Stretches a Project</h2>
            <p className={paragraphClass} style={bodyStyle}>
              When a project takes longer than expected, it is rarely the installation. It is one
              of these five things.
            </p>
            <ul className={listClass} style={bodyStyle}>
              <li>
                <strong>Permitting and town approval.</strong> Where a project falls under town
                review, the timing belongs to the town, not the contractor. Plans get filed,
                questions come back, and the answer sets the start date. No one can honestly
                compress that, and anyone who promises to is promising something outside their
                control.
              </li>
              <li>
                <strong>Weather and ground conditions.</strong> Massachusetts gives you saturated
                spring ground, frozen winter subgrade, and heavy rain that turns excavation into a
                mess. Work that can proceed in one condition cannot always proceed in another — a
                base cannot be compacted properly over frozen or soup-wet material, and pushing
                ahead anyway is how a patio fails early.
              </li>
              <li>
                <strong>Material lead times.</strong> Pavers and stone come from New England
                suppliers, and a specific color, size or blend may not be sitting on a shelf. A
                standard paver run and a specialty blend are two different waits — which is one
                good reason material decisions belong before the start date, not during the build.
              </li>
              <li>
                <strong>Site access and how much ground has to move.</strong> A flat backyard with
                a driveway alongside it is a different job from a terraced slope where material has
                to be moved by hand, or a tight side yard with no machine access. The bigger the
                grade change, the more excavation and hauling the schedule has to absorb.
              </li>
              <li>
                <strong>Scope changes mid-project.</strong> Adding a step, extending a wall,
                switching a pattern after the base is laid — each one resets part of the sequence.
                RMS discusses changes openly and provides updated pricing before work continues, so
                you always know what a change does to cost and to timing before it happens.
              </li>
            </ul>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Why the Base Stage Is the One Not to Rush</h2>
            <p className={paragraphClass} style={bodyStyle}>
              Here is the trade-off worth understanding. The slowest-looking part of a hardscaping
              project is the part under the finished surface: excavation, proper depth, aggregate
              placed in lifts, compaction, and grading that sheds water. It produces no photograph
              and no visible progress. It is also the only thing standing between your patio and
              New England freeze-thaw cycles.
            </p>
            <p className={paragraphClass} style={bodyStyle}>
              A patio built quickly on a marginal base looks finished on day one and behaves
              normally for a season or two. Then water finds a low spot, the base loosens, pavers
              rock, joints open, and the repair means removing and rebuilding the surface — costing
              more than the base would have. Compressing the base stage to save a few days is the
              least useful trade available on a hardscaping project.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>What You Control</h2>
            <p className={paragraphClass} style={bodyStyle}>
              A good part of any schedule sits with the homeowner, and it is simpler than it
              sounds.
            </p>
            <ul className={listClass} style={bodyStyle}>
              <li>
                <strong>Make material and design decisions before the start.</strong> Paver
                selection, pattern, wall material and color are the decisions with lead times
                attached. Settle them at the estimate stage and the build does not have to pause
                for them.
              </li>
              <li>
                <strong>Clear access to the work area.</strong> Vehicles out of the way, gates
                unlocked, and a clear path for material and machines. Access problems cost time
                every single day they exist.
              </li>
              <li>
                <strong>Have one decision-maker available.</strong> When two people have to agree
                before anything is confirmed, small questions turn into overnight delays.
              </li>
              <li>
                <strong>Settle the scope up front.</strong> Decide about the step, the border, the
                lighting sleeve and the bed edging before work starts rather than while it is
                underway.
              </li>
            </ul>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>When a Smaller First Phase Makes More Sense</h2>
            <p className={paragraphClass} style={bodyStyle}>
              Sometimes the honest answer is not &quot;how long will it take,&quot; but &quot;what
              should be built first.&quot; If the budget points at a larger project and the timing
              is tight, building one section completely and correctly — the patio, with the wall
              and planting added later — usually beats compressing the base work on the whole thing
              to fit everything in. The phased version has a sound patio at the end of it; the
              compressed version has a patio that has to be opened up again in a few years.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>What a Good Estimate Tells You About Timing</h2>
            <p className={paragraphClass} style={bodyStyle}>
              A credible schedule is written down and tied to the work. The four-part breakdown RMS
              provides — materials, labor, timeline and site-prep requirements — is what makes that
              possible, because the timeline refers to stages you can see in the document rather
              than a single number pulled out of the air.
            </p>
            <p className={paragraphClass} style={bodyStyle}>
              Two things to treat with care. A firm duration offered before anyone has stood on the
              property is not a schedule, it is a sales number. And a timeline on paper that has no
              relationship to permitting or material lead time is likely to move the moment either
              one applies. Ask what the estimate assumes, and you will know how much weight to put
              on the dates.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Next Step</h2>
            <p className={paragraphClass} style={bodyStyle}>
              RMS Landscaping &amp; Construction builds paver patios, walkways and driveways,
              retaining walls, landscape design and installation, grading and excavation, garden
              beds and mulching, and outdoor construction — steps, outdoor kitchens and fire pit
              areas — for residential and commercial properties across Lynn and the North Shore:
              Saugus, Revere, Swampscott, Nahant, Lynnfield, Peabody, Salem and surrounding
              communities. The company is fully licensed and fully insured, with general liability
              and workers compensation coverage, and has completed over 500 projects across the
              North Shore.
            </p>
            <p className={paragraphClass} style={bodyStyle}>
              Estimates are free, detailed and delivered within 48 hours of the on-site visit, with
              no high-pressure sales tactics and no hidden fees. Call{' '}
              <strong>(334) 769-6576</strong> or request a free estimate through our{' '}
              <Link to="/#contact" className={linkClass}>
                contact form
              </Link>
              , and see what{' '}
              <Link to="/paver-patios" className={linkClass}>
                paver patio installation
              </Link>{' '}
              and{' '}
              <Link to="/retaining-walls" className={linkClass}>
                retaining wall construction
              </Link>{' '}
              include in the scope.
            </p>

            {/* Inline CTA */}
            <div className="mt-14 p-8 text-center" style={{ backgroundColor: '#f5f0e8' }}>
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Get a Timeline for Your Project
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={bodyStyle}
              >
                We&apos;ll walk the property, look at the grade and access, and send a written
                estimate that spells out the stages — free, within 48 hours.
              </p>
              <Link to="/#contact" className="btn-primary">
                REQUEST A FREE ESTIMATE
              </Link>
            </div>

            <p className="mt-8">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-heading font-bold uppercase tracking-wider text-[#0f1d3a] hover:text-[#e07b1a] transition-colors"
              >
                <i className="ri-arrow-left-line w-4 h-4 flex items-center justify-center" />
                Back to all articles
              </Link>
            </p>
          </div>
        </article>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}