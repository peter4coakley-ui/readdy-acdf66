import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { retainingWallCostMaPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `A retaining wall is one of the most valuable outdoor improvements you can make to a Massachusetts home. It levels a sloped Lynn, MA yard, prevents erosion, creates usable space for patios and gardens, and adds curb appeal that lasts. In 2026, most retaining walls in the state cost between $25 and $80 per square foot installed, with material choice, wall height, and site conditions driving the final number.

Natural stone walls — fieldstone, granite, or bluestone — typically run $40 to $80 per square foot for their timeless New England look and generational durability. Concrete block walls, often interlocking segmental systems, are the most cost-effective and most common option at $25 to $50 per square foot. Timber and poured concrete fall on either side of that range depending on the application.

Wall height is the biggest cost driver. A short garden wall under three feet tall is far cheaper than a tall structural wall, because taller walls require deeper footings, engineered drainage, and often an engineer's stamp. Length, curves, and site access all scale the price up as well — difficult terrain and excavation add labor.

In Massachusetts, walls over three or four feet typically require a permit, and taller or load-bearing walls often need an engineer's design. Proper drainage — gravel backfill, drainage pipe, and weep holes — is one of the most important and most overlooked parts of a wall that lasts through New England's freeze-thaw cycles.

Old walls that are leaning, bulging, cracking, or draining poorly are usually signs that repair or replacement is needed. Whether you are leveling a backyard, terracing a hillside, or defining a garden bed, the fastest way to get an accurate price for your Lynn property is a free on-site estimate from RMS Landscaping & Construction.`;

export default function RetainingWallCostMaPost() {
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
      datePublished: '2026-09-29',
      dateModified: '2026-09-29',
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
        'retaining wall cost massachusetts, retaining wall cost Lynn MA, retaining wall installation Massachusetts, retaining wall prices North Shore, do I need a permit for a retaining wall in Massachusetts',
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
            alt="Terraced natural stone retaining wall in a Massachusetts yard"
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
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A retaining wall is one of the most valuable outdoor improvements you can make to
              a Massachusetts home. It levels a sloped Lynn yard, prevents erosion, creates
              usable space for patios and gardens, and adds curb appeal that lasts. But before
              you start planning, you want the big question answered: how much does a retaining
              wall cost in Massachusetts in 2026?
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The short answer is that most walls across the state run{' '}
              <strong>$25 to $80 per square foot</strong> installed, with material choice, wall
              height, and site conditions driving the final number. For a broader look at what
              outdoor projects cost in the region, see our guide to{' '}
              <Link to="/blog/landscaping-cost-lynn-ma" className="text-[#e07b1a] font-semibold hover:underline">
                landscaping cost in Lynn, MA
              </Link>.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Typical Cost Ranges Per Square Foot
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Material choice is the second-biggest cost driver after height, and the gap
              between options is significant. Here&apos;s what North Shore homeowners can
              realistically expect to pay in 2026.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Natural Stone Retaining Walls
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Natural stone — fieldstone, granite, or bluestone — delivers a premium, timeless
              look that blends beautifully with New England landscapes, at{' '}
              <strong>$40 to $80 per square foot</strong>. Stone walls are built to last for
              generations, but both the material cost and the labor are higher, which is why
              they sit at the top of the range. See the craftsmanship on display in our{' '}
              <Link to="/#services" className="text-[#e07b1a] font-semibold hover:underline">
                retaining walls service
              </Link>{' '}
              work across Lynn and the North Shore.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Concrete Block Retaining Walls
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Concrete block, often in the form of interlocking segmental retaining wall (SRW)
              units, is the most common and most cost-effective choice in Massachusetts,
              typically running <strong>$25 to $50 per square foot</strong>. Blocks come in a
              wide range of colors and textures, are durable, and install relatively quickly —
              making them a great balance of price and performance for most Lynn-area homes.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              How Height, Length, Drainage, and Access Affect Price
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Two walls of the exact same length can vary by thousands of dollars. Here are the
              factors that move the number the most.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              <strong>Height</strong> is the single largest cost driver. A short garden wall
              under three feet tall is far cheaper than a tall structural wall, because taller
              walls need deeper footings, engineered drainage, and often an engineer&apos;s
              stamp. <strong>Length and curves</strong> scale the cost up directly — more
              linear feet means more material and more time on site, and curved walls take
              longer to lay than straight runs.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              <strong>Drainage</strong> is non-negotiable. Gravel backfill, drainage pipe, and
              weep holes let water escape instead of building up behind the wall — skip them
              and the wall can fail within a few seasons. Finally, <strong>site access and
              prep</strong> matter: excavation, removing an old wall, and difficult sloped or
              tight terrain all add labor. Finishing against a paver patio, driveway, or walkway
              is also a smart pairing — see our{' '}
              <Link to="/#services" className="text-[#e07b1a] font-semibold hover:underline">
                paver installation service
              </Link>{' '}
              for details.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              When a Retaining Wall Needs an Engineer in Massachusetts
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Once a wall climbs past three or four feet — the exact threshold varies from town
              to town — it usually stops being a simple landscaping feature and starts being a
              structural one. In Lynn and much of the state, walls over that height typically
              require a building permit, and taller or load-bearing walls often need an
              engineer&apos;s design and stamp.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              You&apos;ll almost always need engineering when the wall supports a driveway,
              a structure, or a live load above it, or when the lot is steep, the soil is poor,
              or the wall sits close to a property line. These requirements aren&apos;t red
              tape — a poorly engineered wall can shift or collapse under soil and water
              pressure. A local contractor who knows Massachusetts code will handle the
              paperwork and coordinate any needed engineering.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Signs an Old Retaining Wall Needs Repair or Replacement
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Retaining walls don&apos;t fail overnight, but they do give warning signs. Watch
              for a wall that is <strong>leaning or bulging</strong> outward, which usually
              means water pressure has built up behind it. Look for <strong>cracks that are
              widening</strong>, <strong>blocks or stones that have shifted or dropped</strong>,
              and <strong>soil or mulch washing out from behind the wall</strong>.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Poor drainage is often the root cause — a wall that stays wet, shows moss or
              mildew, or weeps water long after a storm is asking for help. If the wall is
              under about three feet and still sound, minor repairs and better drainage can
              often save it. But a tall, structural wall that is already moving usually needs
              to be rebuilt right rather than patched, since repeated fixes cost more over time
              than a single correct replacement.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Questions to Ask a Contractor Before You Get a Quote
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A good wall starts with a good contractor. Before you sign anything, ask:
            </p>
            <ul
              className="list-disc pl-6 mb-5 text-[#1a1a1a] text-base leading-relaxed space-y-2"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              <li>Are you licensed and fully insured in Massachusetts?</li>
              <li>Does the estimate include drainage, footing, and permit costs?</li>
              <li>Will a wall this tall need engineering or a stamp?</li>
              <li>What material and warranty do you recommend, and why?</li>
              <li>Can you show me past retaining wall projects nearby?</li>
            </ul>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              An itemized quote that spells out materials, drainage, footings, and permits is
              the sign of a contractor who builds walls that last. RMS Landscaping &amp;
              Construction is fully licensed and insured in Massachusetts — you can see the
              quality of our work in our{' '}
              <Link to="/#gallery" className="text-[#e07b1a] font-semibold hover:underline">
                project gallery
              </Link>
              .
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              FAQ
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Do I need a permit for a retaining wall in Massachusetts?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Requirements vary by town and by wall height. Many Massachusetts walls over three
              or four feet do need a permit or zoning review, and taller or load-bearing walls
              often require an engineer&apos;s stamp. A local contractor will know the rules for
              your town and can handle the paperwork for you.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              What is the average cost of a retaining wall in Massachusetts?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Most walls run <strong>$25 to $80 per square foot</strong> installed. Concrete
              block sits at the lower end ($25–$50), natural stone at the higher end
              ($40–$80), and the total depends on how tall and long the wall is, how easy the
              site is to access, and how much drainage and engineering are required.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How long does a retaining wall last?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A properly built concrete block or natural stone wall can last 50 years or more.
              Timber walls cost less up front but typically last 15 to 25 years before the wood
              needs replacing.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Why is drainage so important for a retaining wall?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Without drainage, water builds up behind the wall and exerts pressure that can
              push it over or crack it — especially during New England freeze-thaw cycles.
              Gravel backfill, drainage pipe, and weep holes are some of the most important, and
              most overlooked, parts of a long-lasting wall.
            </p>

            {/* Inline CTA */}
            <div
              className="mt-14 p-8 text-center"
              style={{ backgroundColor: '#f5f0e8' }}
            >
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Ready to Build Your Retaining Wall?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                Get a detailed, no-obligation estimate for your retaining wall in Lynn, MA and
                across the North Shore.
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