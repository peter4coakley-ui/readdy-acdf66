import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { paverDrivewayVsAsphaltPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `Choosing between a paver driveway and an asphalt driveway is one of the most impactful decisions a Lynn, Massachusetts homeowner can make. Your driveway is the first thing visitors see, it takes a beating from traffic and weather, and it can last anywhere from a few years to several decades depending on the material you choose.

In New England, that choice matters even more. Freeze-thaw cycles, heavy snow plowing, and road salt all push driveway surfaces to their limits. In this guide, we compare paver and asphalt driveways across durability, drainage, maintenance, and resale value so you can decide what is right for your home.`;

export default function PaverDrivewayVsAsphaltPost() {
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
      datePublished: '2026-10-06',
      dateModified: '2026-10-06',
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
        'paver driveway vs asphalt, paver driveway Massachusetts, asphalt driveway, driveway freeze thaw, paver driveway Lynn MA, North Shore driveway installation',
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
            alt="Paver driveway and asphalt driveway comparison in Massachusetts"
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
              Choosing between a paver driveway and an asphalt driveway is one of the most
              impactful decisions a Lynn, Massachusetts homeowner can make. Your driveway is
              the first thing visitors see, it takes a beating from traffic and weather, and it
              can last anywhere from a few years to several decades depending on the material
              you choose.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              In New England, that choice matters even more. Freeze-thaw cycles, heavy snow
              plowing, and road salt all push driveway surfaces to their limits. In this guide,
              we compare paver and asphalt driveways across durability, drainage, maintenance,
              and resale value so you can decide what is right for your home.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Why Driveway Material Matters in a New England Climate
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Massachusetts weather is genuinely hard on paved surfaces. Through winter, water
              seeps into every crack and crevice, freezes, and expands — then thaws and repeats,
              sometimes dozens of times in a single season. That freeze-thaw cycle is the number
              one cause of driveway cracking and heaving.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Snow plowing adds physical abrasion, and road salt accelerates deterioration at
              the edges where plow blades scrape and salt accumulates. A driveway that performs
              well in a mild climate can fall apart here. That is why Lynn and North Shore
              homeowners need a surface engineered for real winter stress.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Paver Driveway Pros and Cons
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A paver driveway is built from individual interlocking stones laid in a pattern
              over a compacted gravel base — the same construction we use for our{' '}
              <Link to="/#services" className="text-[#e07b1a] font-semibold hover:underline">
                paver installation service
              </Link>
              . Because each paver moves independently, the surface flexes with the ground
              instead of fighting it.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              The Pros
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Pavers are exceptionally durable and shrug off freeze-thaw movement far better
              than rigid surfaces. If a section settles or a single stone cracks, you can lift
              out the affected pavers and reset them — no full replacement. Their curb appeal is
              unmatched, with endless combinations of color, texture, and pattern that boost a
              home&apos;s first impression instantly.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              The Cons
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The main drawback is upfront cost — pavers cost more to install than asphalt. They
              also require proper base preparation to perform well, and over time you may need
              to sweep joint sand back into the gaps after heavy rain or plowing.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Asphalt Driveway Pros and Cons
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Asphalt is the most common driveway material in the region, and for good reason:
              it is affordable and goes down fast. A fresh asphalt driveway can be installed in
              a day or two, giving you a smooth, uniform surface at a fraction of the cost of
              pavers.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              The Cons
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Asphalt is a flexible material, but it is still vulnerable to New England&apos;s
              freeze-thaw cycles. It cracks, develops potholes, and fades over time. You will
              need to sealcoat it every few years to protect it, and eventually it will require
              resurfacing or a full replacement — recurring costs that chip away at its lower
              initial price.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Head-to-Head: Pavers vs Asphalt
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Durability
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Pavers win clearly here. A well-built paver driveway can last 30 years or more
              with minimal repair, while asphalt typically lasts 15 to 20 years before needing
              major work. Pavers resist cracking and heaving because they move independently;
              asphalt cracks as the ground shifts beneath it.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Drainage
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Pavers drain better because water passes through the small gaps between stones
              into the base below, reducing pooling and ice buildup. Asphalt is a solid surface,
              so water runs off and relies entirely on the grading of your property to direct it
              away.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Maintenance
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Asphalt needs regular sealcoating, crack filling, and eventual resurfacing. Pavers
              need occasional sweeping and a light top-up of joint sand, but damage is easy and
              inexpensive to repair. Over a 20-year window, paver maintenance is usually much
              lower.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Resale Value and Curb Appeal
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              This is where pavers pull far ahead. A paver driveway dramatically improves curb
              appeal and can add real value at resale, making your home stand out on the market.
              Asphalt looks functional but plain, and a weathered asphalt driveway can actually
              work against you when buyers are comparing homes.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Which Is the Better Fit for a Lynn Home?
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              If lowering your upfront spend is the priority and you accept the need for
              periodic sealcoating and eventual resurfacing, asphalt is the economical route. It
              gets you a functional driveway quickly.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              If you want a driveway built to survive Massachusetts winters, with easy repairs,
              excellent drainage, and standout curb appeal that adds value to your home, pavers
              are usually the smarter long-term investment. For most Lynn and North Shore
              homeowners planning to stay in their homes for years, the paver driveway is worth
              the higher initial cost.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Whichever you choose, proper base preparation and installation are what determine
              how long a driveway lasts. Working with a local team that understands New England
              conditions makes all the difference. To learn more about our company and how we
              work, explore our{' '}
              <Link to="/#services" className="text-[#e07b1a] font-semibold hover:underline">
                full range of services
              </Link>{' '}
              or browse the{' '}
              <Link to="/faq" className="text-[#e07b1a] font-semibold hover:underline">
                frequently asked questions
              </Link>{' '}
              for more guidance on planning your project.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              FAQ
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Do paver driveways crack in Massachusetts winters?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Individual pavers rarely crack because they flex and shift independently as the
              ground freezes and thaws. That independent movement is exactly why pavers
              outperform rigid surfaces in New England&apos;s climate.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How long does a paver driveway last?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A properly installed paver driveway can last 30 years or more with basic care.
              Because damaged sections can be reset stone by stone, you avoid the full
              replacement that asphalt eventually requires.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Is asphalt or pavers cheaper upfront?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Asphalt is cheaper upfront by a wide margin. Pavers cost more to install but tend
              to deliver better long-term value through durability, easier repairs, and higher
              resale appeal.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Can you install a paver driveway over an old asphalt one?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Sometimes, but it depends on the condition of the asphalt and the base beneath it.
              In many cases the old surface is removed and a fresh compacted base is built so
              the pavers perform the way they should for decades.
            </p>

            {/* Inline CTA */}
            <div
              className="mt-14 p-8 text-center"
              style={{ backgroundColor: '#f5f0e8' }}
            >
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Ready to Upgrade Your Driveway?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                Let our team assess your property and recommend the best driveway material for
                your home, budget, and New England climate — at no cost to you.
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