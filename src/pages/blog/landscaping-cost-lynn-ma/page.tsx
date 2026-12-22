import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { landscapingCostPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `Landscaping costs in Lynn, Massachusetts vary widely depending on the scope of your project. In 2026, a modest garden refresh might run a few thousand dollars, while a full outdoor transformation with pavers, retaining walls, and custom planting can climb well into five figures. Understanding what drives pricing helps you budget with confidence and avoid surprises.

Project size is the most obvious variable, but it is not the only one. Materials, labor, permits, and design complexity all move the final number. Landscape design fees, paver installation, retaining walls, grading, and garden beds each carry their own price ranges on the North Shore.

Hiring a fully insured local contractor matters more than many homeowners realize. A licensed, insured team protects you from liability, knows local building codes, and delivers work built for New England weather. The process, from consultation to completion, is straightforward when you work with the right partner.

The fastest way to get an accurate number is a detailed on-site estimate. By asking the right questions and planning in phases, you can stretch your budget further without sacrificing quality.`;

export default function LandscapingCostPost() {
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
      datePublished: '2026-08-31',
      dateModified: '2026-08-31',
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
        'landscaping cost lynn ma, landscaping cost Massachusetts, landscape design cost North Shore, paver patio cost Lynn MA, retaining wall cost Lynn MA',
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
            alt="Beautifully landscaped backyard in Lynn, Massachusetts"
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
              Landscaping costs in Lynn, Massachusetts vary widely depending on the scope of
              your project. In 2026, a modest garden refresh might run a few thousand dollars,
              while a full outdoor transformation with pavers, retaining walls, and custom
              planting can climb well into five figures. The good news? Understanding what
              drives pricing helps you budget with confidence and avoid surprises down the
              road.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              In this guide, we break down the key cost factors, realistic price ranges for
              popular services, and practical tips for getting the most out of your budget —
              whether you&apos;re planning a full{' '}
              <Link to="/#services" className="text-[#e07b1a] font-semibold hover:underline">
                landscape overhaul
              </Link>{' '}
              or a focused upgrade.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              What Affects Landscaping Cost
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              No two yards are alike, and neither are two quotes. Here are the five factors
              that most influence your final price.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Project Size
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The square footage of the area being transformed is the single biggest driver
              of cost. A larger patio, more garden beds, or a longer retaining wall all mean
              more materials and more hours on site. That said, larger projects often benefit
              from economies of scale on mobilization and equipment.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Materials
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Material choice dramatically moves the needle. Basic concrete pavers cost far
              less than natural stone like bluestone or granite, and standard timber costs
              less than engineered concrete block. Premium plants, stone, and pavers last
              longer, so the cheapest upfront option is rarely the best long-term value.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Labor
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Skilled labor is the backbone of a quality landscape project. Excavation,
              grading, installation, and finish work all require experience — especially in a
              climate with harsh freeze-thaw cycles. Cutting corners on labor often shows up
              a season or two later in the form of heaving pavers or settling walls.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Permits
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Depending on your town and the scope of work, you may need permits or zoning
              review — especially for retaining walls over a certain height, significant grade
              changes, or drainage work. A local contractor knows the rules and can handle
              the paperwork, which keeps the project compliant and avoids costly setbacks.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Design Complexity
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Custom patterns, curved edges, multi-level patios, and intricate planting
              designs all add labor and material. A simple, well-executed design is always
              more affordable than an elaborate one — but a thoughtful layout can add serious
              curb appeal and resale value.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Typical Landscaping Prices in Lynn &amp; the North Shore
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Here are realistic 2026 price ranges for the services homeowners ask about most.
              These are general ranges — your specific property will vary based on the factors
              above.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Landscape Design
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Professional landscape design typically runs <strong>$500 to $5,000+</strong>{' '}
              depending on the scope, from a simple planting plan to a full master plan with
              3D renderings. Many contractors credit the design fee toward the installation
              cost when you move forward.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Paver Installation
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Paver patios, walkways, and driveways generally run <strong>$12 to $30 per
              square foot</strong> installed. For a deeper dive, check out our guide to{' '}
              <Link to="/blog/paver-patio-cost-lynn-ma" className="text-[#e07b1a] font-semibold hover:underline">
                paver patio costs in Lynn, MA
              </Link>.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Retaining Walls
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Retaining walls typically cost <strong>$25 to $80 per square foot</strong>,
              depending on material and engineering requirements. Learn more in our breakdown
              of{' '}
              <Link to="/blog/retaining-wall-cost-lynn-ma" className="text-[#e07b1a] font-semibold hover:underline">
                retaining wall costs in Lynn, MA
              </Link>.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Grading &amp; Excavation
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Site preparation, grading, and drainage work typically runs{' '}
              <strong>$1,500 to $8,000+</strong>, depending on the amount of earth that needs
              to move and any drainage corrections required. Proper grading is essential on
              the North Shore, where drainage issues are common.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Garden Beds &amp; Mulching
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Garden bed installation, edging, and mulching is one of the most affordable
              ways to elevate your property, typically running <strong>$500 to $3,500</strong>{' '}
              depending on size, plant selection, and the amount of soil work required.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Why Hire a Fully Insured Local Contractor
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              For Massachusetts homeowners, hiring a fully insured, licensed local contractor
              is one of the smartest decisions you can make. Insurance protects you from
              liability if something goes wrong on your property, while licensing confirms the
              team meets state standards. A local contractor also knows the region&apos;s
              building codes, soil conditions, and freeze-thaw challenges — knowledge that
              directly affects how long your project lasts.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Working with a local team means accountability you can count on. When the crew
              is based right here on the North Shore, they&apos;re invested in their
              reputation — and they&apos;ll be there if you ever need follow-up work.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              How to Plan Your Landscaping Project
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A smooth project follows a clear sequence. It starts with a{' '}
              <strong>consultation</strong>, where you share your goals, budget, and timeline.
              Next comes a <strong>site assessment and estimate</strong>, where the contractor
              visits your property and provides a detailed written quote. Once you approve,
              the <strong>design</strong> is finalized, materials are ordered, and the{' '}
              <strong>installation</strong> begins. The process wraps with a{' '}
              <strong>final walkthrough</strong> to make sure everything meets your
              expectations.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Planning ahead matters, especially on the North Shore. Booking in early spring
              helps you secure a spot before the busy summer rush, and gives you the full
              season to enjoy your finished space.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Getting an Accurate Estimate — and What to Ask
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The best way to get an accurate number is a detailed on-site estimate. Be wary
              of quotes given sight unseen — a reputable contractor will want to walk the
              property, check drainage, and assess access before committing to a price. When
              you meet, ask a few key questions: Is the estimate itemized? Does it include
              materials, labor, and disposal? Are permits included? What is the timeline? And
              what does the warranty cover?
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A transparent, detailed quote is the sign of a professional. If a number feels
              too good to be true, it probably is — quality materials and skilled labor have
              real costs, and shortcuts now become expensive problems later.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Money-Saving Tips
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              You don&apos;t have to do everything at once. <strong>Phasing your project</strong>{' '}
              — for example, tackling the patio this year and the garden beds next — spreads
              the cost out and lets you build toward your full vision over time. Choosing{' '}
              <strong>durable materials</strong> upfront, even when they cost more, saves you
              money in the long run by reducing repairs and replacement. And a well-thought-out
              design that works with your yard&apos;s natural drainage and grade avoids
              expensive corrections later.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              FAQ
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How much does landscaping cost in Lynn, MA?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              It depends on the scope. Small projects like garden bed refreshes can start
              around $500, while full outdoor transformations with pavers and retaining walls
              often run $15,000 to $50,000 or more. A detailed on-site estimate is the only
              way to get an accurate figure for your property.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How long does a landscaping project take?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Smaller projects like mulching or garden bed installation may take a day or two,
              while a full paver patio typically takes one to two weeks. Larger multi-feature
              projects can span several weeks, depending on weather and complexity.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Do I need a permit for landscaping in Lynn?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              It depends on the scope. Retaining walls over a certain height, significant
              grade changes, and drainage work often require permits or zoning review. A local
              contractor will know the requirements and can handle the paperwork for you.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How can I save money on my landscaping project?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Phasing the project over multiple seasons, choosing durable materials that last,
              and investing in a good design upfront are the three most effective ways to
              stretch your budget without sacrificing quality.
            </p>

            {/* Inline CTA */}
            <div
              className="mt-14 p-8 text-center"
              style={{ backgroundColor: '#f5f0e8' }}
            >
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Ready to Transform Your Outdoor Space?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                Get a detailed, no-obligation estimate for your landscaping project in Lynn,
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