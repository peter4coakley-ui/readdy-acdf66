import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { yardDrainagePost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `Massachusetts weather is hard on yards. Heavy spring rain, winter snowmelt, and constant freeze-thaw cycles all push water into places it should not be, which makes poor drainage one of the most common and costly problems homeowners face on the North Shore. A soggy lawn or a puddle that never dries is more than an eyesore - it can damage grass, patios, foundations, and retaining walls.

Why drainage matters more in New England: freeze-thaw cycles expand and contract soil, spring snowmelt dumps gallons of water into the yard all at once, and many Lynn-area soils are clay-heavy, meaning they drain slowly. Standing water suffocates grass roots, erodes mulch and soil, heaves patios and walkways, and can seep into basements and weaken foundations.

Six warning signs your yard has a drainage problem: water pooling after rain, soggy spots that never dry, water seeping toward the foundation or basement, eroded mulch and soil, moss or mildew in the lawn, and a patio or walkway that sinks or shifts.

The most common causes include improper grading (the yard sloping toward the house), compacted or clay soil that will not absorb water, missing or clogged downspout extensions, and hardscape installed without proper base drainage.

The best fixes for Massachusetts yards include regrading and site preparation, French drains and catch basins, downspout extensions, and dry wells. Each solution suits a different problem and yard.

Professional grading and excavation matters because correct slope, proper base prep, and drainage built to survive New England winters are what separate a fix that lasts from one that fails after the first thaw.`;

export default function YardDrainagePost() {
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
      datePublished: '2026-09-22',
      dateModified: '2026-09-22',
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
        'yard drainage problems Massachusetts, yard drainage solutions Massachusetts, french drain Lynn MA, why is my yard always wet, yard drainage North Shore MA',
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
            alt="Yard drainage solution with a French drain and catch basin in a Lynn, Massachusetts backyard"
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
              Massachusetts weather is genuinely hard on yards. Heavy spring rain, winter
              snowmelt, and relentless freeze-thaw cycles all push water into places it
              shouldn&apos;t be — which is exactly why poor drainage is one of the most common
              and costly problems homeowners face here on the North Shore. If your yard is
              always wet, if water pools for days after a storm, or if you&apos;re wondering
              &ldquo;why is my yard always wet?&rdquo; you&apos;re not alone, and you&apos;re
              not stuck with it.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A soggy lawn or a puddle that never dries is more than an eyesore. It can kill
              grass, erode mulch and soil, heave patios and walkways, and worst of all, seep
              toward your foundation. The good news is that most yard drainage problems in
              Massachusetts have well-understood causes and proven fixes. For a broader look at
              how drainage fits into a bigger project, see our guide to{' '}
              <Link to="/blog/hardscaping-cost-massachusetts" className="text-[#e07b1a] font-semibold hover:underline">
                hardscaping costs in Massachusetts
              </Link>.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Why Drainage Matters More in New England
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Three regional realities make drainage a bigger deal in Massachusetts than in
              most parts of the country. First, <strong>freeze-thaw cycles</strong>: through
              winter and early spring, soil freezes, thaws, and refreezes repeatedly. Water
              trapped in the ground expands as it freezes, which gradually heaves patios,
              walkways, and retaining walls and creates cracks for more water to enter.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Second, <strong>spring snowmelt</strong> releases a winter&apos;s worth of snow
              all at once — often onto ground that&apos;s still frozen underneath, so the water
              can&apos;t soak in and instead runs across the surface. Third, much of the North
              Shore sits on <strong>clay-heavy soil</strong>, which drains slowly even in ideal
              conditions. Put those three together and you get standing water that damages
              lawns, undermines hardscapes, and puts foundations and walls at risk. If you have
              a retaining wall on your property, it&apos;s especially vulnerable — see our guide
              to{' '}
              <Link to="/blog/retaining-wall-cost-lynn-ma" className="text-[#e07b1a] font-semibold hover:underline">
                retaining wall costs in Lynn, MA
              </Link>{' '}
              for how water pressure affects wall longevity.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              6 Warning Signs Your Yard Has a Drainage Problem
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Drainage problems rarely appear out of nowhere. They usually give you plenty of
              warning — you just have to know what to look for. Here are the six most common
              signs we see on North Shore properties.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              <strong>1. Water pooling after rain.</strong> Puddles that linger for hours — or
              days — after a storm are the clearest sign that water has nowhere to go.{' '}
              <strong>2. Soggy spots that never dry.</strong> Even without recent rain, some
              areas stay soft and spongy, indicating a chronically high water table or poor
              soil drainage. <strong>3. Water seeping toward the foundation or basement.</strong>{' '}
              Damp basement walls, a musty smell, or visible water near the foundation are
              serious warning signs that should never be ignored.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              <strong>4. Eroded mulch and soil.</strong> If mulch and topsoil are washing away
              or piling up in low spots, water is moving across your yard faster than it can
              soak in. <strong>5. Moss or mildew in the lawn.</strong> Moss, algae, and mildew
              thrive in consistently damp conditions — a telltale clue of poor drainage.{' '}
              <strong>6. A patio or walkway that sinks or shifts.</strong> When water undermines
              the base beneath hardscapes, pavers settle unevenly, and if it&apos;s happening to
              your patio, be sure to read about{' '}
              <Link to="/blog/paver-patio-cost-lynn-ma" className="text-[#e07b1a] font-semibold hover:underline">
                paver patio costs in Lynn, MA
              </Link>{' '}
              before you repair.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              The Most Common Causes
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Almost every drainage problem traces back to one of four root causes.{' '}
              <strong>Improper grading</strong> is the most common: if the yard slopes toward
              the house instead of away from it, every rainstorm sends water toward your
              foundation. <strong>Compacted or clay soil</strong> is the second — heavy clay
              and soil packed down by construction or foot traffic absorb very little water,
              so it runs off across the surface instead.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              <strong>Missing or clogged downspout extensions</strong> are the third: when
              gutters dump roof water right next to the foundation, all that volume soaks in
              exactly where you don&apos;t want it. And <strong>hardscape without proper base
              drainage</strong> is the fourth — patios and walkways built without drainage
              underneath trap water against the house and cause the sinking and shifting
              described above.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              The Best Fixes for Massachusetts Yards
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The right solution depends on the problem, but these are the fixes that hold up
              best through New England weather.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              <strong>Regrading and site preparation</strong> is the foundation of good
              drainage. By reshaping the yard so it slopes gently away from the house, water is
              directed where it belongs. This is the first step for most drainage problems and
              is often combined with fresh topsoil and seeding.{' '}
              <strong>French drains and catch basins</strong> capture and redirect subsurface
              and surface water. A French drain — a gravel-filled trench with a perforated pipe
              — is ideal for chronically wet areas, while catch basins collect water at low
              points and channel it away. If you&apos;ve searched for &ldquo;french drain Lynn
              MA,&rdquo; this is usually the fix you&apos;re looking for.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              <strong>Downspout extensions</strong> are a simple but powerful fix: extending
              gutters several feet from the foundation moves roof water away from the house
              instead of dumping it at the base.{' '}
              <strong>Dry wells</strong> are underground gravel chambers that collect and
              slowly release stormwater back into the soil — a great option for yards with
              limited places to discharge water. Many properties need a combination of these
              solutions working together, which is why an on-site assessment matters so much.
              You can see how our work holds up by browsing the{' '}
              <Link to="/#services" className="text-[#e07b1a] font-semibold hover:underline">
                full list of services
              </Link>{' '}
              we offer.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Why Professional Grading and Excavation Matters
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Drainage work is one of those projects where subtle mistakes have expensive
              consequences. The correct slope — often just a small percentage of grade — has to
              be measured and built precisely, or water will still travel the wrong way. Base
              prep has to be done right so the fix doesn&apos;t settle or fail after a single
              season. And every trench, basin, and outlet has to be sized for how much water your
              roof and yard actually produce.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              That&apos;s where professional grading and excavation makes all the difference.
              RMS Landscaping &amp; Construction is fully licensed and insured in Massachusetts,
              and we build drainage systems engineered to survive the freeze-thaw winters and
              clay soils of the North Shore. From correcting the grade to installing French
              drains, catch basins, and dry wells, we handle the groundwork so your fix lasts —
              not just until the first spring thaw.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              FAQ
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Do I need a French drain for my yard?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A French drain is usually the right solution for chronically wet areas where water
              collects underground or in a low spot with nowhere to drain. If your problem is
              surface water running toward the house, regrading or a catch basin may be enough.
              A quick on-site assessment will tell you which fix — or combination — your yard
              actually needs.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Can poor drainage damage my foundation?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Yes — this is one of the most serious risks of poor drainage. Water that pools
              against your foundation can seep into the basement, cause musty odors and mold,
              and over time crack or weaken concrete. In winter, that water freezes and expands,
              putting even more pressure on foundation walls. Fixing drainage early is far
              cheaper than repairing foundation damage later.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How much does fixing yard drainage cost in Massachusetts?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Cost depends on the scope. Simple fixes like downspout extensions can be a few
              hundred dollars, while full regrading runs several thousand, and French drains or
              dry wells fall somewhere in between depending on length and depth. The only way to
              get an accurate number is a free on-site estimate, since every yard drains
              differently.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Will regrading ruin my lawn?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              It will disturb the existing lawn, but that&apos;s part of the process — and the
              end result is a healthier yard. We typically finish regrading work with fresh
              topsoil and new seed, so your lawn comes back better than before and drains the
              way it should.
            </p>

            {/* Inline CTA */}
            <div
              className="mt-14 p-8 text-center"
              style={{ backgroundColor: '#f5f0e8' }}
            >
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Tired of a Wet, Soggy Yard?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                Request a free, no-obligation estimate for your yard drainage project in Lynn,
                MA and across the North Shore. Call us at{' '}
                <a href="tel:3347696576" className="text-[#e07b1a] font-semibold hover:underline whitespace-nowrap">
                  (334) 769-6576
                </a>{' '}
                or send us your project details.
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