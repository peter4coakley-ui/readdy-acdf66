import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { paverPatioCostPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `A custom paver patio is one of the best ways to transform a Lynn, Massachusetts backyard into a space you will actually use. In 2026, most paver patios in the North Shore fall between $12 and $30 per square foot installed, depending on the materials you choose and the complexity of your design.

For a small patio of 100 to 200 square feet, expect to pay roughly $2,500 to $6,000. A medium patio of 300 to 500 square feet typically runs $4,500 to $15,000. Large patios of 600 square feet or more usually cost $9,000 and up, with premium natural stone and intricate layouts pushing well past $20,000.

Several factors move that final number. Material choice is the single biggest variable, with natural stone and porcelain commanding a premium over standard concrete pavers. The base and preparation work, which you never see, often accounts for nearly half the cost. And design complexity, like custom patterns, borders, and inlays, adds both material and labor.

A typical paver patio takes one to two weeks from excavation to final sweep, weather permitting. Protecting that investment through New England winters comes down to proper sealing, regular joint maintenance, and smart snow removal.

Whether you need a permit depends on your town, so it is always best to have a local contractor handle the paperwork for you. The fastest way to get an accurate price for your Lynn property is a free on-site estimate from RMS Landscaping & Construction.`;

export default function PaverPatioCostPost() {
  useEffect(() => {
    document.title = post.title;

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
      datePublished: '2026-08-21',
      dateModified: '2026-08-21',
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
        'paver patio cost lynn ma, paver patio cost Massachusetts, paver patio installation Lynn MA, paver patio prices North Shore',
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
            alt="Custom paver patio with herringbone pattern in a Lynn, Massachusetts backyard"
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
              A custom paver patio is one of the best ways to transform a Lynn,
              Massachusetts backyard into a space you&apos;ll actually use — for summer
              cookouts, quiet mornings with coffee, and everything in between. But before you
              start dreaming up the design, you probably want one question answered: how much
              does a paver patio cost in Lynn, MA in 2026?
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The short answer is that most paver patios in the North Shore run{' '}
              <strong>$12 to $30 per square foot</strong> installed. In this guide, we break
              down realistic pricing by size, what drives the cost, how long the project
              takes, and how to protect your investment through New England winters. For a
              broader look at pricing across other outdoor features, check out our guide to{' '}
              <Link to="/blog/hardscaping-cost-massachusetts" className="text-[#e07b1a] font-semibold hover:underline">
                hardscaping costs in Massachusetts
              </Link>.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Typical Paver Patio Costs in Lynn, MA
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Patio pricing is easiest to understand when you think in terms of square
              footage. Here&apos;s what you can realistically expect to pay in 2026 across
              Lynn and the surrounding North Shore communities.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Small Patios (100–200 sq ft)
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A cozy seating nook or a small dining pad of 100 to 200 square feet typically
              runs <strong>$2,500 to $6,000</strong>. These projects are quick to install, but
              the fixed costs of mobilization, base prep, and cleanup mean the per-square-foot
              price lands on the higher end of the range.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Medium Patios (300–500 sq ft)
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The most popular size on the North Shore, a 300 to 500 square foot patio, runs{' '}
              <strong>$4,500 to $15,000</strong>. This is large enough for a full dining set
              and a grill, and it&apos;s where you start to see real economies of scale on
              both materials and labor.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Large Patios (600+ sq ft)
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A sprawling entertaining space of 600 square feet or more starts around{' '}
              <strong>$9,000</strong> and climbs quickly from there. Premium natural stone,
              multiple levels, fire pit areas, and intricate layouts can push a large patio
              past $20,000. These are statement projects that add serious curb appeal and
              resale value.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              What Drives the Price
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Two patios of the exact same size can vary by thousands of dollars. Here are
              the three biggest factors that determine your final price.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Material Choice
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              <strong>Concrete pavers</strong> are the budget-friendly workhorse, offering
              dozens of colors and patterns at $12 to $18 per square foot.{' '}
              <strong>Natural stone</strong> like bluestone and granite delivers unmatched
              durability and a timeless look, typically $20 to $30 per square foot.{' '}
              <strong>Porcelain pavers</strong> are a rising favorite for their stain
              resistance and sleek finish, usually $18 to $25 per square foot. Material
              quality matters — cheap pavers fade and chip, while premium pavers hold their
              color for decades.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Base &amp; Prep
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The most important part of your patio is the part you never see. Excavation, a
              deep gravel base, and careful compaction are what keep pavers from heaving
              during Massachusetts freeze-thaw cycles. This groundwork can account for nearly
              half of your total cost — and it&apos;s the last place you want to cut corners.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Design Complexity
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A simple running bond pattern is the most affordable. Herringbone, basketweave,
              and other custom patterns require more cuts and more labor. Borders and inlays —
              a contrasting band around the edge or a decorative centerpiece — add both
              material and time. Curved edges cost more than straight lines, and multi-level
              patios with steps add significantly to the budget.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Timeline From Start to Finish
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A typical paver patio takes <strong>one to two weeks</strong> from first
              excavation to final sweep, weather permitting. The process starts with site prep
              and excavation, followed by base installation and compaction. Pavers are then
              laid, cut, and fitted, and finally polymeric sand is swept into the joints and
              the surface is compacted one last time. Larger or more complex projects, or
              delays from New England weather, can extend the timeline.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              How to Protect Your Investment
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A well-built paver patio can last 25 years or more, but New England winters
              demand a little care. Seal your pavers every two to three years to guard against
              stains and fading. Refresh the polymeric sand in your joints periodically to
              keep weeds out and pavers locked in place. And when the snow flies, use a
              plastic shovel rather than metal to avoid scratching the surface — and skip
              harsh de-icing salts, which can damage both pavers and joints. Want to see how
              these patios hold up over time?{' '}
              <Link to="/#gallery" className="text-[#e07b1a] font-semibold hover:underline">
                Browse our project gallery
              </Link>{' '}
              for real examples from Lynn and across the North Shore.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              FAQ
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Do I need a permit for a paver patio in Lynn?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Requirements vary by town, and some Lynn-area projects do need permits or
              zoning review, especially for larger patios or significant grade changes. A
              local contractor will know the rules and can handle the paperwork for you.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How long does a paver patio last?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              With a proper base and basic maintenance, a quality paver patio can last 25
              years or more — far longer than a poured concrete slab in our freeze-thaw
              climate.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Can you install a patio on a slope?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Yes. Sloped yards are common on the North Shore. We handle grading, drainage,
              and — when needed — retaining walls to create a level, stable patio that lasts.
              It does add to the cost of the project.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              What is the best time of year to install pavers in Massachusetts?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Spring through fall is ideal, when the ground is workable and temperatures allow
              proper compaction. Booking early in the season also helps you secure a spot
              before the busy summer rush.
            </p>

            {/* Inline CTA */}
            <div
              className="mt-14 p-8 text-center"
              style={{ backgroundColor: '#f5f0e8' }}
            >
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Ready to Build Your Paver Patio?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                Get a detailed, no-obligation estimate for your paver patio in Lynn, MA and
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