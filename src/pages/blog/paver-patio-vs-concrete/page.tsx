import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { paverPatioVsConcretePost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `When it comes to adding a patio to your Lynn, Massachusetts home, the choice usually comes down to two materials: paver patio or poured concrete. Both create a functional outdoor living space, but they behave very differently over time — especially through New England's freeze-thaw cycles.

Paver patios are built from individual stones or concrete blocks laid over a compacted base. Poured concrete, by contrast, is one continuous slab. That single difference shapes everything from durability and drainage to repair costs and design flexibility.

In this guide, we walk through the benefits of each, how they handle a Lynn winter, and how to decide which is right for your home and budget.`;

export default function PaverPatioVsConcretePost() {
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
      datePublished: '2026-09-07',
      dateModified: '2026-09-07',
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
        'paver patio vs concrete, pavers vs concrete patio, paver patio durability, concrete patio cracking, New England freeze thaw patio, Lynn MA hardscaping',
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
            alt="Paver patio and poured concrete patio comparison in Lynn, Massachusetts"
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
              When it comes to adding a patio to your Lynn, Massachusetts home, the choice
              usually comes down to two materials: paver patio or poured concrete. Both create
              a functional outdoor living space, but they behave very differently over time —
              especially through New England&apos;s harsh freeze-thaw cycles.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Paver patios are built from individual stones or concrete blocks laid over a
              compacted base. Poured concrete, by contrast, is one continuous slab. That single
              difference shapes everything from durability and drainage to repair costs and
              design flexibility. Here&apos;s how the two stack up, so you can choose with
              confidence for your own property.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              What Is a Paver Patio — and Its Benefits
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A paver patio is made up of interlocking stones — concrete pavers, brick, or
              natural stone — set in a pattern over a prepared base of gravel and sand. That
              modular construction is what gives pavers their biggest advantages.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Durability and Easy Spot Repair
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Because pavers move independently, they flex with the ground rather than
              fighting it. If a section does settle or a single stone gets damaged, you can
              lift out the affected pavers, fix the base, and reset them — no full tear-out
              required. That makes spot repairs far simpler and more affordable than repairing
              a cracked concrete slab.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Better Drainage
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Pavers are installed with small gaps between each stone, which allow water to
              drain through into the base below. That is a major plus in Lynn and across the
              North Shore, where heavy rain and spring snowmelt are common. Good drainage
              reduces pooling, ice hazards, and the freeze-thaw damage that plagues solid
              surfaces.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Design Flexibility
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              With pavers, you can mix colors, sizes, and laying patterns — herringbone,
              running bond, basket weave — to create a look that is truly one of a kind. Curved
              edges, borders, and inlays are all easier to achieve than with poured concrete.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              What a Poured Concrete Patio Offers — and Its Trade-Offs
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Poured concrete is one of the most budget-friendly patio options and delivers a
              clean, smooth surface that is easy to walk on and simple to maintain. For
              homeowners who want a straightforward, uniform look at a lower upfront price,
              concrete is an appealing choice.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The trade-off is cracking. Because concrete is a rigid, continuous slab, it
              cannot flex as the ground expands and contracts through New England&apos;s
              freeze-thaw cycles. Over time, that stress shows up as cracks — and once a slab
              cracks, the only real fix is often costly patching or a full replacement.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Paver Patio vs Concrete: A Side-by-Side Comparison
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Here is how the two materials compare across the factors that matter most for
              North Shore homeowners.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Long-Term Value
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Concrete is cheaper up front, but pavers tend to deliver better long-term value.
              A well-built paver patio can last decades with minimal repair, while a cracked
              concrete slab may need replacing within a relatively short span. When you factor
              in longevity and repairability, pavers often win on total cost of ownership.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Durability in Freeze-Thaw Conditions
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Freeze-thaw cycles are the single biggest threat to any outdoor surface in
              Massachusetts. Water seeps in, freezes, expands, and pushes against the material.
              Pavers handle this gracefully because they are individual units that can shift
              slightly without breaking. Concrete, being rigid, is far more prone to cracking
              under the same conditions.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Maintenance
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Both surfaces need regular sweeping and occasional cleaning. Concrete requires
              little more than an occasional wash and resealing. Pavers may need a light sweep
              of joint sand over time, but the trade-off is that any damage is easy to fix
              without replacing the whole patio.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Design Options
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Concrete offers a smooth, modern aesthetic and can be stamped or stained for
              added visual interest, but its design range is more limited. Pavers give you
              nearly unlimited combinations of color, texture, and pattern — making them the
              better choice if you want a custom, high-end look.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              How to Choose for Your Home and Budget
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              If upfront budget is your primary concern and you&apos;re comfortable with the
              possibility of future cracks, poured concrete is a solid, economical option. If
              you want a surface built to endure New England winters, with easy repairs and a
              custom look, pavers are usually the smarter long-term investment.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Your yard&apos;s drainage, grade, and how you plan to use the space should also
              weigh into the decision. A sloped or poorly draining property tends to favor
              pavers, which shed water more effectively. A flat, level area where you want a
              smooth, simple surface may suit concrete just fine.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Whichever direction you lean, working with a local team that understands Lynn and
              the North Shore makes all the difference. A proper base and correct installation
              are what ultimately determine how long your patio lasts. Explore our full range of{' '}
              <Link to="/#services" className="text-[#e07b1a] font-semibold hover:underline">
                hardscaping and landscaping services
              </Link>{' '}
              to see what we can do for your property.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              FAQ
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Are pavers better than concrete?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              For most New England homes, yes — especially over the long term. Pavers are more
              durable through freeze-thaw cycles, easier to repair, and offer far more design
              flexibility. Concrete wins only on lower upfront cost and a smooth, uniform
              surface.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Do pavers crack in the winter?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Individual pavers are very resistant to cracking because they can flex and shift
              independently as the ground freezes and thaws. That is a key reason they
              outperform rigid concrete slabs in Massachusetts winters.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How long does a paver patio last?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A properly installed paver patio can last 25 to 50 years or more with basic
              maintenance. Because damaged sections can be reset individually, you avoid the
              full replacement that a cracked concrete slab often requires.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Which is more expensive, pavers or concrete?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Concrete is generally less expensive up front. Pavers cost more to install but
              tend to deliver better long-term value through durability, easier repairs, and a
              longer lifespan. For a deeper dive into pricing, see our full guide to{' '}
              <Link to="/blog/landscaping-cost-lynn-ma" className="text-[#e07b1a] font-semibold hover:underline">
                landscaping costs in Lynn, MA
              </Link>.
            </p>

            {/* Inline CTA */}
            <div
              className="mt-14 p-8 text-center"
              style={{ backgroundColor: '#f5f0e8' }}
            >
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Not Sure Which Patio Is Right for You?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                Let our team walk your property and recommend the best material for your
                space, budget, and New England climate — at no cost to you.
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