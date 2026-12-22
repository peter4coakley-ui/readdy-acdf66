import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { hardscapingCostPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `Hardscaping is one of the smartest investments a Massachusetts homeowner can make. From paver patios that anchor summer cookouts to retaining walls that tame sloped yards, these permanent outdoor structures add real value to your property. Most hardscaping projects in the Bay State fall between $2,500 and $30,000, depending on the type of project, the materials you choose, and the condition of your site.

Hardscaping refers to the non-living, structural elements of your landscape: stone, concrete, brick, and wood. Massachusetts homes need it more than most because of our climate, where freeze-thaw cycles, heavy snow, and spring rains punish poorly built outdoor structures.

Hardscaping costs vary by project. A 300-square-foot paver patio runs $12 to $25 per square foot, or roughly $3,600 to $7,500 installed. Retaining walls are $25 to $55 per square foot of wall face. Walkways run $15 to $35 per square foot. Paver driveways cost $15 to $30 per square foot, or $10,000 to $25,000. Outdoor kitchens start around $8,000 and climb past $30,000.

Several factors move the final number. Material choice is the single biggest variable, with natural stone commanding a premium over concrete pavers. Skilled labor accounts for 40-60% of the cost. Massachusetts towns often require permits for structural work, and sloped or poorly drained sites need more excavation and grading.

Hardscaping carries a higher upfront cost than softscaping but is a one-time expense with minimal maintenance. Smart projects split the budget roughly 60-70% toward hardscape and the rest toward plants, mulch, and lawn.

To budget accurately, set aside 10-15% above your estimate for unexpected site conditions, and ask for an itemized estimate that breaks out materials, labor, and permits. The best way to get an accurate number is a free on-site estimate from RMS Landscaping & Construction.`;

export default function HardscapingCostPost() {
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
      datePublished: '2026-08-14',
      dateModified: '2026-08-14',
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
        'hardscaping cost Massachusetts, paver patio cost MA, retaining wall cost, hardscaping prices, driveway cost Massachusetts',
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
            alt="Natural stone paver patio and retaining wall in a Massachusetts backyard"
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
              Hardscaping is one of the smartest investments a Massachusetts homeowner can
              make. From paver patios that anchor summer cookouts to retaining walls that
              tame sloped yards, these permanent outdoor structures add real value to your
              property. But before you break ground, you probably want one question answered:
              how much does hardscaping cost in Massachusetts?
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The short answer is that most hardscaping projects in the Bay State fall
              between <strong>$2,500 and $30,000</strong>, depending on the type of project,
              the materials you choose, and the condition of your site. In this guide, we
              break down 2026 pricing for patios, retaining walls, walkways, driveways, and
              outdoor kitchens across the North Shore — so you can plan your budget with
              confidence. You can also{' '}
              <Link to="/#gallery" className="text-[#e07b1a] font-semibold hover:underline">
                browse our project gallery
              </Link>{' '}
              to see real examples of the work we complete in Lynn and beyond.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              What Is Hardscaping and Why Do Massachusetts Homes Need It?
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Hardscaping refers to the non-living, structural elements of your landscape —
              think stone, concrete, brick, and wood. Unlike plants and lawn (the
              softscaping), hardscaping features are built to last for decades. Paver patios,
              walkways, retaining walls, driveways, steps, and outdoor kitchens all fall
              under this umbrella.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Massachusetts homes need hardscaping more than most because of our climate.
              Freeze-thaw cycles, heavy snow, and spring rains punish poorly built outdoor
              structures. A properly installed paver patio with a deep gravel base will
              shrug off winters that crack and heave a cheap concrete slab. That durability
              is exactly why so many Lynn and North Shore homeowners trust{' '}
              <Link to="/#services" className="text-[#e07b1a] font-semibold hover:underline">
                our hardscaping services
              </Link>{' '}
              to handle the job right the first time.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Hardscaping Costs by Project Type
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Hardscaping costs in Massachusetts vary widely by project. Here&apos;s what you
              can expect to pay in 2026 for the most popular installations.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Paver Patios
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A paver patio is the most requested hardscaping feature on the North Shore. For
              a standard 300-square-foot patio, expect to pay between{' '}
              <strong>$12 and $25 per square foot</strong>, or roughly $3,600 to $7,500
              installed. Premium materials like natural bluestone or large-format pavers push
              the high end of that range, while standard concrete pavers sit comfortably in
              the middle. Complex patterns such as herringbone add labor and a bit more cost.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Retaining Walls
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Retaining walls are priced by the square foot of wall face, typically{' '}
              <strong>$25 to $55 per square foot</strong> installed. A modest 50-square-foot
              garden wall runs $1,250 to $2,750, while a taller structural wall with
              engineering and drainage can easily reach $10,000 or more. Walls over four feet
              high require permits and often an engineer&apos;s stamp, which adds to the total.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Walkways
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Walkways are one of the most affordable hardscaping upgrades. Most run{' '}
              <strong>$15 to $35 per square foot</strong>, with a typical 50-foot bluestone or
              paver path landing between $2,500 and $5,000. Curved designs, steps, and
              borders increase both material and labor costs.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Driveways
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A paver driveway is a major project with a major payoff in curb appeal. Expect
              to pay <strong>$15 to $30 per square foot</strong>, or $10,000 to $25,000 for a
              typical two-car driveway. Driveways demand a thicker, stronger base to handle
              vehicle weight, which is the biggest driver of cost.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Outdoor Kitchens
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              At the top of the budget spectrum are outdoor kitchens and full outdoor living
              spaces. These typically start around <strong>$8,000</strong> for a simple grill
              station and climb past $30,000 for a complete setup with countertops, a sink,
              built-in appliances, and a pergola.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              What Affects Hardscaping Prices in Massachusetts?
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Materials
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Material choice is the single biggest variable. Concrete pavers are the
              budget-friendly option, while natural stone — bluestone, granite, and
              fieldstone — commands a premium. Material quality matters: cheap pavers fade and
              chip, while premium pavers hold their color for decades.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Labor
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Skilled labor accounts for roughly 40–60% of a hardscaping project. Proper base
              preparation, precise cutting, and clean joint work are what separate a patio
              that lasts 30 years from one that fails in five. That craftsmanship is worth the
              investment.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Permits
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Massachusetts towns and cities often require permits for structural work,
              especially retaining walls over four feet and significant grade changes. Permit
              fees are usually modest — a few hundred dollars — but engineering fees for
              taller walls can add $500 to $2,000.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Site Prep
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The condition of your yard dramatically affects cost. Sloped lots need more
              excavation and grading, poor drainage needs correction, and removing old
              concrete or tree roots adds labor. Access matters too: a backyard with no
              machine access costs more because materials must be moved by hand.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Massachusetts Hardscaping vs Softscaping: Budget Comparison
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Many homeowners split their budget between hardscaping and softscaping.
              Hardscaping carries a higher upfront cost — typically $15 to $55 per square
              foot — but it&apos;s a one-time expense with minimal ongoing maintenance.
              Softscaping, by contrast, is cheaper to install (often $1,500 to $6,000 for
              planting beds and lawn work) but requires yearly upkeep.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Smart projects combine the two: a paver patio framed by garden beds gives you
              the best of both. When planning your budget, allocate 60–70% to hardscaping and
              the rest to plants, mulch, and lawn, since the hardscape is the long-term
              backbone of your design.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              How to Budget for Your Hardscaping Project
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Start by getting a clear picture of your goals, then build in a buffer. We
              recommend setting aside 10–15% above your estimate for unexpected site
              conditions. Ask your contractor for an itemized estimate that breaks out
              materials, labor, and permits.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The best way to get an accurate number is a{' '}
              <Link to="/#contact" className="text-[#e07b1a] font-semibold hover:underline">
                free on-site estimate
              </Link>
              . Our team at RMS will assess your property, discuss your options, and provide a
              detailed written quote within 48 hours — no obligation and no pressure.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              FAQ
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How much does a paver patio cost in Massachusetts?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Most paver patios run $12 to $25 per square foot installed, so a typical
              300-square-foot patio costs $3,600 to $7,500.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Do I need a permit for a retaining wall in Massachusetts?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Generally, walls under four feet high don&apos;t need a permit, while taller
              walls usually require both a permit and an engineer&apos;s stamp. We handle all
              permitting for you.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How long does a hardscaping project take?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Most patios and walkways take three to seven days. Retaining walls and larger
              projects can run one to three weeks depending on scope and weather.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Why is hardscaping more expensive than I expected?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The bulk of the cost is the hidden base work — excavation, gravel, and
              compaction — that ensures your project survives Massachusetts winters. It&apos;s
              an investment in durability, not just appearance.
            </p>

            {/* Inline CTA */}
            <div
              className="mt-14 p-8 text-center"
              style={{ backgroundColor: '#f5f0e8' }}
            >
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Ready to Start Your Project?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                Get a detailed, no-obligation estimate for your hardscaping project in Lynn,
                MA and across the North Shore.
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