import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { hardscapingContractorQuestionsPost as post } from '@/mocks/blog';

const siteUrl = 'https://rmslandscapeconstruction.com';

const articleBody = `Before you hire a hardscaping contractor in Massachusetts, ask how they prepare and compact the base, how they handle drainage, who pulls permits for walls and grade changes, what insurance they carry, how detailed the written estimate is, and what the final walkthrough covers. Those answers decide whether a patio or wall still performs after several New England winters.`;

const headingClass =
  'text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4';

const subheadingClass =
  'text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3 mt-6';

const bodyStyle = { fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' };

const linkClass = 'text-[#e07b1a] font-semibold hover:underline';

export default function HardscapingContractorQuestionsPost() {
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
      headline: 'What to Ask a Hardscaping Contractor in Massachusetts Before You Hire',
      description: post.excerpt,
      datePublished: '2026-11-19',
      dateModified: '2026-11-19',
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
        'hardscaping contractor Massachusetts, questions to ask a hardscaping contractor, paver patio contractor Lynn MA, retaining wall contractor North Shore MA, hardscaping estimate Massachusetts',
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
        <section
          className="relative pt-40 pb-24 overflow-hidden"
          style={{ backgroundColor: '#0f1d3a' }}
        >
          <img
            src={post.thumbnail}
            alt={post.thumbnailAlt}
            width="1600"
            height="900"
            className="absolute inset-0 w-full h-full object-cover object-top opacity-30"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(135deg, rgba(15,29,58,0.92) 0%, rgba(15,29,58,0.78) 100%)',
            }}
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
              style={bodyStyle}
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
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Before you hire a hardscaping contractor in Massachusetts, the questions that
              matter most are: How do you prepare and compact the base? How do you handle
              drainage? Who pulls the permits for walls over four feet and for grade changes?
              What insurance do you carry, and can I see it? How detailed is the written
              estimate? And what does the final walkthrough cover? Those six answers decide
              whether a patio or retaining wall is still performing after several New England
              winters — while the paver sample and the price are still the two things most
              homeowners lead with.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              A hardscaping project is mostly invisible work. Roughly everything that determines
              how the finished surface behaves is buried before you ever see a paver. That means
              your job during the hiring conversation is not to judge the finished product — you
              can&apos;t — but to find out how the contractor thinks about what&apos;s under it.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Below are the questions worth asking, what a solid answer sounds like, and what a
              vague one is telling you.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>1. How Do You Prepare and Compact the Base?</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Ask them to walk you through it in order: how deep they excavate, what material
              goes in, how thick each lift is, and what they compact it with. A contractor who
              does this well can describe the layers without pausing, because they&apos;ve
              explained it a hundred times.
            </p>
            <ul
              className="text-[#1a1a1a] text-base leading-relaxed mb-5 space-y-2 list-disc pl-5"
              style={bodyStyle}
            >
              <li>
                <strong>Good answer:</strong> excavation to a depth that fits the whole build up,
                gravel placed in thin lifts and mechanically compacted, moisture controlled
                along the way, then a screeded bedding layer.
              </li>
              <li>
                <strong>Vague answer:</strong> &quot;We use a good base,&quot; or &quot;we do it
                the standard way.&quot; If they can&apos;t name the material or the compaction
                method, they may not be doing it.
              </li>
            </ul>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              This is also the right moment to ask whether they&apos;ll build over an existing
              surface. The answer should be no — a new patio inherits the old one&apos;s
              problems. You can read more about how a properly built patio is assembled on our{' '}
              <Link to="/paver-patios" className={linkClass}>
                paver patio installation page
              </Link>
              .
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>2. How Do You Handle Drainage?</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Water, not traffic, is what destroys hardscaping in this climate. So ask where
              water goes when it leaves the new surface — and what happens to water that was
              already a problem before you started.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              A good answer includes a consistent pitch built into the surface and the base,
              plus a plan for the destination: a grade correction, a downspout extension, or
              drainage work if the yard already collects water. A vague answer treats slope as
              an afterthought, or says &quot;it drains to the lawn&quot; without knowing where
              the lawn drains to.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              On sloped North Shore properties this is often the whole project. If your yard
              holds water, the honest scope includes the fix — see our{' '}
              <Link to="/#services" className={linkClass}>
                grading and excavation services
              </Link>{' '}
              — rather than paving over the problem.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>
              3. Are You Licensed, and Who Pulls the Permits?
            </h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Ask whether they&apos;re licensed to work in Massachusetts, and — more
              specifically — who is responsible for permits on your project. Structural work is
              where this matters: retaining walls over four feet, significant grade changes, and
              anything requiring town approval.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              A good answer is direct: they pull the permits for structural work, they&apos;re
              familiar with zoning and permit requirements in your town, and they&apos;ll tell
              you what the process looks like. A vague answer usually means the permit becomes
              your job, or worse, gets skipped. RMS pulls the necessary permits for structural
              work including walls over four feet and significant grade changes, and we&apos;re
              familiar with local zoning and permitting in Lynn and the surrounding towns.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              If your project involves a wall, our{' '}
              <Link to="/retaining-walls" className={linkClass}>
                retaining wall installation page
              </Link>{' '}
              covers how permitting and inspection typically work.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>
              4. What Insurance Do You Carry — and Can I See the Certificate?
            </h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Two coverages matter here: general liability, which protects your property and
              your neighbor&apos;s if something goes wrong, and workers compensation, which
              covers the crew if someone is injured on your property. A contractor without
              workers compensation coverage is a contractor whose injured worker may come looking
              at your homeowners policy.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Good answer: they carry both, and they&apos;ll send a certificate of insurance
              without being asked twice. Vague answer: &quot;we&apos;re insured&quot; with no
              willingness to document it. Don&apos;t take the word — ask for the certificate.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>5. What Does the Written Estimate Itemize?</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              A single number with a scope line is not an estimate — it&apos;s a guess with a
              signature line. Ask what the written estimate breaks down. The details you want to
              see are materials, labor, timeline, and site-prep requirements, because those are
              the four things that actually drive the number.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Site prep is the one to look for specifically. If the estimate doesn&apos;t
              mention excavation, base material, compaction, or drainage, then either the
              contractor hasn&apos;t thought about it or hasn&apos;t priced it — and you&apos;ll
              find out which mid-project.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              RMS delivers free, detailed estimates within 24–48 hours of the on-site visit,
              broken down exactly that way, with no hidden fees and no high-pressure sales
              tactics.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>6. Where Do the Materials Come From?</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Material quality is not only about the paver. Ask where the materials are sourced
              and specifically how the base and joint materials are specified — the aggregate
              and the sand matter as much as the surface. Suppliers who understand New England
              freeze-thaw exposure stock materials that are appropriate for it.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              RMS uses top-grade materials from trusted New England suppliers — Unilock and
              Techo-Bloc pavers, natural stone, and commercial-grade concrete blocks — in
              herringbone, running bond, and custom layouts. You can see finished examples in
              our{' '}
              <Link to="/#gallery" className={linkClass}>
                project gallery
              </Link>
              .
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>7. Who Is Actually On Site, and How Experienced Are They?</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              The person who sold you the job is not always the person who builds it. Ask who
              will be running the crew day to day, and how much hands-on experience the people
              laying the pavers have. Hardscaping is a craft; the difference between a crew that
              sets a base correctly and one that is learning on your driveway is years of
              practice.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Our masons and landscapers average 8+ years of hands-on experience, and we&apos;ve
              completed over 500 projects across the North Shore in more than a decade of work.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>
              8. What Is the Timeline, and How Do You Communicate During the Job?
            </h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Ask for a realistic sequence rather than one date: what happens first, what
              depends on weather, and how long each stage takes. Then ask how you&apos;ll be
              kept informed — daily updates, a call at milestones, or silence until the invoice.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Clean job-site practices belong in this conversation too. Ask where materials get
              staged, where equipment parks, and how debris is handled day to day. A crew that
              keeps a tidy site usually keeps a careful base — the habits come from the same
              place.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>9. What Does the Final Walkthrough Cover?</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              A serious contractor walks the finished project with you before they consider the
              job closed. Ask what that walkthrough includes: checking slope and drainage, joint
              sand, edging, cleanup, and answering your questions while they can still fix
              anything you spot.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Vague answer: &quot;we&apos;ll make sure you&apos;re happy.&quot; Good answer: a
              specific list of what gets checked and confirmed with you on site. Our process is
              free consultation, on-site estimate, installation with daily progress updates, then
              a final walkthrough with you to confirm the work meets standards.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>10. What Happens if the Scope Changes Mid-Project?</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              Scope changes are normal — soft subsoil, an old walkway nobody knew was under the
              lawn, a buried drain. What matters is the policy. Ask directly: if we find
              something unexpected, how do you handle it?
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              The right answer is that the change gets discussed openly and updated pricing is
              provided before the work continues — not a surprise line item at the end. At RMS,
              that&apos;s our stated practice: no hidden fees, and updated pricing agreed before
              proceeding.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>When the Cheapest Bid Is the Risky One</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              A low number isn&apos;t automatically a bad contractor, and a high number
              isn&apos;t automatically a better one. What the cheapest bid usually tells you is
              that something in the build was reduced to get there — most often excavation
              depth, base thickness, compaction, drainage, or edge restraint. All of those are
              invisible on day one and expensive later.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              The trade-off is real, though, and worth stating plainly: a properly built patio
              costs more than a shallow one, and if your budget genuinely can&apos;t cover the
              full build, the better choice is often to build a smaller area correctly than a
              larger area badly. Phasing a project — doing the patio now and the walkway next
              season — is a fair conversation. Cutting the base is not.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              The other honest note: not every project needs a contractor. Small repairs,
              re-sanding joints, or resetting a couple of pavers are reasonable to handle
              yourself. Foundations, drainage corrections, structural walls, and anything
              involving a permit are not.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className={headingClass}>Getting Straight Answers for Your Project</h2>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              RMS Landscaping &amp; Construction is based in Lynn, Massachusetts and works
              across the North Shore — Lynn, Saugus, Revere, Swampscott, Nahant, Lynnfield,
              Peabody, Salem, Marblehead, Danvers, Beverly and Middleton — on residential and
              commercial hardscaping. We&apos;re fully licensed to operate in Massachusetts and
              carry full general liability insurance and workers compensation coverage for every
              crew member on your property.
            </p>
            <p className="text-[#1a1a1a] text-base leading-relaxed mb-5" style={bodyStyle}>
              If you&apos;d rather ask these questions in person, that&apos;s the right way to
              do it. Estimates are free and detailed, delivered within 24–48 hours of the
              on-site visit. Call <strong>(334) 769-6576</strong> or request a free estimate
              through our{' '}
              <Link to="/#contact" className={linkClass}>
                contact form
              </Link>
              , and if you want a sense of how projects are scoped and priced, our{' '}
              <Link to="/faq" className={linkClass}>
                frequently asked questions
              </Link>{' '}
              are a good place to start.
            </p>

            {/* Inline CTA */}
            <div className="mt-14 p-8 text-center" style={{ backgroundColor: '#f5f0e8' }}>
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Talk to a Hardscaping Crew That Answers Straight
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={bodyStyle}
              >
                Free on-site consultation, a detailed written estimate in 24–48 hours, and no
                high-pressure sales.
              </p>
              <Link to="/#contact" className="btn-primary">
                REQUEST A FREE ESTIMATE
              </Link>
            </div>

            <p className="mt-8">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-heading font-bold uppercase tracking-wider text-[#0f1d3a] hover:text-[#e07b1a] transition-colors"
              >
                <i className="ri-arrow-left-line w-4 h-4 flex items-center justify-center" />
                Back to all articles
              </Link>
            </p>
          </div>
        </article>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}