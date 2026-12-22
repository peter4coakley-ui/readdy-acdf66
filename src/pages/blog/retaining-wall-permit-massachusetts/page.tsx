import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { retainingWallPermitMaPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `Whether a retaining wall needs a permit in Massachusetts comes down to a few practical questions: how tall the wall is, how much grade change it holds back, and what your town requires. Walls above a certain height and projects involving significant grade changes usually do need approval, while low landscape walls often don't. The town building department is the authority to confirm requirements for your address, so always check with them before work starts. RMS Landscaping & Construction pulls all necessary permits for structural work, including retaining walls over four feet and projects requiring town approval.`;

const headingClass =
  'text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4';

const bodyStyle = { fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' };

const linkClass = 'text-[#e07b1a] font-semibold hover:underline';

export default function RetainingWallPermitMassachusettsPost() {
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
      datePublished: '2026-10-28',
      dateModified: '2026-10-28',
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
        'retaining wall permit massachusetts, do you need a permit for a retaining wall in MA, retaining wall Lynn MA, North Shore retaining walls, retaining wall inspections',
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
              Whether a retaining wall needs a permit in Massachusetts comes down to a few
              practical questions: how tall the wall is, how much grade change it holds back,
              and what your town requires. Walls above a certain height and projects involving
              significant grade changes usually do need approval, while low landscape walls
              often don&apos;t. The town building department is the authority to confirm
              requirements for your specific address, so always check with them before any
              work starts. RMS Landscaping &amp; Construction pulls all necessary permits for
              structural work, including retaining walls over four feet and any project
              requiring town approval.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Here&apos;s what actually decides whether you need one, and what the process
              looks like from the homeowner&apos;s side.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Why Retaining Walls Are Regulated</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              A retaining wall isn&apos;t just a stack of stone — it&apos;s a structure holding
              back soil and the weight of whatever sits above it. When it fails, it can take a
              slope, a driveway, a fence, or a foundation with it, and it rarely fails gently.
              Towns regulate them for the same reason they regulate decks and additions: to
              make sure the thing carrying load was designed and built to carry it.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Drainage is the other half of that. A wall can be built perfectly to the
              drawings and still fail early if water has nowhere to go. In a state with
              freeze-thaw cycles like ours, trapped water is the single most common reason a
              wall leans or bulges. Regulated projects typically require the plan to address
              drainage, not just the block.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>What Typically Affects Whether a Permit Is Required</h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3 mt-6">
              Height
            </h3>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Height is the first thing a building department looks at. As a general rule, low
              walls — garden walls and small grades under a couple of feet — often don&apos;t
              require a permit, while taller walls do. RMS draws the line at four feet: any
              retaining wall over that height is treated as structural work, and we pull the
              required permits for it. Measuring matters here, because height is usually
              measured from the base of the wall to the top of the soil it holds back, not just
              the part you see.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3 mt-6">
              Grade Change
            </h3>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              A wall holding back a significant grade change carries far more load than one
              terracing a gentle slope, and that difference is what many towns care about most.
              Significant regrading — reshaping a yard to redirect water or create a usable
              level area — can trigger review on its own, even if the wall itself is
              modest. If your project changes how water moves across the property, expect the
              town to want to see it.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3 mt-6">
              Location Near Property Lines
            </h3>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Walls close to a property line, a sidewalk, a right-of-way, or a neighboring
              structure get more scrutiny. Setback rules and the potential for the wall to load
              something beyond your own property both come into play. If your wall sits near an
              edge you don&apos;t control, raise it with the town before ordering material.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3 mt-6">
              Whether It&apos;s Structural
            </h3>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              A decorative, freestanding garden wall that holds back nothing is a different
              animal from a wall that supports a driveway, a parking area, a patio, or a
              building. Structural walls hold up things people and vehicles sit on, and they
              almost always need approval, engineering, or both. If a wall would be carrying a
              load rather than just edging a bed, treat it as structural from the start.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>What the Permit Process Usually Involves</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              The exact steps are set by your town, but most retaining wall permits follow the
              same shape. You or your contractor submit an application with a description of
              the work, and in many cases plans or a sketch showing the wall&apos;s height,
              length, materials, and how it will drain. Taller or load-bearing walls may need
              stamped engineering. The town reviews it, may ask questions or request changes,
              and issues the permit. Once work is underway, an inspection happens at defined
              points — often before backfill, so the inspector can see the base and drainage
              while they&apos;re still visible.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              The homeowner&apos;s job in that process is mostly to approve and sign; the
              contractor&apos;s job is to prepare and submit what the town needs and to be on
              site for the inspections. It&apos;s a real reason to hire someone who has done it
              before in your town — an application that gets bounced back for missing details
              can cost you weeks of good building weather.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>What to Ask a Contractor About Permits</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Ask directly whether the permit is included in the quote, or billed separately —
              either is fine, but you want to know before you sign. Ask who pulls it: the
              contractor, or you. Ask what happens if the town requires engineering or plan
              revisions mid-project, and who covers that cost. And ask for proof of{' '}
              <strong>general liability and workers compensation insurance</strong>, because a
              permit protects the structure while insurance protects you if something goes
              wrong on the job. RMS carries both and pulls the permits structural work
              requires.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Common Mistakes and Why Skipping a Permit Backfires</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              The most common mistake is assuming a wall is &quot;too small&quot; to matter and
              building it without checking. The second is treating drainage as an
              afterthought — a well-built wall with no path for water will still fail here.
              The third is choosing a bid on price alone without confirming the base depth,
              compaction, and drainage that were included.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Skipping a required permit tends to surface at the worst possible time: when you
              sell the house, when a neighbor or the town notices the work, or when the wall
              starts to move and you find out there&apos;s no inspection record behind it.
              Unpermitted structural work can complicate a sale, and in some cases the town can
              require it to be brought into compliance or removed. For a project that&apos;s
              already paid for, that&apos;s an expensive kind of &quot;savings.&quot;
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>How RMS Handles Permitting and Estimates</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              RMS Landscaping &amp; Construction is based in Lynn, Massachusetts and builds
              retaining walls in natural stone and concrete block for residential and
              commercial properties across the North Shore — Lynn, Saugus, Revere, Swampscott,
              Nahant, Lynnfield, Peabody, and Salem. Every project is built to stand up to
              harsh Massachusetts winters and freeze-thaw cycles, which means the base,
              compaction, and drainage get as much attention as the face of the wall.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              We&apos;re fully licensed and fully insured, and we pull all necessary permits for
              structural work, including walls over four feet and projects requiring town
              approval. Estimates are free and detailed, delivered within 48 hours of the
              on-site visit, and they break down materials, labor, timeline, and site prep so
              you can see exactly what you&apos;re paying for — no high-pressure sales and no
              hidden fees. See the retaining wall work in the context of our{' '}
              <Link to="/#services" className={linkClass}>
                full hardscaping and landscaping services
              </Link>
              , or read more guides on our{' '}
              <Link to="/blog" className={linkClass}>
                blog
              </Link>
              .
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>The Next Step</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              If you&apos;re planning a retaining wall in Lynn or anywhere on the North Shore,
              start by confirming what your town requires, then get a contractor who does this
              every week to look at the actual site. We&apos;ll walk the property, talk through
              materials and drainage, tell you what permits the work will need, and give you a
              written estimate at no cost. Call (334) 769-6576 or email
              Rmslconstruction@gmail.com, or head to our{' '}
              <Link to="/" className={linkClass}>
                homepage
              </Link>{' '}
              to request a free estimate.
            </p>

            {/* Inline CTA */}
            <div className="mt-14 p-8 text-center" style={{ backgroundColor: '#f5f0e8' }}>
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Get a Free Retaining Wall Estimate
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={bodyStyle}
              >
                We&apos;ll assess your slope, walk through materials and drainage, handle the
                permits structural work requires, and give you a detailed estimate at no cost.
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