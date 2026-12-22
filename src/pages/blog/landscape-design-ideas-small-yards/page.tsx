import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { landscapeDesignIdeasPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `A small yard does not mean a boring yard. With the right landscape design ideas, even the tightest Lynn, Massachusetts lot can feel spacious, private, and packed with personality. This guide walks through practical landscape design ideas for small yards that squeeze every inch of value out of compact outdoor space.

The first trick is to think vertically. Vertical gardening and living walls turn unused fences and walls into lush growing space, freeing up the ground for seating and pathways. Trellises, wall planters, and climbing vines add greenery without consuming a single square foot of lawn.

Multi-functional hardscaping is the next cornerstone. Built-in bench seating that doubles as a retaining wall, a raised patio that hides storage beneath, and step-and-planter combinations all do double duty. Choosing fewer, larger elements keeps a small space from feeling cluttered while still offering real function.

Layered planting creates depth and privacy. By placing taller evergreens and shrubs at the back, mid-height flowering perennials in the middle, and low groundcovers at the front, you build a sense of distance that makes the yard feel larger. Strategic screening also hides the neighbor's fence and frames a more intimate outdoor room.

Even compact yards can enjoy a water feature or fire pit. A small bubbling fountain masks street noise and adds a calming focal point, while a low-profile fire pit extends the outdoor season into New England's cooler evenings. Both are achievable in tight footprints with thoughtful placement.

Lighting is the secret to expanding visual space after dark. Up-lighting trees and walls, washing light across a fence, and lining paths with low fixtures all draw the eye outward and upward, making a small yard feel open and inviting at night.

Finally, low-maintenance plant choices keep a small space looking its best without constant upkeep. Dwarf evergreens, ornamental grasses, and native perennials deliver year-round structure and color while staying tidy in a compact footprint.

The best part is that a well-designed small yard often needs less material and labor than a sprawling one, so your budget goes further on quality. For a free, no-obligation design consultation in Lynn, MA and the North Shore, reach out to RMS Landscape Construction.`;

export default function LandscapeDesignIdeasPost() {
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
        name: 'RMS Landscape Construction',
      },
      publisher: {
        '@type': 'Organization',
        name: 'RMS Landscape Construction',
        logo: {
          '@type': 'ImageObject',
          url: 'https://storage.readdy-site.link/project_files/9c0e7ba3-fbc3-4d2a-a826-3d1303d6cc80/497915c9-6dc0-4339-9fb3-9a37ede46872_compressed_ChatGPT-Image-Jul-2-2026-08_47_39-PM.webp',
        },
      },
      image: post.thumbnail,
      mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
      articleBody,
      keywords:
        'landscape design ideas small yards, small yard landscaping Massachusetts, compact yard design North Shore, vertical gardening Lynn MA, low-maintenance landscaping small spaces',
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
            alt="Landscape design ideas for a small New England yard with vertical garden and paver seating"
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
              <span>By RMS Landscape Construction</span>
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
              A small yard doesn&apos;t have to mean a boring yard. With the right landscape
              design ideas, even the tightest Lynn, Massachusetts lot can feel spacious,
              private, and packed with personality. Whether you&apos;re working with a narrow
              city plot or a compact suburban side yard, these smart strategies will help you
              maximize every single inch.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The biggest misconception about small spaces is that you have to do less. In
              reality, the opposite is true — small yards reward thoughtful, layered design
              more than sprawling lawns ever will. For more on how these features come
              together on a full budget, see our guide to{' '}
              <Link to="/blog/hardscaping-cost-massachusetts" className="text-[#e07b1a] font-semibold hover:underline">
                hardscaping costs in Massachusetts
              </Link>.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Vertical Gardening and Living Walls
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              When you can&apos;t build out, build up. Vertical gardening turns unused fences,
              walls, and bare siding into thriving green space. Trellises with climbing vines,
              wall-mounted planters, and full living walls add lush texture without consuming
              a single square foot of ground. This frees up your limited footprint for the
              things that need it most — seating, paths, and entertaining areas.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Multi-Functional Hardscaping and Seating
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              In a small yard, every element should earn its keep. A built-in bench that
              doubles as a retaining wall, a raised paver patio with hidden storage beneath,
              or step-and-planter combinations all do double duty. The trick is to choose
              fewer, larger pieces rather than many small ones — this keeps the space from
              feeling cluttered while still delivering real function. Explore our{' '}
              <Link to="/#services" className="text-[#e07b1a] font-semibold hover:underline">
                hardscaping and construction services
              </Link>{' '}
              to see how these features can be custom-built for your yard.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Layered Planting for Depth and Privacy
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Layering is the designer&apos;s best trick for making a small yard feel larger
              and more private. Place taller evergreens and shrubs at the back, mid-height
              flowering perennials in the middle, and low groundcovers at the front. This
              stair-step effect builds a sense of depth and distance, while strategic
              screening hides the neighbor&apos;s fence and frames your yard as an intimate,
              contained outdoor room.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Compact Water Features and Fire Pits
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              You don&apos;t need a sprawling estate to enjoy a water feature or fire pit. A
              small bubbling fountain masks street noise and adds a soothing focal point,
              while a low-profile fire pit extends your outdoor season deep into New
              England&apos;s cooler evenings. Both are entirely achievable in tight footprints
              with thoughtful placement — tucked into a corner or centered as a natural
              gathering spot.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Lighting Tricks to Expand Visual Space
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              After dark, lighting becomes your most powerful space-expanding tool.
              Up-lighting trees and architectural walls, washing soft light across a fence,
              and lining paths with low fixtures all pull the eye outward and upward. The
              result is a yard that feels open, layered, and inviting long after the sun goes
              down — without adding a single plant or paver.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Low-Maintenance Plant Choices for Small Spaces
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Small spaces look their best when they stay tidy with minimal effort. Dwarf
              evergreens, ornamental grasses, and hardy native perennials deliver year-round
              structure and color while keeping a compact footprint. These low-maintenance
              picks resist the weeds and overgrowth that quickly overwhelm a tight space,
              so your yard looks polished with far less upkeep.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              FAQ
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Can a small yard really feel spacious?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Absolutely. Vertical gardening, layered planting, and strategic lighting all
              create the illusion of depth and distance, making even a compact lot feel open
              and intentional.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              What is the best way to add privacy to a small yard?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A combination of tall evergreen screening, layered shrubs, and a vertical garden
              on the fence works beautifully. These block sightlines without making the space
              feel enclosed or cramped.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How much does landscaping a small yard cost?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Because small yards use less material and labor, your budget often stretches
              further on higher-quality plants and hardscaping. The best way to get an
              accurate number is a free on-site estimate tailored to your space.
            </p>

            {/* Inline CTA */}
            <div
              className="mt-14 p-8 text-center"
              style={{ backgroundColor: '#f5f0e8' }}
            >
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Ready to Transform Your Small Yard?
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                Get a free, no-obligation design consultation for your compact outdoor space
                in Lynn, MA and across the North Shore.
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