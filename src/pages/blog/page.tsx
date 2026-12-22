import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';
import { blogPosts } from '@/mocks/blog';
import { SITE_NAME, SITE_URL } from '@/seo/routeSeo';

export default function Blog() {
  useEffect(() => {
    document.title = 'Blog | RMS Landscaping & Construction';
  }, []);

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${SITE_URL}/blog#blog`,
    name: 'RMS Landscaping & Construction Blog',
    description:
      'Paver patios, retaining walls, drainage and outdoor living guides for homeowners in Lynn, MA and the North Shore.',
    url: `${SITE_URL}/blog`,
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    blogPost: blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      url: `${SITE_URL}/blog/${post.slug}`,
      author: {
        '@type': 'Organization',
        name: SITE_NAME,
      },
    })),
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <Navbar />
      <main>
        {/* Header */}
        <section className="pt-32 pb-20" style={{ backgroundColor: '#0f1d3a' }}>
          <div className="container">
            <div className="amber-bar" />
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white tracking-wider">
              OUR BLOG
            </h1>
            <p
              className="text-white/70 text-base leading-relaxed max-w-xl mt-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Landscaping tips, project guides, and cost breakdowns for homeowners across
              Lynn, MA and the North Shore.
            </p>
          </div>
        </section>

        {/* Posts grid */}
        <section className="py-16" style={{ backgroundColor: '#f5f0e8' }}>
          <div className="container">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}`}
                  className="group bg-white flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1"
                  style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }}
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={post.thumbnail}
                      alt={post.title}
                      width="800"
                      height="450"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="absolute top-3 left-3 bg-[#e07b1a] text-[#0f1d3a] text-xs font-heading font-bold uppercase tracking-wider px-3 py-1">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div
                      className="flex items-center gap-3 text-xs text-[#6b7280] mb-3"
                      style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                    >
                      <span>{post.dateLabel}</span>
                      <span className="w-1 h-1 rounded-full bg-[#6b7280]" />
                      <span>{post.readTime}</span>
                    </div>
                    <h2 className="text-lg font-heading font-bold text-[#0f1d3a] uppercase tracking-wider leading-snug mb-3">
                      {post.title}
                    </h2>
                    <p
                      className="text-sm text-[#6b7280] leading-relaxed flex-1"
                      style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
                    >
                      {post.excerpt}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[#e07b1a] text-sm font-heading font-bold uppercase tracking-wider whitespace-nowrap">
                      Read Article
                      <i className="ri-arrow-right-line w-4 h-4 flex items-center justify-center" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <p
              className="text-center text-[#6b7280] text-sm mt-12"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              More helpful landscaping guides are on the way.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}