import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { retainingWallCostPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `A retaining wall does far more than hold back soil. It levels a sloped Lynn, Massachusetts yard, creates usable planting beds, prevents erosion, and adds serious curb appeal to a North Shore home. In 2026, most retaining walls in the region cost between $25 and $80 per square foot installed, with material choice and wall height driving the final number.

Concrete block walls are the most common and cost-effective option, typically running $25 to $50 per square foot. Natural stone walls deliver a premium, timeless look at $40 to $80 per square foot. Timber walls are the budget-friendly choice at $20 to $35 per square foot, while poured concrete walls fall between $35 and $60 per square foot for their superior structural strength.

Wall height is the single biggest cost factor. A short garden wall under three feet tall is far cheaper than a tall structural wall, because taller walls need deeper footings, drainage systems, and often an engineer's stamp. Gravity walls, which rely on their own weight, suit shorter runs, while reinforced walls use geogrid and anchors for taller, heavier loads and cost significantly more.

Permits and engineering matter too. In Lynn and much of the North Shore, walls over three or four feet typically need a permit, and taller or load-bearing walls often require an engineer's design. Hiring a licensed local contractor ensures the wall is built to code and to last through New England's freeze-thaw cycles.

Timing matters as well. Spring through fall is the ideal window for retaining wall installation in Massachusetts, before the ground freezes and frost heave becomes a concern.

Whether you are leveling a backyard, terracing a hillside, or defining a garden bed, the fastest way to get an accurate price for your Lynn property is a free on-site estimate from RMS Landscaping & Construction.`;

export default function RetainingWallCostPost() {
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
      datePublished: '2026-08-29',
      dateModified: '2026-08-29',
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
        'retaining wall cost lynn ma, retaining wall cost Massachusetts, retaining wall installation Lynn MA, retaining wall prices North Shore',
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
            alt="Natural stone retaining wall with tiers in a Lynn, Massachusetts backyard"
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
              A retaining wall does far more than hold back soil. It can level a sloped Lynn,
              Massachusetts yard, create usable planting beds, prevent erosion, and add serious
              curb appeal to a North Shore home. But before you start planning, you probably
              want one question answered: how much does a retaining wall cost in Lynn, MA in
              2026?
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The short answer is that most retaining walls in the region run{' '}
              <strong>$25 to $80 per square foot</strong> installed, with material choice and
              wall height driving the final number. For a broader look at pricing across other
              outdoor features, check out our guide to{' '}
              <Link to="/blog/hardscaping-cost-massachusetts" className="text-[#e07b1a] font-semibold hover:underline">
                hardscaping costs in Massachusetts
              </Link>.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Why Homeowners Need Retaining Walls in Lynn, MA
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Lynn and the surrounding North Shore are full of sloped lots, hillside homes, and
              coastal terrain where grade changes are a fact of life. That&apos;s exactly where
              retaining walls earn their keep. They create flat, usable space on an otherwise
              sloped yard, turning an unusable hillside into a level patio, lawn, or garden
              area. They also prevent soil erosion that can wash away landscaping and threaten
              foundations after heavy New England rains.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Beyond function, a well-built wall adds structure and visual interest — defining
              garden beds, framing walkways, and boosting curb appeal that translates to real
              property value. For a closer look at how walls fit into a bigger vision, see our{' '}
              <Link to="/#services" className="text-[#e07b1a] font-semibold hover:underline">
                full list of services
              </Link>{' '}
              or read our guide to{' '}
              <Link to="/blog/paver-patio-cost-lynn-ma" className="text-[#e07b1a] font-semibold hover:underline">
                paver patio costs in Lynn, MA
              </Link>.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              What Affects Retaining Wall Cost
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Two walls of the exact same length can vary by thousands of dollars. Here are
              the biggest factors that determine your final price.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              <strong>Wall height</strong> is the single largest cost driver. A short garden
              wall under three feet tall is far cheaper than a tall structural wall, because
              taller walls need deeper footings, proper drainage systems, and often an
              engineer&apos;s stamp. <strong>Material choice</strong> is next, with natural
              stone commanding a premium over concrete block and timber. <strong>Site access
              and prep</strong> matter too — excavation, removing old walls, and difficult
              terrain all add labor. Finally, <strong>length and curves</strong> scale the cost
              up or down, since more linear feet means more material and more time on site.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Average Retaining Wall Prices in Lynn, MA
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Here&apos;s what you can realistically expect to pay in 2026 for each of the
              four most common retaining wall materials across Lynn and the surrounding North
              Shore communities.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Concrete Block Retaining Walls
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Concrete block, often in the form of interlocking segmental retaining wall (SRW)
              units, is the most common and cost-effective choice, typically running{' '}
              <strong>$25 to $50 per square foot</strong>. Blocks come in a wide range of
              colors and textures, are durable, and install relatively quickly — making them a
              great balance of price and performance.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Natural Stone Retaining Walls
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Natural stone — like fieldstone, granite, or bluestone — delivers a premium,
              timeless look that blends beautifully with New England landscapes, at{' '}
              <strong>$40 to $80 per square foot</strong>. Stone walls are built to last for
              generations, but the material cost is higher and installation is more
              labor-intensive, which is why they sit at the top of the price range.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Timber Retaining Walls
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Timber walls are the budget-friendly option at <strong>$20 to $35 per square
              foot</strong>. Pressure-treated or rot-resistant wood is economical and installs
              quickly, making it a solid pick for shorter walls and garden beds. Keep in mind,
              though, that timber simply doesn&apos;t last as long as masonry — even the best
              wood will eventually need replacing, which can make it more expensive over the
              long run.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Poured Concrete Retaining Walls
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Poured concrete walls typically run <strong>$35 to $60 per square foot</strong>,
              offering superior structural strength for taller or load-bearing applications.
              They&apos;re poured on site with rebar reinforcement, which makes them an
              excellent choice when a wall needs to support serious weight — like a driveway or
              a structure above. The trade-off is less design flexibility than block or stone,
              and a higher upfront material cost.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Engineering and Permit Considerations
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Once a wall climbs past three or four feet — the exact threshold varies by town —
              it usually stops being a simple landscaping feature and starts being a
              structural one. In Lynn and much of the North Shore, walls over that height
              typically require a building permit, and taller or load-bearing walls often need
              an engineer&apos;s design and stamp.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              These requirements aren&apos;t red tape — they exist because a poorly engineered
              wall can fail, shift, or even collapse under soil and water pressure, creating a
              real safety hazard. A local contractor who knows Massachusetts codes will handle
              the paperwork, coordinate any needed engineering, and ensure your wall is built
              to code and to last.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Why Hire a Licensed Local Contractor
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Retaining walls are one of the few landscaping projects where getting it wrong
              has real consequences — a failed wall can damage your property, your
              neighbor&apos;s property, and cost far more to fix than it would have cost to
              build right the first time. That&apos;s why experience and local knowledge matter
              so much here.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A licensed, insured local contractor understands the freeze-thaw cycles, soil
              types, and municipal codes specific to the North Shore. They&apos;ll handle
              proper drainage, deep footings, and permits — the details that determine whether
              your wall lasts 10 years or 50. RMS Landscaping &amp; Construction is fully
              licensed and insured in Massachusetts, and you can see the quality of our work in
              the{' '}
              <Link to="/#gallery" className="text-[#e07b1a] font-semibold hover:underline">
                project gallery
              </Link>{' '}
              from Lynn and across the North Shore.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Seasonal Tips for Building in New England
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              When you build matters almost as much as what you build. The ideal window for
              retaining wall installation in Massachusetts is <strong>spring through fall</strong>,
              when the ground is workable and temperatures allow proper compaction and curing.
              Installing before the ground freezes is critical — building on frozen or
              frost-heavy soil can lead to heaving and instability come spring.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Booking early in the season also helps you secure a spot before the busy summer
              rush, and it gives your new wall a full season to settle in before winter
              arrives. If you&apos;re planning a wall for next year, late summer and early fall
              are a great time to schedule your free estimate so everything is ready to break
              ground as soon as the weather warms up.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              FAQ
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How much does a small retaining wall cost in Lynn, MA?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A short garden wall under three feet tall — the kind used to define a flower bed
              or level a gentle slope — typically runs <strong>$1,500 to $5,000</strong>{' '}
              depending on material and length. These smaller walls often don&apos;t require
              permits or engineering, which keeps costs down.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Do I need a permit for a retaining wall in Lynn?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Requirements vary by town and by wall height. Many Lynn-area walls over three or
              four feet do need a permit or zoning review, and some require an engineer&apos;s
              stamp. A local contractor will know the rules and can handle the paperwork for
              you.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How long does a retaining wall last?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A properly built concrete block or natural stone wall can last 50 years or more.
              Timber walls are more economical up front but typically last 15 to 25 years
              before the wood needs replacing.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Why is proper drainage so important for a retaining wall?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Without drainage, water builds up behind the wall and exerts pressure that can
              push it over or cause it to crack. Proper drainage — gravel backfill, drainage
              pipe, and weep holes — is one of the most important, and most overlooked, parts
              of a long-lasting wall.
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