import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { paverPatioBasePrepPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `A paver patio in Massachusetts sits on a layered base: an excavated subgrade, a compacted aggregate base, a leveling layer, and the pavers themselves, held at the perimeter by an edge restraint. How well that base is built decides whether the patio stays flat and drains through New England freeze-thaw cycles or settles and heaves within a few seasons. Compaction in lifts, correct grading away from the house, and drainage planned together with the base are what RMS Landscaping & Construction means when it says it does not cut corners on compaction, base preparation or drainage.`;

const headingClass =
  'text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4';

const subheadingClass =
  'text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3 mt-6';

const bodyStyle = { fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' };

const paragraphClass = 'text-[#1a1a1a] text-base leading-relaxed mb-5';

const linkClass = 'text-[#e07b1a] font-semibold hover:underline';

const listClass =
  'text-[#1a1a1a] text-base leading-relaxed mb-5 space-y-2 list-disc pl-5';

export default function PaverPatioBasePreparationMassachusettsPost() {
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
      headline: 'Paver Patio Base Preparation in Massachusetts: What to Know',
      description: post.excerpt,
      datePublished: '2026-12-11',
      dateModified: '2026-12-11',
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
        'paver patio base preparation Massachusetts, paver base compaction, crushed stone base for pavers, geotextile under pavers, paver patio base prep Lynn MA, North Shore hardscaping',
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
              Paver Patio Base Preparation in Massachusetts: What to Know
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
              A paver patio sits on a layered base: an excavated subgrade, a compacted aggregate
              base, a thin leveling layer, and the pavers themselves, held at the perimeter by an
              edge restraint. How well that base is built is what decides whether the patio stays
              flat and drains through New England freeze-thaw cycles or settles and heaves within
              a few seasons. The pavers are the visible part; the base is the part that determines
              the outcome. RMS Landscaping &amp; Construction builds patios across Lynn and the
              North Shore, and compaction, base preparation and drainage are the three steps the
              company does not shorten.
            </p>
            <p className={paragraphClass} style={bodyStyle}>
              That is the short answer. What follows is what each layer actually does, why
              compaction gets the weight it does, how drainage and base prep are really one
              decision, and what to look for in the written estimate before you agree to anything.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>What Goes Under a Paver Patio, Layer by Layer</h2>
            <p className={paragraphClass} style={bodyStyle}>
              Every layer has a job. None of them are decoration, and none of them can be
              skipped without the layer above it paying the price.
            </p>

            <h3 className={subheadingClass}>The excavated subgrade</h3>
            <p className={paragraphClass} style={bodyStyle}>
              The soil is dug out to a depth that accounts for the finished surface, the bedding
              layer, the aggregate base, and the thickness of the pavers. Any soft spots, buried
              organic matter, or old walkway left in place has to go, because anything that can
              compress or decay later becomes a dip in the finished patio. If the natural soil is
              poor or the site holds water, that is resolved before the base goes in — not after.
            </p>

            <h3 className={subheadingClass}>The compacted aggregate base</h3>
            <p className={paragraphClass} style={bodyStyle}>
              This is the structural layer: graded crushed stone, placed in lifts and compacted
              mechanically until it is dense and true. It spreads the load of foot traffic, patio
              furniture and people standing at the grill, and it carries water through to the
              subgrade below. Too shallow, and the patio feels the movement in the soil. Too loose,
              and it compacts on its own under use and traffic over time — which shows up as a low
              spot next to the house a year later.
            </p>

            <h3 className={subheadingClass}>The leveling layer</h3>
            <p className={paragraphClass} style={bodyStyle}>
              A thin screeded layer of finer aggregate or sand sits directly under the pavers.
              Its only job is to let the pavers be set to a consistent, even surface. It is not the
              structural support, and it does not compensate for a low base — a thick bedding
              layer is a symptom, not a fix.
            </p>

            <h3 className={subheadingClass}>The edge restraint</h3>
            <p className={paragraphClass} style={bodyStyle}>
              An edge restraint holds the paver field from spreading outward. On a patio without
              it, walking on the field pushes pavers toward the perimeter, joints widen, and the
              surface slowly loosens along the edges. It is the cheapest component on the list and
              one of the most important.
            </p>

            <h3 className={subheadingClass}>The geotextile separation fabric</h3>
            <p className={paragraphClass} style={bodyStyle}>
              A fabric layer is often installed between the subgrade and the aggregate base. It
              keeps fine soil particles from migrating up into the stone, which would otherwise
              fill the voids the base depends on for drainage, and it adds a lateral reinforcement.
              Whether it is used, and which fabric, depends on the soil and the site.
            </p>

            <p className={paragraphClass} style={bodyStyle}>
              One honest caveat: you will find plenty of do-it-yourself guides quoting fixed
              depths as universal rules. They are not. The right depth depends on whether it is a
              patio, a walkway or a driveway, what the soil underneath is doing, and what loads
              the surface will carry. What matters is that the depth is specified for your site
              and written into the estimate, not copied off a chart — and that it is compacted in
              lifts rather than dumped in one deep pile.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Why Compaction Matters Most</h2>
            <p className={paragraphClass} style={bodyStyle}>
              Compaction is invisible in the finished job and it is where most of the value lives.
              Two patios can look identical on the day they are finished and behave entirely
              differently three winters later. The difference is usually how the base was placed.
            </p>
            <p className={paragraphClass} style={bodyStyle}>
              A base spread and compacted in lifts settles predictably and stays where it is put.
              A base dumped in one thick layer and compacted from the top compacts only the upper
              few inches; the material below stays loose and works its way down under the load.
              On a Massachusetts patio the sequence that follows is fairly consistent: the surface
              drops slightly, joints open, one corner starts pooling water, pavers begin to rock
              underfoot, and frost finds the weak spot every winter after that.
            </p>
            <p className={paragraphClass} style={bodyStyle}>
              Frost is what makes this climate unforgiving. Water sitting in an open or loose base
              freezes, expands, and lifts. Then it thaws, and the support underneath has moved.
              Repeat that many times between November and March and a base that was marginal in
              August is a problem by the following spring. Compaction and drainage remove the
              water-holding voids; that is why they are addressed before a single paver goes down.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Drainage and Grading Around the Base</h2>
            <p className={paragraphClass} style={bodyStyle}>
              Base preparation and drainage are not two separate decisions, though they are often
              priced as if they were. The base is how water moves under the patio; the grade is
              where that water goes once it is out. Get one right and the other wrong and the
              patio still fails.
            </p>
            <p className={paragraphClass} style={bodyStyle}>
              The surface should slope away from the house — always — so water leaves the patio
              rather than sitting at the foundation. Beyond the patio edge, the surrounding grade
              has to keep that water moving rather than trapping it against the restraint. And the
              roof water matters: a downspout that discharges at the patio edge is a slow,
              reliable way to undermine it. If your yard already holds water in that area, that is
              a grading and drainage question that has to be solved before the base is built. Our
              article on{' '}
              <Link to="/blog/yard-drainage-solutions-massachusetts" className={linkClass}>
                yard drainage problems in Massachusetts
              </Link>{' '}
              covers the common causes and fixes.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>What a Proper Estimate Should Show You</h2>
            <p className={paragraphClass} style={bodyStyle}>
              A written estimate is the only place you can see how a patio is going to be built.
              If site preparation appears as a single unbroken line, or does not appear at all,
              there is nothing to compare and nothing to hold anyone to. RMS provides free,
              detailed written estimates within 24 to 48 hours of the on-site visit, breaking out
              materials, labor, timeline and site-prep requirements — and that last part is the
              one worth reading closely.
            </p>
            <p className={paragraphClass} style={bodyStyle}>
              What to look for in the site-prep portion:
            </p>
            <ul className={listClass} style={bodyStyle}>
              <li>
                <strong>Excavation and disposal.</strong> How much material comes out, and what
                happens to it. Hauling is real work and belongs in the scope.
              </li>
              <li>
                <strong>Aggregate type and depth.</strong> The stone specification and the base
                depth for your site, not a generic figure.
              </li>
              <li>
                <strong>Compaction in lifts.</strong> Stated as part of the method, not implied.
              </li>
              <li>
                <strong>Geotextile fabric.</strong> Whether it is included and where it goes.
              </li>
              <li>
                <strong>Edge restraint.</strong> Named as a component, not assumed.
              </li>
              <li>
                <strong>How the slope is set.</strong> The pitch away from the house and where
                water is directed.
              </li>
            </ul>
            <p className={paragraphClass} style={bodyStyle}>
              If a quote is dramatically lower than the others, this is the section that usually
              explains why. Something in the invisible part of the job got shortened, and you will
              not notice until it shows.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Questions to Ask Before Work Starts</h2>
            <p className={paragraphClass} style={bodyStyle}>
              You do not need to be a builder to ask good questions. You need the contractor to
              answer them without hedging.
            </p>
            <ul className={listClass} style={bodyStyle}>
              <li>
                <strong>How will the base be compacted?</strong> You are listening for lifts and a
                mechanical plate or roller, not &quot;we tamp it down as we go.&quot;
              </li>
              <li>
                <strong>What happens if you find poor soil, buried debris or an old patio under
                the lawn?</strong> There should be an answer before it happens, since it changes
                the excavation and the cost.
              </li>
              <li>
                <strong>Are permits involved?</strong> Patios themselves usually are not, but
                associated grade changes or retaining walls may be — RMS pulls the permits
                structural work requires, including walls over four feet and significant grade
                changes.
              </li>
              <li>
                <strong>How are scope changes priced?</strong> The right answer is that changes
                are discussed openly with updated pricing agreed before work continues, not billed
                at the end.
              </li>
              <li>
                <strong>Who is actually on site?</strong> And are they covered? RMS is fully
                licensed and fully insured, with general liability and workers compensation.
              </li>
            </ul>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Why This Matters for a North Shore Yard</h2>
            <p className={paragraphClass} style={bodyStyle}>
              Lynn and the surrounding towns sit in a part of Massachusetts where the terrain and
              the soil both push back. Freeze-thaw is the baseline condition, and the variations
              on top of it are local.
            </p>
            <p className={paragraphClass} style={bodyStyle}>
              In coastal towns like Revere, Nahant and Swampscott, sandy soils drain quickly but
              can shift, and salt spray and wind exposure affect what gets planted around the
              patio. On the sloped lots you see in Swampscott and Lynnfield, drainage is a
              grading problem before it is a patio problem: water arriving from higher ground has
              to be handled deliberately or it will find the base. Some yards need cut-and-fill
              work before a patio can be laid out at all, which is why grading and excavation is
              part of what RMS does rather than a separate trade brought in.
            </p>
            <p className={paragraphClass} style={bodyStyle}>
              That is also the practical reason to read the base section of an estimate carefully.
              A patio is a surface you will walk on for years, but the part that decides how those
              years go is the part you will never see. More on the finished system is in our{' '}
              <Link to="/blog/paver-patio-vs-concrete" className={linkClass}>
                paver patio vs concrete comparison
              </Link>
              , and our post on{' '}
              <Link to="/blog/install-pavers-winter-massachusetts" className={linkClass}>
                installing pavers in winter in Massachusetts
              </Link>{' '}
              explains why base work in cold weather is a separate conversation.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Frequently Asked Questions</h2>

            <h3 className={subheadingClass}>Does a paver patio need a concrete slab under it?</h3>
            <p className={paragraphClass} style={bodyStyle}>
              No. A paver patio is designed as a flexible system over a compacted aggregate base,
              and it performs well that way precisely because the joints and the base can move
              slightly with frost instead of cracking as one rigid slab would. A concrete base can
              be used in specific situations, usually with a bedding method suited to it, but it is
              not a requirement and not the default.
            </p>

            <h3 className={subheadingClass}>
              Can I prepare the base myself to save money?
            </h3>
            <p className={paragraphClass} style={bodyStyle}>
              You can excavate, and on a straightforward site some homeowners do. What is harder
              to do well is the part that actually matters: setting the depth for the soil and use,
              placing and compacting the aggregate in proper lifts, and establishing a slope that
              drains away from the house. A contractor asked to lay pavers over a base someone
              else prepared cannot stand behind the result, because the outcome is now set by work
              that is already buried. If the budget is the constraint, a smaller patio built
              completely correctly is the better trade.
            </p>

            <h3 className={subheadingClass}>
              How do you know the base was compacted properly?
            </h3>
            <p className={paragraphClass} style={bodyStyle}>
              In a finished patio you cannot see it, and that is the honest answer. What you can
              do is confirm it before the pavers go down: check that the base is placed in lifts
              rather than one fill, that mechanical compaction is being used, and that the depth
              and aggregate type match what the estimate specified. Being on site for the base
              stage, or asking for progress photos if you cannot be, is a reasonable request.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>A Base You Can Stop Worrying About</h2>
            <p className={paragraphClass} style={bodyStyle}>
              RMS Landscaping &amp; Construction builds paver patios, walkways and driveways using
              premium materials from New England suppliers — Unilock and Techo-Bloc pavers, natural
              stone and commercial-grade concrete block — with a crew that averages more than eight
              years of hands-on experience. With over 500 completed projects across the North Shore
              and more than a decade in business, the standard is the same on every one of them:
              compaction, base preparation and drainage are not the steps to save time on.
            </p>
            <p className={paragraphClass} style={bodyStyle}>
              We work across Lynn, Saugus, Revere, Swampscott, Nahant, Lynnfield, Peabody, Salem,
              Marblehead, Danvers, Beverly, Middleton and surrounding communities in Essex County,
              for residential and commercial properties. Estimates are free and detailed, delivered
              within 24 to 48 hours of the on-site visit, with no high-pressure sales and no hidden
              fees. Call <strong>(334) 769-6576</strong> or request a free estimate through our{' '}
              <Link to="/#contact" className={linkClass}>
                contact form
              </Link>
              , and read more about our{' '}
              <Link to="/paver-patios" className={linkClass}>
                paver patio installation
              </Link>{' '}
              for what the finished project includes.
            </p>

            {/* Inline CTA */}
            <div className="mt-14 p-8 text-center" style={{ backgroundColor: '#f5f0e8' }}>
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Want to Know What Your Site Needs?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={bodyStyle}
              >
                We&apos;ll walk the grade, look at the soil, and give you a written scope that
                spells out the base work — free, within 24 to 48 hours.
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