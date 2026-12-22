import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { paverWalkwayCostMaPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `There is no flat rate for a paver walkway in Massachusetts, and any contractor who quotes one before seeing your property is guessing. A paver walkway's price comes down to four things: how many square feet you're covering, which paver you choose, how much base preparation the site needs, and how easy it is to get materials and equipment in and out. That's why RMS Landscaping & Construction gives free estimates after looking at the actual site instead of publishing a number that won't hold.`;

const headingClass =
  'text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4';

const bodyStyle = { fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' };

const linkClass = 'text-[#e07b1a] font-semibold hover:underline';

export default function PaverWalkwayCostMassachusettsPost() {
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
      headline: post.title,
      description: post.excerpt,
      datePublished: '2026-10-21',
      dateModified: '2026-10-21',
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
        'paver walkway cost massachusetts, how much does a paver walkway cost, Unilock pavers, Techo-Bloc pavers, paver walkway installation Lynn MA, North Shore hardscaping, freeze-thaw base preparation',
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
        <section className="relative pt-40 pb-24 overflow-hidden" style={{ backgroundColor: '#0f1d3a' }}>
          <img
            src={post.thumbnail}
            alt={post.thumbnailAlt}
            width="1200"
            height="900"
            className="absolute inset-0 w-full h-full object-cover object-top opacity-30"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(15,29,58,0.92) 0%, rgba(15,29,58,0.78) 100%)' }}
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
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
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
              There is no flat rate for a paver walkway in Massachusetts, and any contractor
              who quotes one before seeing your property is guessing. A paver walkway&apos;s
              price comes down to four things: how many square feet you&apos;re covering,
              which paver you choose, how much base preparation the site actually needs, and
              how easy it is to get materials and equipment in and out. That&apos;s exactly
              why RMS Landscaping &amp; Construction gives free estimates after looking at the
              real site rather than publishing a number that won&apos;t hold.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Here&apos;s what moves the number up or down, in the order it usually matters.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>What Drives the Price of a Paver Walkway</h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3 mt-6">
              Square Footage
            </h3>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Walkways are priced by area, so length and width set the baseline. A short path
              from the driveway to the front door is a very different project than a loop that
              circles a garden or connects a patio to a detached garage. Width matters as much
              as length — a walkway that needs to handle two people passing comfortably, or a
              wheelchair, uses more material per foot than a single-file garden path.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3 mt-6">
              Paver Material
            </h3>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              The surface you walk on is one of the biggest cost variables. Manufactured
              concrete pavers, natural stone, and commercial-grade concrete block sit in
              different price tiers, and within each tier the color, texture, and size mix
              changes what you pay. Coverage per unit also varies — some pavers need more
              pieces to fill the same square footage, and the labor to handle heavier natural
              stone is different from setting uniform pavers.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3 mt-6">
              Base Preparation Depth
            </h3>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              This is the part homeowners never see and the part that decides whether the
              walkway survives. Excavation, geotextile, compacted gravel base, and edge
              restraint all cost money. On a flat, firm, well-draining site the base work is
              straightforward. On soft soil, a slope, or a spot that holds water, it gets
              deeper and heavier — and the walkway costs more because it has to be built right.
              We don&apos;t cut corners on compaction, base preparation, or drainage, and we
              won&apos;t quote as if we will.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3 mt-6">
              Pattern Complexity
            </h3>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Our walkway work runs in herringbone, running bond, and custom patterns.
              Herringbone and running bond are efficient to lay and handle curves well. Custom
              patterns, borders, inlays, and banding take more cutting and more time, which is
              why they sit above a basic layout. Curves cost more than straight runs for the
              same reason: every cut is bespoke.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3 mt-6">
              Site Access and Demolition
            </h3>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              If you&apos;re replacing an old concrete or asphalt path, breaking it out and
              hauling it away is real work that has to go into the estimate. Access matters
              too — a back walkway reachable only through a gate means moving material by hand
              instead of with equipment, and tight lots across Lynn and the North Shore are
              common.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Paver Materials and How They Compare on Cost</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              We source top-grade materials from New England suppliers, and the three families
              below cover almost every walkway we build. Think of them as cost tiers rather
              than fixed numbers.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              <strong>Manufactured pavers — Unilock and Techo-Bloc.</strong> These are the
              workhorses: engineered for consistent size, tight joints, freeze-thaw
              performance, and a huge range of colors and textures. They&apos;re the most
              predictable option to install and usually the most cost-efficient way to get a
              premium-looking walkway, which is why they cover most of our work.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              <strong>Natural stone.</strong> Bluestone, granite, and similar stone give you a
              one-of-a-kind surface with real depth and character. It sits a tier or two above
              manufactured pavers because the material itself costs more and each piece is
              heavier and less uniform to set — more cutting, more time, more skill.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              <strong>Commercial-grade concrete block.</strong> For a utilitarian path where
              appearance is secondary, block is the most economical choice. It&apos;s tough
              and functional, but it reads as utility rather than finish — so it&apos;s rarely
              what you want on the front walk of a home you&apos;re trying to dress up.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Why Base Prep Matters More in New England</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Freeze-thaw cycles are the reason cheap walkway jobs fail here. Water gets into
              the base and the joints, freezes overnight, expands, and pushes everything
              apart. Do that a few dozen times each winter and a walkway laid on a thin,
              under-compacted base will heave, settle unevenly, and start rocking underfoot.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              The pavers themselves are almost never the failure point — the base is. That&apos;s
              why every project we build is engineered for harsh Massachusetts winters and
              freeze-thaw cycles, with the excavation depth, compaction, and drainage done to
              suit the actual soil. It&apos;s also why a bid that&apos;s noticeably lower than
              the others is worth reading closely: the money is usually missing from the part
              you can&apos;t see until year three.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Paver Walkway vs. Concrete Walkway</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Poured concrete is typically cheaper up front and goes in fast. Its weakness is
              that it&apos;s a single slab: when it cracks, you live with the crack or replace
              the section. In a freeze-thaw climate, control joints help but don&apos;t
              eliminate the problem.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Pavers are jointed by design, which lets them flex slightly with the ground
              instead of fighting it. If one settles or gets damaged — a plow blade, a dropped
              delivery, road salt working on a surface — you lift and reset that patch instead
              of tearing out the whole walk. They also drain through the joints and handle
              winter salt far better than a concrete face. Over the life of the walkway, that
              repairability is where the value sits.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Questions to Ask a Contractor Before You Hire</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Ask for proof of <strong>general liability and workers compensation insurance</strong>.
              If a crew member is hurt on your property and the contractor isn&apos;t covered,
              that becomes your problem. Ask whether they&apos;ll <strong>pull the necessary
              permits</strong> for structural work — RMS is fully licensed and fully insured
              and handles that side. Ask <strong>how deep the base goes and what happens with
              drainage</strong>, in plain terms, and listen for a specific answer rather than
              &quot;we&apos;ve been doing this a long time.&quot; Finally, ask what the
              <strong> warranty covers</strong>: material only, or workmanship and settling too.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Experience is fair to ask about as well. We&apos;ve completed over 500 projects
              across the North Shore, and our masons and landscapers average 8+ years of
              hands-on experience. You can see how our work looks in practice on our{' '}
              <Link to="/paver-patios" className={linkClass}>
                paver patios page
              </Link>{' '}
              and across our{' '}
              <Link to="/#services" className={linkClass}>
                full range of hardscaping and landscaping services
              </Link>
              .
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Getting a Real Number for Your Walkway</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Because the price depends so heavily on your site, the only honest way to know
              what a paver walkway costs in Massachusetts is to have someone look at it. RMS
              Landscaping &amp; Construction serves Lynn, MA and the North Shore for both
              residential and commercial projects, and estimates are free — we walk the site,
              talk through materials and layout, and give you a detailed written quote with no
              hidden fees.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              If you have questions before then, our{' '}
              <Link to="/faq" className={linkClass}>
                FAQ page
              </Link>{' '}
              covers the ones homeowners ask most, or call us at (334) 769-6576 and we&apos;ll
              talk it through.
            </p>

            {/* Inline CTA */}
            <div className="mt-14 p-8 text-center" style={{ backgroundColor: '#f5f0e8' }}>
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Get a Free Walkway Estimate
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={bodyStyle}
              >
                Tell us about your walkway and we&apos;ll come out, measure, and give you a
                detailed estimate at no cost — built for New England winters from the base up.
              </p>
              <Link to="/#contact" className="btn-primary">
                REQUEST A FREE ESTIMATE
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}