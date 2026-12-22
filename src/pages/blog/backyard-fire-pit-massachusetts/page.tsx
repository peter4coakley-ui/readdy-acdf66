import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { backyardFirePitPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `Planning a backyard fire pit area in Massachusetts comes down to a few decisions made before any digging starts: where it goes, what it's built from, whether it burns wood or gas, and how the base is prepared to survive New England's freeze-thaw cycles. RMS Landscaping & Construction builds fire pit areas as part of its outdoor construction service for homeowners in Lynn, MA and across the North Shore.`;

export default function BackyardFirePitPost() {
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
      datePublished: '2026-10-14',
      dateModified: '2026-10-14',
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
        'backyard fire pit massachusetts, fire pit area, wood burning vs gas fire pit, fire pit installation Lynn MA, North Shore outdoor construction, freeze-thaw hardscaping',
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
            alt="Paver patio seating area with a fire pit in a Massachusetts backyard"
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
              Planning a backyard fire pit area in Massachusetts really comes down to a few
              decisions you make before any digging starts: where it goes, what it&apos;s
              built from, whether it burns wood or gas, and how the base is prepared to
              survive New England freeze-thaw cycles. Get those right and you&apos;ll have a
              gathering spot that lasts for decades. RMS Landscaping &amp; Construction builds
              fire pit areas as part of its outdoor construction service for homeowners in
              Lynn, MA and across the North Shore.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Here&apos;s what to think through, in the order it actually matters.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Choosing the Location
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Safety clearances come first. A fire pit needs room to breathe — keep it well
              clear of the house, fences, deck railings, tree branches, and any low roof
              overhangs or eaves. Anything that can catch a stray spark or hold heat should be
              given real distance, not just a comfortable-looking gap.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Then think about how you&apos;ll actually use it. Wind direction matters — you
              want smoke drifting away from your seating, not into it. Flat, well-draining
              ground is essential; a spot that pools water after spring rain will undermine
              the base over time. And leave enough room around the pit for chairs to sit back
              a full step, with a clear walking path so guests aren&apos;t squeezing past the
              flames.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Materials That Survive Massachusetts Winters
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Freeze-thaw cycles are the real test in New England. Water gets into a joint,
              freezes, expands, and pushes everything apart. Over a few winters, a fire pit
              built on a poor base will heave, crack, and shift. The fix isn&apos;t a special
              material — it&apos;s doing the base correctly the first time.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Natural stone and commercial-grade concrete blocks are the two materials we rely
              on most for fire features. Both handle heat and weather well, and both are at
              their best sitting on a properly excavated, compacted, and drained foundation.
              We build with premium materials from trusted New England suppliers — including
              Unilock and Techo-Bloc pavers, natural stone, and commercial-grade concrete
              blocks — so the ring itself and the patio around it are as durable as the base
              beneath them.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Wood-Burning vs. Gas
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Wood-burning fire pits give you the crackle, smell, and open-flame experience
              people picture when they imagine a backyard fire. They&apos;re simpler to build
              if you don&apos;t need a gas line run to the spot, and you&apos;re only limited
              by your supply of seasoned wood.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Gas fire pits trade that for convenience. You get an instant, adjustable flame
              with no ash, no smoke management, and no firewood to store. The trade-off is a
              gas line running out to the pit, which adds a step to the build and needs to be
              done to code. Neither is &quot;better&quot; — it depends on how often you&apos;ll
              light it, whether you want to cook over it, and whether running a line to that
              spot makes sense for your yard.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Permits and Safety
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A fire pit looks simple, but anything structural — and especially anything with
              a gas line — runs into local rules. Building codes, setback requirements from
              property lines and structures, and burn regulations can all come into play, and
              they vary from town to town across the North Shore.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              This is exactly where hiring a licensed contractor pays off. RMS Landscaping
              &amp; Construction is fully licensed and fully insured with both general
              liability and workers compensation coverage, and we pull all necessary permits
              for structural work. That means the project is done to code, inspected where
              required, and built so you&apos;re not second-guessing it later.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              How RMS Approaches the Job
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Fire pit areas fall under our outdoor construction service, which also covers
              steps, outdoor kitchens, and other structural outdoor features. In practice, a
              fire pit is rarely a standalone project — it&apos;s usually the anchor of a
              larger outdoor room, sitting on a{' '}
              <Link to="/paver-patios" className="text-[#e07b1a] font-semibold hover:underline">
                paver patio
              </Link>{' '}
              with surrounding seat walls, walkways, or garden beds. Designing it as part of
              that bigger picture is how you get a space that feels intentional instead of
              dropped in.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Every project is built to handle harsh Massachusetts winters and freeze-thaw
              cycles, and we&apos;ve completed over 500 projects across the North Shore. Our
              masons and landscapers average 8+ years of experience, so the details that
              matter — base prep, drainage, and materials — are handled by people who&apos;ve
              done them hundreds of times.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              We serve Lynn, MA and the surrounding North Shore communities, with residential
              and commercial work alike. If you&apos;re weighing a fire pit against a larger
              backyard upgrade, our{' '}
              <Link to="/#services" className="text-[#e07b1a] font-semibold hover:underline">
                full range of services
              </Link>{' '}
              walks through what&apos;s possible, and our{' '}
              <Link to="/faq" className="text-[#e07b1a] font-semibold hover:underline">
                FAQ
              </Link>{' '}
              answers the questions homeowners ask most.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              When to Get Help — and When You Don&apos;t Need It
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A freestanding fire bowl or a simple kit placed flat on an existing patio is
              something many homeowners handle themselves. The line is crossed once the work
              becomes structural or permanent: a built-in stone ring, a gas line, a seat wall,
              or a base that has to survive New England winters without moving. Those aren&apos;t
              weekend projects — they&apos;re cases where doing it wrong means paying twice.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              If you&apos;re in that second group, the easiest next step is a conversation.
              We offer free, detailed estimates delivered within 48 hours, with no hidden fees
              and no pressure. Reach out at{' '}
              <Link to="/#contact" className="text-[#e07b1a] font-semibold hover:underline">
                our contact page
              </Link>{' '}
              or give us a call at (334) 769-6576 to talk through your space.
            </p>

            {/* Inline CTA */}
            <div className="mt-14 p-8 text-center" style={{ backgroundColor: '#f5f0e8' }}>
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Ready to Build Your Fire Pit Area?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                Let our team design a fire pit area built for New England — from site prep and
                base work to the finished stonework. Get a detailed quote at no cost to you.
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