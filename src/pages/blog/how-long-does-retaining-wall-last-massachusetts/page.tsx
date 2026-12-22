import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { howLongRetainingWallLastPost as post } from '@/mocks/blog';
import { SITE_URL } from '@/seo/routeSeo';

const articleBody = `There is no single number for how long a retaining wall lasts in Massachusetts. A wall built on a properly excavated and compacted base, with drainage designed to move water away from the structure, can last for decades. A wall that was stacked on soil without backfill drainage can start bulging or leaning within a few seasons. The factors that decide which one you get are the same every time: base preparation, water management, materials and design, and the quality of the installation.

Massachusetts is a hard place for a retaining wall to live. Freeze-thaw cycles push and pull at the soil behind a wall all winter, spring rain saturates it, and frost heave can lift a footing that was not dug deep enough. A wall that would survive for years in a mild climate can fail here quickly if the hidden work was skipped. The good news is that the parts that matter are known, and they are all decided before the first block is set.

Base Preparation and Compaction
The base is where a wall's life is decided. A retaining wall carries soil, water, and sometimes a driveway or structure above it, and every bit of that load travels down through the wall into the footing and the compacted material beneath it. If the excavation stops short, if the base material is not compacted in lifts, or if the footing sits on disturbed soil, the wall is settling from day one. You may not see it for a year or two, but you will see it eventually as a wall that dips, gaps at the joints, or leans away from the load.

Drainage and Water Management
If there is one single cause behind most failing walls, it is water. Soil behind a wall is not dry — it holds groundwater, rain, and snowmelt, and when that water cannot escape it builds hydrostatic pressure against the back of the wall. Gravel backfill, a perforated drainage pipe at the base, filter fabric, and weep points through the face give that water somewhere to go. Blocking those points — or burying them behind a patio or a pile of mulch — traps the water and turns a sound wall into a wall that pushes outward.

Materials and Wall Design
Natural stone and concrete block segmental systems are both proven materials in New England, and both can last decades when they are used correctly. Natural stone gives a wall its own weight and a look that fits the region; concrete block systems are engineered to interlock and are typically specified with geogrid reinforcement as height increases. What matters more than the material choice is whether the wall was designed for its height and load. A tall wall holding a slope is a structural element, not a decorative border, and it needs a design that accounts for the soil and water pressing on it.

Build Quality and Installation
Two walls of the same stone, on similar lots, can age very differently. The difference is in the details: whether the base was dug to the right depth, whether each lift was compacted before the next went in, whether the drainage stone was the right size and properly wrapped, whether the wall was battered back slightly, and whether the cap and joints were finished to shed water. These are all invisible once the wall is done, which is exactly why they are the first things a rushed crew skips.

Height and Permitting
In Massachusetts, walls over four feet and projects that involve significant grade changes generally require permitting, and taller or load-bearing walls often need an engineered design. That threshold is not there to create paperwork — it exists because a tall wall that fails can injure someone or damage a structure below it. A permitted, engineered wall is inspected and reviewed against a design, which is one of the strongest protections a homeowner has for long-term performance. If a contractor tells you a six-foot wall holding a driveway needs no permit, that is a warning sign about the rest of the job.

Signs a Wall Is Failing
Walls give warning before they give way. A wall that is bulging outward in the middle is under pressure it was not built to resist. A wall that leans away from the slope, or has blocks stepping out of line, has usually lost its base or its drainage. Look for cracks that are widening rather than stable, joints opening up, stones or blocks that have dropped, soil or mulch washing out from behind the wall, and water pooling at the base long after a storm. Any of those means the wall should be looked at by a professional, not patched with a bag of mortar.

Repair or Rebuild
Small walls under about three feet, still structurally sound, can often be repaired — re-set the affected section and fix the drainage that caused the problem. Taller walls that have already moved are a different story. A structural wall that is bulging has usually lost its base or its reinforcement, and re-setting the face without correcting what is behind it just resets the clock. In most of those cases a rebuild is the more economical choice over time, because repeated partial repairs add up to more than one correct installation.

How to Make a Wall Last Longer
Keep the drainage working. Do not pile soil, mulch, or firewood against the wall face, and never bury the weep points. Watch where roof downspouts discharge and where lawn grades send water — a wall that suddenly starts weeping after a gutter change is telling you something. Clear debris from the base, keep plantings from rooting heavily into the wall, and look over the wall once a year, ideally in spring when winter damage is visible. If you see movement, have it assessed early; small corrections are far cheaper than a collapse.

What to Ask a Contractor
Ask how deep the base will be dug and how it will be compacted. Ask what the drainage design is and where the water will go. Ask whether the wall needs a permit or an engineer for its height, and who is responsible for pulling it. Ask for proof of Massachusetts licensing and insurance, and ask what happens if the scope changes mid-project. A contractor who answers those specifically is building a wall that is meant to last.

For a specific wall, the only reliable answer comes from someone looking at the actual site, soil, and grade. RMS Landscaping & Construction builds engineered retaining walls in natural stone and concrete block across Lynn, MA and the North Shore, and provides free, detailed estimates within 24 to 48 hours of an on-site visit. Call (334) 769-6576 to schedule one.`;

export default function HowLongDoesRetainingWallLastPost() {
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
      datePublished: '2026-12-03',
      dateModified: '2026-12-03',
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
      mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
      articleBody,
      keywords:
        'how long does a retaining wall last, retaining wall lifespan Massachusetts, retaining wall drainage, retaining wall Lynn MA, retaining wall repair North Shore',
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
            alt={post.thumbnailAlt}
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
              There is no single number for how long a retaining wall lasts in Massachusetts. A
              wall built on a properly excavated and compacted base, with drainage designed to
              move water away from the structure, can last for decades. A wall that was stacked
              on soil without backfill drainage can start bulging or leaning within a few
              seasons. The factors that decide which one you get are the same every time: base
              preparation, water management, materials and design, and the quality of the
              installation.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Massachusetts is a hard place for a retaining wall to live. Freeze-thaw cycles push
              and pull at the soil behind a wall all winter, spring rain saturates it, and frost
              heave can lift a footing that was not dug deep enough. A wall that would survive
              for years in a mild climate can fail here quickly if the hidden work was skipped.
              The good news is that the parts that matter are known — and they are all decided
              before the first block is set. If you are starting from scratch, our{' '}
              <Link to="/retaining-walls" className="text-[#e07b1a] font-semibold hover:underline">
                retaining wall installation service
              </Link>{' '}
              covers how RMS builds them.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Why Massachusetts Walls Face a Harder Test
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A retaining wall has one job: hold back soil and water. In New England, that water
              arrives in cycles. Ground freezes, thaws, freezes again, and each cycle expands and
              contracts the soil behind the wall. Spring rain then saturates that soil, and any
              water with nowhere to go becomes pressure against the back of the wall. Frost heave
              works the same way on the base, lifting anything that was not set deep enough.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              This is why a wall that looks fine in July can look different after a hard winter.
              The wall itself rarely wears out. What fails is the support underneath it and the
              drainage behind it.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              The Four Things That Decide a Wall&apos;s Lifespan
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Base Preparation and Compaction
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              The base is where a wall&apos;s life is decided. A retaining wall carries soil,
              water, and sometimes a driveway or structure above it, and all of that load travels
              down through the wall into the footing and the compacted material beneath it. If
              the excavation stops short, if the base material is not compacted in lifts, or if
              the footing sits on disturbed soil, the wall is settling from day one. You may not
              see it for a year or two, but you will see it eventually — as a wall that dips,
              gaps at the joints, or leans away from the load.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Drainage and Water Management
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              If there is one single cause behind most failing walls, it is water. Soil behind a
              wall is not dry — it holds groundwater, rain, and snowmelt, and when that water
              cannot escape it builds pressure against the back of the wall. Gravel backfill, a
              perforated drainage pipe at the base, filter fabric, and weep points through the
              face give that water somewhere to go. Blocking those points — or burying them
              behind a patio or a pile of mulch — traps the water and turns a sound wall into a
              wall that pushes outward. Our guide to{' '}
              <Link
                to="/blog/yard-drainage-solutions-massachusetts"
                className="text-[#e07b1a] font-semibold hover:underline"
              >
                yard drainage problems in Massachusetts
              </Link>{' '}
              explains where that water usually comes from.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Materials and Wall Design
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Natural stone and concrete block segmental systems are both proven materials in New
              England, and both can last for decades when they are used correctly. Natural stone
              brings its own weight and a look that fits the region. Concrete block systems are
              engineered to interlock and are typically specified with geogrid reinforcement as
              height increases. What matters more than the material choice is whether the wall
              was designed for its height and load — a tall wall holding a slope is a structural
              element, not a decorative border.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-8 mb-3">
              Build Quality and Installation
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Two walls of the same stone, on similar lots, can age very differently. The
              difference is in the details: whether the base was dug to the right depth, whether
              each lift was compacted before the next went in, whether the drainage stone was the
              right size and properly wrapped, whether the wall was battered back slightly, and
              whether the cap and joints were finished to shed water. These are all invisible
              once the wall is done, which is exactly why they are the first things a rushed crew
              skips.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Does Height or Permitting Affect Longevity?
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              In Massachusetts, walls over four feet and projects that involve significant grade
              changes generally require permitting, and taller or load-bearing walls often need
              an engineered design. That threshold exists for a reason: a tall wall that fails can
              injure someone or damage a structure below it. A permitted, engineered wall is
              reviewed and inspected against a design, which is one of the strongest protections a
              homeowner has for long-term performance.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              So yes — permitting is indirectly a longevity factor. A wall that went through a
              review process is far less likely to have been built on a guess. If a contractor
              tells you a six-foot wall holding a driveway needs no permit, that is a warning
              sign about the rest of the job. We cover the details in our post on{' '}
              <Link
                to="/blog/retaining-wall-permit-massachusetts"
                className="text-[#e07b1a] font-semibold hover:underline"
              >
                whether you need a permit for a retaining wall in Massachusetts
              </Link>
              .
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Signs a Retaining Wall Is Failing
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Walls give warning before they give way. A wall that is bulging outward in the
              middle is under pressure it was not built to resist. A wall that leans away from
              the slope, or has blocks stepping out of line, has usually lost its base or its
              drainage. Look for cracks that are widening rather than stable, joints opening up,
              stones or blocks that have dropped, soil or mulch washing out from behind the wall,
              and water pooling at the base long after a storm.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Any of those means the wall should be looked at by a professional rather than
              patched with a bag of mortar. Movement is the key signal — a hairline crack that
              has not changed in years is very different from a joint that opened this spring.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              Can a Failing Wall Be Repaired, or Does It Need a Rebuild?
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Short walls under about three feet that are still structurally sound can often be
              repaired — re-set the affected section and correct the drainage that caused the
              problem in the first place. Taller walls that have already moved are a different
              story. A structural wall that is bulging has usually lost its base or its
              reinforcement, and re-setting the face without fixing what is behind it just resets
              the clock.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              In most of those cases a rebuild is the more economical choice over time, because
              repeated partial repairs add up to more than one correct installation. The useful
              question is not &quot;how much does the repair cost&quot; but &quot;what caused
              this, and will the repair address it.&quot; Our{' '}
              <Link
                to="/blog/retaining-wall-cost-massachusetts"
                className="text-[#e07b1a] font-semibold hover:underline"
              >
                retaining wall cost guide for Massachusetts
              </Link>{' '}
              breaks down what drives the numbers.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              How to Make an Existing Wall Last Longer
            </h2>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Keep the drainage working. Do not pile soil, mulch, or firewood against the wall
              face, and never bury the weep points. Watch where roof downspouts discharge and
              where lawn grades send water — a wall that suddenly starts weeping after a gutter
              change is telling you something. Clear debris from the base, keep heavy plantings
              from rooting into the wall, and look the wall over once a year, ideally in spring
              when winter damage is easiest to see.
            </p>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              If you do see movement, have it assessed early. Small corrections are far cheaper
              than a collapse, and a contractor can usually tell from the pattern of movement
              whether it is a drainage problem, a base problem, or both.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              What to Ask a Contractor Before They Build a Wall
            </h2>
            <ul
              className="list-disc pl-6 mb-5 text-[#1a1a1a] text-base leading-relaxed space-y-2"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              <li>How deep will the base be dug, and how will it be compacted?</li>
              <li>What is the drainage design, and where will the water go?</li>
              <li>Does this wall need a permit or an engineer for its height, and who pulls it?</li>
              <li>Are you licensed and insured in Massachusetts, and can you show proof?</li>
              <li>What happens if the scope changes mid-project?</li>
            </ul>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              A contractor who answers those specifically is building a wall that is meant to
              last. Vague answers about base and drainage are the clearest sign that the
              invisible half of the job is where the corners will be cut.
            </p>

            <div className="amber-bar mt-8" />
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-4">
              FAQ
            </h2>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Do retaining walls need maintenance?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Not much, but not none. Keep weep points and drainage clear, keep soil and mulch
              from piling against the face, and check the wall once a year for movement or new
              cracks. That annual look is what catches a small drainage issue before it becomes a
              structural one.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Why did my retaining wall lean?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Leaning is almost always pressure from behind the wall — water that could not
              drain, soil that was not properly compacted, or a base that settled. Freeze-thaw
              cycles make it worse each winter. A wall that leans is not going to straighten
              itself out, so it is worth having assessed.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              How do I know if my wall was built right?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Look for straight lines, tight joints, a slight backward batter, a finished cap,
              visible drainage at the base, and no water pooling behind it after rain. Those are
              the surface signals. The base depth and compaction underneath can only be confirmed
              from records or by opening up a section, which is why the paperwork and the
              contractor&apos;s process matter as much as the finished look.
            </p>

            <h3 className="text-xl font-heading font-bold text-[#0f1d3a] tracking-wider mt-6 mb-3">
              Does having a permit mean the wall is engineered?
            </h3>
            <p
              className="text-[#1a1a1a] text-base leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Not automatically. A permit confirms the town reviewed and inspected the work
              against the requirements that apply, and taller or load-bearing walls typically
              require an engineered design as part of that. For a specific wall, ask directly
              whether the design was stamped by an engineer and get the answer in writing.
            </p>

            {/* Inline CTA */}
            <div className="mt-14 p-8 text-center" style={{ backgroundColor: '#f5f0e8' }}>
              <h2 className="text-2xl font-heading font-bold text-[#0f1d3a] tracking-wider mb-3">
                Have a Wall Assessed or Rebuilt
              </h2>
              <p
                className="text-[#6b7280] text-base leading-relaxed mb-6 max-w-md mx-auto"
                style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
              >
                RMS Landscaping &amp; Construction builds engineered retaining walls across
                Lynn, MA and the North Shore. Free, detailed estimates within 24–48 hours of an
                on-site visit — call (334) 769-6576.
              </p>
              <Link to="/#contact" className="btn-primary">
                REQUEST A FREE ESTIMATE
              </Link>
            </div>

            <p
              className="text-[#1a1a1a] text-base leading-relaxed mt-10"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Still deciding what to do with a wall that is showing its age? Start with our{' '}
              <Link to="/faq" className="text-[#e07b1a] font-semibold hover:underline">
                frequently asked questions
              </Link>{' '}
              or browse more guides on the{' '}
              <Link to="/blog" className="text-[#e07b1a] font-semibold hover:underline">
                RMS blog
              </Link>
              .
            </p>
          </div>
        </article>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}