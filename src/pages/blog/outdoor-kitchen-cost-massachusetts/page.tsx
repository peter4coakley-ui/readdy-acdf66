import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { outdoorKitchenCostPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `How much does an outdoor kitchen cost in Massachusetts? From basic grilling stations to full kitchens with pizza ovens, here's a realistic breakdown of what to expect, what drives the price, and how to plan a build that survives New England winters.`;

export default function OutdoorKitchenCostPost() {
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
      datePublished: '2026-09-15',
      dateModified: '2026-09-15',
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
        'outdoor kitchen cost massachusetts, outdoor kitchen cost MA, outdoor kitchen price, built-in grill cost, outdoor kitchen paver patio, New England outdoor kitchen',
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
            alt="Outdoor kitchen on a paver patio in Massachusetts"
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
              An outdoor kitchen is one of the most rewarding upgrades a Massachusetts
              homeowner can make. It stretches a famously short warm season, turns your
              backyard into an entertaining hub, and adds genuine resale value to your
              property. But it&apos;s also a real investment — and knowing what it costs up
              front helps you plan a build that fits both your lifestyle and your budget.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Here&apos;s what an outdoor kitchen costs in Massachusetts, what drives the
              price, and the considerations that matter most for New England homes.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Why Build an Outdoor Kitchen in Massachusetts?
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Massachusetts summers are precious and brief. An outdoor kitchen extends the
              season you can actually enjoy your yard, letting you cook, host, and relax
              outside from late spring well into the fall. It also keeps heat, smoke, and
              cooking mess out of the house during the humid months.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              For entertaining, there&apos;s nothing quite like it — guests naturally gather
              around a grill, and a well-designed kitchen becomes the centerpiece of summer
              cookouts and holiday weekends. And from a value standpoint, outdoor living
              features consistently rank among the improvements buyers notice most.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Outdoor Kitchen Cost: A Tiered Breakdown
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Outdoor kitchens in Massachusetts typically fall into three broad tiers,
              depending on the appliances, materials, and footprint you choose.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Basic Grilling Station: $5,000 – $12,000
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A simple setup with a built-in gas grill, a small run of countertop, and a
              compact paver base. This is the most economical way to add permanent outdoor
              cooking space without breaking the bank.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Mid-Range Kitchen: $12,000 – $30,000
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              This tier adds a larger island with seating, a side burner or refrigerator,
              quality countertop material, and a more substantial paver or stone base. It&apos;s
              the sweet spot for most homeowners who entertain regularly.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              High-End Full Outdoor Kitchen: $30,000 – $75,000+
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A complete outdoor cooking and dining experience — premium appliances, a pizza
              oven, multiple work surfaces, built-in refrigeration, sink with plumbing, and
              extensive stonework. These projects are custom builds tailored to serious home
              chefs and frequent hosts.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              What Drives the Cost
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Appliances
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The grill, refrigerator, side burners, and any specialty pieces like a pizza
              oven are usually the single largest line item. Built-in, weather-rated outdoor
              appliances cost more than freestanding options but last far longer in the
              elements.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Countertop Material
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Granite, quartzite, and other dense natural stones are the go-to choices because
              they resist staining, heat, and freeze-thaw damage. Higher-end or thicker slabs
              push the price up quickly.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Paver or Stone Base
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Your kitchen needs a stable, level foundation. A properly installed paver patio
              base provides exactly that — and its cost scales with the square footage of your
              project. For a sense of what that foundation runs, see{' '}
              <Link to="/blog/paver-patio-cost-lynn-ma" className="text-[#e07b1a] font-semibold hover:underline">
                what a paver patio costs in Lynn, MA
              </Link>.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Utility Hookups
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Running gas, electric, and water lines to your kitchen adds meaningful cost.
              The further the utilities have to travel from your home, and the more trenching
              or permitting required, the higher the bill.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Weatherproofing
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              In Massachusetts, weatherproofing isn&apos;t optional. Stainless steel
              construction, sealed seams, durable covers, and proper drainage all protect your
              investment from snow, ice, and freezing temperatures.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Massachusetts-Specific Considerations
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              New England&apos;s freeze-thaw cycles punish outdoor construction more than most
              climates. Water seeps into gaps, freezes, and expands — which is why material
              choice matters enormously. Dense, non-porous stone countertops and
              freeze-resistant paver bases are worth the upfront cost here, because they stand
              up to decades of winter without cracking or heaving.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Permits are another key Massachusetts consideration. Any work involving gas
              lines, and often plumbing or electrical, will require the proper permits and
              licensed professionals. Gas line installation in particular must meet strict
              code — this isn&apos;t a step to skip or DIY. For a broader look at what these
              projects involve, read our guide to{' '}
              <Link to="/blog/hardscaping-cost-massachusetts" className="text-[#e07b1a] font-semibold hover:underline">
                hardscaping costs in Massachusetts
              </Link>.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Building Your Kitchen on a Paver Patio Base
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The foundation is everything. A paver patio base is the natural choice for an
              outdoor kitchen because it&apos;s stable, drains well, and — unlike a poured
              slab — flexes with New England&apos;s freeze-thaw cycles without cracking. That
              means your kitchen stays level season after season.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              As paver installation specialists, we build the base and the surrounding
              hardscaping to work together — so your kitchen island, walkways, and patio feel
              like one cohesive outdoor room. If your yard has grade changes, a{' '}
              <Link to="/blog/retaining-wall-cost-lynn-ma" className="text-[#e07b1a] font-semibold hover:underline">
                retaining wall may also factor into the site prep
              </Link>{' '}
              and its cost.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              DIY vs. Hiring a Professional Contractor
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A simple freestanding grill on an existing patio is a weekend DIY project. But a
              built-in kitchen — with stone countertops, a paver base, and gas, electric, and
              plumbing hookups — is firmly professional territory. The structural work,
              utility runs, and permitting require licensed contractors who know Massachusetts
              code.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Hiring a pro also protects your investment. A correctly built kitchen on a
              proper base will last decades; a rushed DIY build with the wrong materials can
              fail after its first New England winter. When you&apos;re ready to talk through
              your project,{' '}
              <Link to="/#contact" className="text-[#e07b1a] font-semibold hover:underline">
                get a free estimate from our team
              </Link>{' '}
              — there&apos;s no obligation and no pressure.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              FAQ
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Do I need a permit for an outdoor kitchen in Massachusetts?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              In most cases, yes. Any gas line work, and often plumbing or electrical, requires
              permits and licensed professionals. Your contractor will typically handle the
              permitting as part of the project, but it&apos;s a cost and step you should plan
              for from the start.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Can I use an outdoor kitchen in the winter?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              With weather-rated appliances and proper winterization, many outdoor kitchens can
              be used for grilling year-round. However, plumbing lines should be shut off and
              drained before hard freezes, and appliances should be covered or protected to
              extend their life.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              What is the cheapest way to add outdoor cooking space?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A freestanding quality gas grill on an existing paver patio is by far the most
              affordable route. If you want a built-in look down the line, you can upgrade in
              phases — adding countertops, then a base, then appliances — rather than building
              everything at once.
            </p>

            {/* Inline CTA */}
            <div
              className="mt-14 p-8 text-center"
              style={{ backgroundColor: '#f5f0e8' }}
            >
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Ready to Cook Outdoors?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                Let our team design an outdoor kitchen built for New England — from the paver
                base to the final appliance. Get a detailed quote at no cost to you.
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