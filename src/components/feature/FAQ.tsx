import { useEffect, useRef, useState } from 'react';

const faqs = [
  {
    question: 'What landscaping and hardscaping services does RMS offer?',
    answer:
      'RMS Landscaping & Construction provides a comprehensive range of outdoor services including paver installation for patios, walkways, and driveways; engineered retaining walls using natural stone and concrete block systems; complete landscape design and installation; professional grading and excavation; garden bed creation and mulching; and outdoor construction including steps, fire pit areas, and outdoor kitchens. We serve residential and commercial clients throughout Lynn, MA and the entire North Shore region.',
  },
  {
    question: 'How much does a paver patio or retaining wall cost?',
    answer:
      'Every project is unique, so we provide free, detailed written estimates after an on-site assessment. Paver patio costs depend on square footage, paver material selection, site accessibility, and required base preparation. Retaining wall costs vary based on wall height, length, material choice, and whether engineering or permits are required. Our estimates break down all costs transparently — materials, labor, and any site-prep — and we deliver them within 48 hours of our visit. There is no obligation and no pressure.',
  },
  {
    question: 'Are you licensed and insured for landscaping work in Massachusetts?',
    answer:
      'Yes, absolutely. RMS Landscaping & Construction is fully licensed to operate in Massachusetts and carries comprehensive general liability insurance plus workers compensation coverage for every member of our crew. We also pull all necessary local permits for structural work, including retaining walls over four feet, significant grade changes, and any project requiring town or city approval. Your property and peace of mind are protected from start to finish.',
  },
  {
    question: 'What areas do you serve on the North Shore?',
    answer:
      'We are based in Lynn, MA and proudly serve the entire North Shore and surrounding Essex County communities. Our primary service areas include Lynn, Saugus, Revere, Swampscott, Nahant, Lynnfield, Peabody, and Salem. We also serve Marblehead, Danvers, Beverly, Middleton, and other nearby towns. If you are unsure whether we cover your location, please contact us and we will confirm service availability right away.',
  },
  {
    question: 'How long does a typical landscaping or hardscaping project take?',
    answer:
      'Project timelines vary depending on scope, size, weather conditions, and material availability. A standard paver patio installation typically takes 3 to 7 days from excavation through final compaction and polymeric sand application. Retaining walls may take 5 to 14 days depending on height, length, and whether drainage systems are needed. Full landscape design and installation projects can range from 1 to 4 weeks. During your free on-site estimate, we provide a detailed timeline so you know exactly what to expect before work begins.',
  },
  {
    question: 'Do you offer free estimates for landscaping projects?',
    answer:
      'Yes, every estimate from RMS Landscaping & Construction is completely free with no obligation whatsoever. Simply call us at (334) 769-6576 or fill out the contact form on this page, and we will schedule a convenient time to visit your property. During the on-site assessment, we discuss your goals, take measurements, evaluate site conditions, and answer any questions you have. You will receive a comprehensive written estimate within 24 to 48 hours detailing all costs, materials, and the project timeline.',
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll('.faq-animate');
            items.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 100);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // FAQ Schema.org structured data
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <section
        ref={sectionRef}
        id="faq"
        className="py-24 bg-white"
      >
        <div className="container">
          <div className="text-center mb-16">
            <div className="amber-bar centered" />
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-[#0f1d3a] mb-4 tracking-wider">
              FREQUENTLY ASKED QUESTIONS
            </h2>
            <p
              className="text-[#6b7280] text-base leading-relaxed max-w-[600px] mx-auto"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Get answers to the most common questions about our landscaping, hardscaping,
              and outdoor construction services in Lynn, MA and across the North Shore.
            </p>
          </div>

          <div className="max-w-[800px] mx-auto space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="faq-animate border border-gray-200 overflow-hidden"
                style={{
                  opacity: 0,
                  transform: 'translateY(20px)',
                  transition: 'all 0.5s ease',
                }}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left transition-colors duration-150 hover:bg-gray-50"
                >
                  <h3 className="text-[#0f1d3a] text-sm md:text-base font-heading font-bold uppercase tracking-wider pr-4">
                    {faq.question}
                  </h3>
                  <div className="w-6 h-6 flex items-center justify-center flex-shrink-0">
                    <i
                      className={`${
                        openIndex === index ? 'ri-subtract-line' : 'ri-add-line'
                      } text-[#e07b1a] text-lg w-5 h-5 flex items-center justify-center transition-transform duration-200`}
                    />
                  </div>
                </button>
                <div
                  className="transition-all duration-300 overflow-hidden"
                  style={{
                    maxHeight: openIndex === index ? '500px' : '0px',
                    opacity: openIndex === index ? 1 : 0,
                  }}
                >
                  <div className="px-5 pb-5">
                    <p
                      className="text-[#6b7280] text-sm leading-relaxed"
                      style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.75' }}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}