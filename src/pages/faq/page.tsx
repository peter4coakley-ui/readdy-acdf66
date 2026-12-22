import { useEffect, useRef, useState } from 'react';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import FloatingCTA from '@/components/feature/FloatingCTA';

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSection {
  title: string;
  items: FaqItem[];
}

const sections: FaqSection[] = [
  {
    title: 'Services',
    items: [
      {
        question: 'What landscaping and hardscaping services does RMS offer?',
        answer:
          'RMS Landscaping & Construction offers a full range of outdoor services including paver installation for patios, walkways, and driveways; engineered retaining walls; complete landscape design and installation; grading and excavation; garden beds and mulching; and outdoor construction like steps, fire pits, and outdoor kitchens. We serve both residential and commercial clients across Lynn, MA and the entire North Shore. Ready to get started? Call (334) 769-6576 for a free estimate.',
      },
      {
        question: 'Do you handle both residential and commercial projects?',
        answer:
          'Absolutely. RMS handles both residential and commercial projects across Lynn, MA and the North Shore. Whether it is a backyard paver patio or a larger commercial hardscaping and site-prep job, our crew brings the same craftsmanship and attention to detail to every project. Contact us at Rmslconstruction@gmail.com to discuss your property.',
      },
      {
        question: 'Are you licensed and insured for work in Massachusetts?',
        answer:
          'Yes, we are fully licensed to operate in Massachusetts and carry comprehensive general liability insurance plus workers\u2019 compensation for our entire crew. We also pull all required local permits for structural work, including taller retaining walls and significant grade changes. That means your property is protected from start to finish \u2014 call (334) 769-6576 to learn more.',
      },
    ],
  },
  {
    title: 'Pricing and Estimates',
    items: [
      {
        question: 'How much does a paver patio cost in Lynn, MA?',
        answer:
          'Paver patio costs in Lynn, MA vary based on square footage, paver material, site access, and base preparation, but most projects fall within a predictable range we can estimate accurately. The best way to get a precise number is a free on-site assessment, where we measure your space and walk you through material options. Call (334) 769-6576 to schedule yours today.',
      },
      {
        question: 'How much does a retaining wall cost?',
        answer:
          'Retaining wall pricing depends on height, length, material (concrete block, natural stone, or timber), and whether engineering or permits are required. Shorter walls are more affordable, while taller walls over four feet often need reinforcement and sometimes permits. We provide detailed, transparent written estimates \u2014 reach out at Rmslconstruction@gmail.com for a free quote.',
      },
      {
        question: 'Do you offer free estimates?',
        answer:
          'Yes \u2014 every estimate is completely free with no obligation. Call (334) 769-6576 or email Rmslconstruction@gmail.com, and we will visit your property to assess the scope, take measurements, and answer your questions. You will receive a written estimate within 24\u201348 hours with full cost and timeline details.',
      },
    ],
  },
  {
    title: 'Process and Timeline',
    items: [
      {
        question: 'How does your process work from consultation to completion?',
        answer:
          'Our process is simple and transparent: a free consultation to discuss your goals, followed by an on-site assessment and a detailed written estimate. Once you approve, our experienced crew handles installation with premium materials and clean job-site practices, finishing with a final walkthrough to ensure everything meets our standards \u2014 and yours. Start with a call to (334) 769-6576.',
      },
      {
        question: 'How long does a paver patio or retaining wall take to build?',
        answer:
          'Most paver patios take roughly 3\u20137 days from excavation to final compaction, while retaining walls typically run 5\u201314 days depending on height, length, and drainage needs. Weather and material availability can shift schedules, but we give you a clear timeline during your estimate. Call (334) 769-6576 to get yours.',
      },
    ],
  },
  {
    title: 'Materials and Design',
    items: [
      {
        question: 'What hardscaping materials do you use?',
        answer:
          'We use premium, weather-rated materials built for New England\u2019s freeze-thaw cycles, including concrete pavers, natural stone, and concrete block systems, all paired with proper base and drainage. Our team will recommend the right material for your style, budget, and site conditions. Call (334) 769-6576 to explore your options.',
      },
      {
        question: 'Can you help with the design, or do I need a separate designer?',
        answer:
          'You do not need a separate designer \u2014 our team handles everything from concept to completion. We will help with layout, material selection, plant choices, and features like fire pits, steps, and lighting to bring your vision to life. Email Rmslconstruction@gmail.com to schedule a design consultation.',
      },
    ],
  },
  {
    title: 'Service Area and Seasons',
    items: [
      {
        question: 'Do you serve the North Shore? What areas do you cover?',
        answer:
          'We are based in Lynn, MA and proudly serve the entire North Shore, including Saugus, Revere, Swampscott, Nahant, Lynnfield, Peabody, and Salem, plus nearby communities. If you are unsure whether we cover your town, just ask. Call (334) 769-6576 to confirm service in your area.',
      },
      {
        question: 'What is the best time of year to start a project in Massachusetts?',
        answer:
          'In Massachusetts, spring through fall is ideal for most landscaping and hardscaping work, when the ground is clear of frost and stable enough for proper base installation. Planning ahead is smart since spring fills up fast. We would love to schedule your project \u2014 call (334) 769-6576 to reserve your spot on the calendar.',
      },
    ],
  },
];

const allFaqs: FaqItem[] = sections.flatMap((section) => section.items);

export default function FAQ() {
  const contentRef = useRef<HTMLDivElement>(null);
  const [openKey, setOpenKey] = useState<string | null>(null);

  useEffect(() => {
    document.title = 'FAQ | RMS Landscaping & Construction';

    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Answers to common questions about RMS Landscaping & Construction services, pricing, timelines, materials, and service areas across Lynn, MA and the North Shore.'
      );
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.faq-page-animate');
            items.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 80);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (contentRef.current) observer.observe(contentRef.current);
    return () => observer.disconnect();
  }, []);

  const toggleFaq = (key: string) => {
    setOpenKey(openKey === key ? null : key);
  };

  // FAQPage Schema.org structured data
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main>
        {/* Header */}
        <section className="pt-32 pb-20" style={{ backgroundColor: '#0f1d3a' }}>
          <div className="container">
            <div className="amber-bar" />
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white tracking-wider">
              FREQUENTLY ASKED QUESTIONS
            </h1>
            <p
              className="text-white/70 text-base leading-relaxed max-w-xl mt-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Answers to the questions homeowners ask most before hiring a landscaping and
              hardscaping company across Lynn, MA and the North Shore.
            </p>
          </div>
        </section>

        {/* FAQ content */}
        <section ref={contentRef} className="py-16 md:py-20" style={{ backgroundColor: '#f5f0e8' }}>
          <div className="container">
            <div className="max-w-[800px] mx-auto">
              {sections.map((section, sectionIndex) => (
                <div
                  key={section.title}
                  className="faq-page-animate mb-12 last:mb-0"
                  style={{
                    opacity: 0,
                    transform: 'translateY(20px)',
                    transition: 'all 0.5s ease',
                  }}
                >
                  <div className="flex items-center gap-3 mb-6">
                    <span
                      className="block"
                      style={{ width: '40px', height: '3px', backgroundColor: '#e07b1a' }}
                    />
                    <h2 className="text-xl md:text-2xl font-heading font-bold text-[#0f1d3a] uppercase tracking-wider">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {section.items.map((faq) => {
                      const key = `${sectionIndex}-${faq.question}`;
                      const isOpen = openKey === key;
                      return (
                        <div
                          key={key}
                          className="border border-gray-200 bg-white overflow-hidden"
                        >
                          <button
                            onClick={() => toggleFaq(key)}
                            className="w-full flex items-center justify-between gap-4 p-5 text-left transition-colors duration-150 hover:bg-gray-50"
                          >
                            <h3 className="text-[#0f1d3a] text-sm md:text-base font-heading font-bold uppercase tracking-wider pr-4">
                              {faq.question}
                            </h3>
                            <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                              <i
                                className={`${
                                  isOpen ? 'ri-subtract-line' : 'ri-add-line'
                                } text-[#e07b1a] text-lg w-5 h-5 flex items-center justify-center transition-transform duration-200`}
                              />
                            </div>
                          </button>
                          <div
                            className="transition-all duration-300 overflow-hidden"
                            style={{
                              maxHeight: isOpen ? '500px' : '0px',
                              opacity: isOpen ? 1 : 0,
                            }}
                          >
                            <div className="px-5 pb-5">
                              <p
                                className="text-[#6b7280] text-sm leading-relaxed"
                                style={{
                                  fontFamily: "'Source Sans 3', sans-serif",
                                  lineHeight: '1.75',
                                }}
                              >
                                {faq.answer}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}

              {/* Bottom CTA */}
              <div className="faq-page-animate text-center mt-14" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.5s ease' }}>
                <p
                  className="text-[#6b7280] text-base mb-5"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  Still have questions? We are happy to help.
                </p>
                <a href="tel:3347696576" className="btn-primary inline-flex text-xs py-3 px-6">
                  CALL (334) 769-6576
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}