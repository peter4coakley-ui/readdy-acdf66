import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { howLongPaverPatioLastPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `A paver patio built on a properly excavated, correctly compacted base with the right slope and a solid edge restraint is a surface measured in decades, not years. Most paver failures we are called out to look at trace back to the base, the drainage, or the edge restraint — not to the pavers themselves. RMS Landscaping & Construction builds patios with the compaction, base preparation and drainage that are needed for the work to perform for 20+ years in Massachusetts conditions.`;

const headingClass =
  'text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4';

const subheadingClass =
  'text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3 mt-6';

const bodyStyle = { fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' };

const linkClass = 'text-[#e07b1a] font-semibold hover:underline';

export default function HowLongDoesPaverPatioLastMassachusettsPost() {
  useEffect(() => {
    document.title = post.seoTitle;

    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'description');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', post.excerpt);

    const schema = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: 'How Long Does a Paver Patio Last in Massachusetts?',
      description: post.excerpt,
      datePublished: '2026-11-12',
      dateModified: '2026-11-12',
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
        'how long does a paver patio last, paver patio lifespan Massachusetts, paver installation Lynn MA, freeze-thaw base preparation, North Shore hardscaping',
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
              {post.title}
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
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              A paver patio built on properly excavated, correctly compacted base with the right
              slope and a solid edge restraint is a decades-long surface. Almost every failing
              patio we get called out to look at in Massachusetts traced its problem back to the
              base, the drainage, or the edge — not to the pavers themselves. That&apos;s the
              whole answer in one line: the pavers are the part you see, and the part that
              determines lifespan is buried underneath them. RMS builds patios with the
              compaction, base preparation, and drainage required for performance over 20+ years.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              The rest of this page is the detail behind that answer — what sits under a patio,
              what actually fails first in New England, and what you can realistically do as an
              owner to protect the investment.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>The Layers Under a Patio, and What Each One Does</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              A paver patio is a layered system. Each layer has one job, and skipping or thinning
              any of them moves the failure forward by years.
            </p>
            <ul
              className="text-[#1a1a1a] text-base leading-relaxed mb-5 space-y-2 list-disc pl-5"
              style={bodyStyle}
            >
              <li>
                <strong>Excavation.</strong> Soil is removed to a depth that fits the full build
                up. On a sloped North Shore property this is also where grade gets corrected, and
                where an under-designed excavation forces every layer above it to be too thin.
              </li>
              <li>
                <strong>Compacted gravel base.</strong> This is the structural layer — the part
                that spreads the load and, in our climate, the part that has to stay stable when
                water moves through it. It is placed in lifts and compacted as it goes, not
                dumped and tamped once at the end.
              </li>
              <li>
                <strong>Bedding layer.</strong> A thin, screeded layer that gives the pavers an
                even seat and lets them interlock. It is not a leveling patch for a base that
                wasn&apos;t built right.
              </li>
              <li>
                <strong>Pavers.</strong> The wear surface. Interlocking patterns — herringbone,
                running bond, or a custom layout — spread foot traffic and vehicle loads across
                many units instead of one.
              </li>
              <li>
                <strong>Edge restraint.</strong> The most underrated component. Without a proper
                restrained edge, the field spreads outward over time, joints open, and the whole
                surface loosens from the perimeter inward.
              </li>
              <li>
                <strong>Joint sand.</strong> Locks the units together and keeps water from
                pouring straight into the bedding layer. It is a wear item and it needs topping
                up over the years.
              </li>
            </ul>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              When someone tells you their patio &quot;only lasted eight years,&quot; the story
              is usually in that list — a shallow base, an unrestrained edge, or joints that
              were never maintained. The pavers are still fine.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>
              Why Massachusetts Freeze-Thaw Cycles Are the Real Test
            </h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              A paver patio in a mild climate gets away with things a patio here cannot. Water
              enters the base, freezes, expands, and pushes. Then it thaws, the support drops
              away, and the surface above moves. That cycle repeats many times between November
              and March — and each time it works on whatever weakness the build already has.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Water is the mechanism behind nearly every failure: heaving at a low corner, joints
              opening, edging lifting, pavers rocking underfoot, a spot that ponds after rain and
              never seems to dry. A patio that drains correctly has far less to worry about from
              frost than one that traps water against the house or in a low corner of the yard.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              This is also why base depth matters more here than in most of the country. Our
              stated standard never changes with the season: correct compaction, base
              preparation, and drainage are not optional steps.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>How Base Depth and Compaction Decide Lifespan</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Two patios can use the same pavers, the same pattern, and the same square footage
              and end up with completely different lifespans, because of what happened in the
              first two days of the job.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Base depth is set by what the surface has to carry and what the soil beneath it
              does — a pedestrian patio over stable soil and a patio that takes a vehicle are not
              the same build, and a site with soft or clay-heavy subsoil needs more than a dry,
              well-draining one. Compaction is about how that material is placed: thin lifts,
              mechanical compaction, moisture controlled well enough that the stone actually
              densifies. Stone that goes down in one deep pass and gets tamped from the top looks
              the same on day one and behaves nothing like it after two winters.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              You cannot inspect this after the fact. It is why the estimate conversation and the
              contractor&apos;s reputation matter more than the paver sample you like.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Why Slope, Drainage, and Downspouts Matter</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              A patio should shed water, not hold it. That means a consistent pitch built into
              the surface and into the base below it, and a plan for where the water goes once it
              leaves the patio. On North Shore properties the answer is often less obvious than
              it looks: a low back yard, a neighboring grade that drains toward you, or a
              downspout that dumps at the patio edge and saturates the base from the side.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              That is why drainage gets planned in the same conversation as the patio. If the
              yard already holds water, paving over it without addressing the water just gives
              the water a hard surface to sit on. Where a site needs grade correction or a
              drainage fix, that is{' '}
              <Link to="/#services" className={linkClass}>
                grading and excavation work
              </Link>{' '}
              that belongs in the scope — and in the estimate — before the first paver goes down.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Which Paver Materials Hold Up Here</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              We install premium pavers from New England suppliers, including Unilock and
              Techo-Bloc, along with natural stone and commercial-grade concrete blocks. All of
              them are proven in this climate — the differences between them are about look,
              feel, and how they age, more than about one being unfit for a Massachusetts winter.
            </p>
            <ul
              className="text-[#1a1a1a] text-base leading-relaxed mb-5 space-y-2 list-disc pl-5"
              style={bodyStyle}
            >
              <li>
                <strong>Manufactured concrete pavers (Unilock, Techo-Bloc).</strong> Consistent
                in size and color, engineered for freeze-thaw exposure, and available in a wide
                range of styles and patterns. The practical default for most residential patios.
              </li>
              <li>
                <strong>Natural stone.</strong> Each piece is different, which is the appeal.
                Heavier and typically set differently, and the character of the surface changes
                as it weathers. Some stones are more porous than others and want more attention
                in winter.
              </li>
              <li>
                <strong>Concrete block units.</strong> A structurally solid, cost-effective
                material that reads more utilitarian. Often the right answer for certain
                structural or utility applications rather than a finished living surface.
              </li>
            </ul>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Our masons and landscapers average 8+ years of hands-on experience, which matters
              most in how these materials get laid — not in which one you pick. A well-built
              patio in a mid-range paver will outlast a badly built one in an expensive stone,
              every time.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>What Actually Shortens a Patio&apos;s Life</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              These are the recurring causes we see, in rough order of how much damage they do.
            </p>
            <ul
              className="text-[#1a1a1a] text-base leading-relaxed mb-5 space-y-2 list-disc pl-5"
              style={bodyStyle}
            >
              <li>
                <strong>A shallow or uncompacted base.</strong> The single biggest factor. It
                cannot be fixed from above, and resanding does nothing for it.
              </li>
              <li>
                <strong>Poor drainage or a patio that holds water.</strong> Every freeze-thaw
                cycle works harder on a saturated base.
              </li>
              <li>
                <strong>Missing or failed edge restraint.</strong> The patio slowly spreads, and
                the perimeter is where the loosening starts.
              </li>
              <li>
                <strong>Winter practices.</strong> Steel plow blades catching joints and edges
                cause real damage, and rock salt is hard on the surface. Plastic-edged shovels
                and a little care around the perimeter go a long way; sand or a paver-safe
                de-icer is gentler than salt.
              </li>
              <li>
                <strong>Neglected joint sand.</strong> Once joints wash low, water moves straight
                into the bedding layer instead of shedding off the surface.
              </li>
            </ul>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>What Routine Care Helps, and What to Expect Over Time</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Paver patios are not maintenance-free, and anyone who tells you otherwise is
              selling. But the maintenance is modest and it directly protects lifespan.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Sweep or blow off debris so soil and grit don&apos;t collect in joints. Keep joints
              topped up with the appropriate sand — check them after winter, when the freeze-thaw
              season has done its work. Keep water moving away: make sure downspouts discharge
              clear of the patio, that gutter outlets aren&apos;t clogging, and that a low corner
              isn&apos;t quietly collecting water all season. Clean spills and organic staining
              before they set. Watch the edges after winter; a small amount of movement caught
              early is a small repair.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Over the years, expect the surface to weather and the color to settle — that is
              normal, not failure. Expect joint sand to need replenishing more than once. What
              you should not expect on a properly built patio is a wavy surface, pavers rocking
              underfoot, or water pooling against the house.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>When to Repair, and When to Rebuild</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              The honest dividing line is whether the base is sound. If the surface is intact,
              the joints just need sand, and the drainage is working, you&apos;re looking at
              maintenance. If a localized area has settled — often right where a downspout
              discharges or where a subsoil pocket was missed — that can usually be lifted,
              re-based, and relaid without touching the rest of the patio.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              If the movement is widespread, if the patio ponds in multiple places, if the edge
              has let go along a whole run, or if the base was shallow to begin with, resanding
              is throwing good money at a symptom. Those are rebuild conversations — and it is
              worth having them honestly before the season starts rather than after another
              winter.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Where a patio has been failing for years because of yard grade, the right fix is
              usually not just the patio. It is the patio plus the grade. That may mean a{' '}
              <Link to="/retaining-walls" className={linkClass}>
                retaining wall
              </Link>{' '}
              to hold a corrected slope, or a drainage solution that keeps water from arriving at
              all. If you&apos;re not sure which situation you&apos;re in, our{' '}
              <Link to="/faq" className={linkClass}>
                frequently asked questions
              </Link>{' '}
              cover how estimates and site visits work.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Frequently Asked Questions</h2>

            <h3 className={subheadingClass}>Does a nicer paver mean a longer-lasting patio?</h3>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Not on its own. All the pavers we install — Unilock, Techo-Bloc, natural stone,
              concrete block — are durable materials. What separates a twenty-year patio from an
              eight-year one is the base, compaction, drainage, and edge restraint underneath
              them.
            </p>

            <h3 className={subheadingClass}>
              Can a failing patio be re-based instead of fully replaced?
            </h3>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Sometimes. If the problem is a defined area — a settled corner, a spot where water
              was concentrated — the pavers can often be lifted, the base corrected, and the
              surface relaid. If movement is widespread or the original base was shallow, a
              rebuild is the more honest recommendation. The site visit is what tells you which.
            </p>

            <h3 className={subheadingClass}>
              Will a patio built over an existing one last as long?
            </h3>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              We don&apos;t build over an old surface. The new patio&apos;s lifespan depends
              entirely on a base that we excavated, graded, and compacted, and that isn&apos;t
              possible on top of material whose condition and depth are unknown. Building on the
              old layer is exactly how a new patio inherits an old failure.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Getting a Straight Answer for Your Patio</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              RMS Landscaping &amp; Construction is based in Lynn and builds paver patios across
              the North Shore including Saugus, Revere, Swampscott, Nahant, Lynnfield, Peabody,
              and Salem, for residential and commercial properties. We&apos;re fully licensed and
              fully insured, carrying general liability and workers compensation coverage, and we
              pull the permits structural work requires — including retaining walls over four feet
              and significant grade changes.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Estimates are free and detailed, delivered within 24–48 hours of the on-site visit,
              and they break down materials, labor, timeline, and site-prep requirements so you
              can see what the base actually involves. No hidden fees, and if the scope changes
              mid-project, we discuss updated pricing with you before the work continues. If you
              want a straight read on what your site needs — and how to get the most years out of
              a patio — call <strong>(334) 769-6576</strong> or request a free estimate through
              our{' '}
              <Link to="/#contact" className={linkClass}>
                contact form
              </Link>
              .
            </p>

            {/* Inline CTA */}
            <div className="mt-14 p-8 text-center" style={{ backgroundColor: '#f5f0e8' }}>
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Get a Free Paver Patio Estimate
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={bodyStyle}
              >
                We&apos;ll walk your site, talk through the base and drainage, and give you a
                detailed written estimate at no cost.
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