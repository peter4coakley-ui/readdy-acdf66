import { useState, useEffect, useRef, FormEvent } from 'react';

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const els = entry.target.querySelectorAll('.contact-animate');
            els.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).style.opacity = '1';
                (el as HTMLElement).style.transform = 'translateY(0)';
              }, i * 120);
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

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    setFormError('');

    const form = e.currentTarget;
    const formData = new FormData(form);

    const honeypot = (formData.get('phone_alt') as string || '').trim();
    if (honeypot) {
      setFormStatus('success');
      form.reset();
      return;
    }

    formData.delete('phone_alt');

    try {
      const response = await fetch('https://readdy.ai/api/form/d939nodmi650so75dpcg', {
        method: 'POST',
        body: formData,
      });

      const responseText = await response.text();
      let parsed;
      try {
        parsed = JSON.parse(responseText);
      } catch {
        parsed = null;
      }

      const serverMsg =
        parsed?.meta?.message ||
        parsed?.message ||
        parsed?.meta?.detail ||
        responseText;

      if (response.ok && parsed && parsed.code === 'OK') {
        setFormStatus('success');
        form.reset();
      } else if (
        serverMsg.toLowerCase().includes('spam') ||
        serverMsg.toLowerCase().includes('form data is spam')
      ) {
        setFormError('Submission failed. Please try again.');
        setFormStatus('error');
      } else {
        setFormError(serverMsg || 'Something went wrong. Please try again.');
        setFormStatus('error');
      }
    } catch (err) {
      setFormError('Network error. Please check your connection and try again.');
      setFormStatus('error');
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="relative overflow-hidden">
      <div className="container py-24">
        <div className="grid lg:grid-cols-5 overflow-hidden" style={{ borderRadius: '0' }}>

          {/* LEFT COLUMN — Navy background */}
          <div className="lg:col-span-2 p-10 lg:p-12 flex flex-col justify-between" style={{ backgroundColor: '#0f1d3a' }}>
            <div>
              <div className="contact-animate" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.5s ease' }}>
                <div className="amber-bar" />
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-wider mb-1">
                  LET&apos;S BUILD
                </h2>
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-wider mb-3">
                  SOMETHING GREAT
                </h2>
                <p
                  className="text-white/60 text-sm mb-8 leading-relaxed"
                  style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
                >
                  Ready to transform your outdoor space? Contact us today for a free,
                  no-obligation estimate. We respond within 24 hours.
                </p>
              </div>

              <div className="space-y-5">
                <ContactItem icon="ri-phone-line" label="Phone" value="(334) 769-6576" href="tel:3347696576" />
                <ContactItem icon="ri-mail-line" label="Email" value="Rmslconstruction@gmail.com" href="mailto:Rmslconstruction@gmail.com" />
                <ContactItem icon="ri-map-pin-line" label="Location" value="Lynn, MA & North Shore" />
                <ContactItem icon="ri-time-line" label="Hours" value="Mon–Fri: 7am – 7pm" />
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10">
              <img
                src="https://storage.readdy-site.link/project_files/9c0e7ba3-fbc3-4d2a-a826-3d1303d6cc80/497915c9-6dc0-4339-9fb3-9a37ede46872_compressed_ChatGPT-Image-Jul-2-2026-08_47_39-PM.webp"
                alt="RMS Landscaping"
                className="h-16 w-auto object-contain opacity-80"
              />
            </div>
          </div>

          {/* RIGHT COLUMN — White background with form */}
          <div className="lg:col-span-3 p-10 lg:p-12 bg-white">
            <div className="contact-animate mb-8" style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.5s ease' }}>
              <h3 className="text-xl font-heading font-bold text-[#0f1d3a] uppercase tracking-wider">
                REQUEST A FREE ESTIMATE
              </h3>
              <p
                className="text-[#6b7280] text-sm mt-1"
                style={{ fontFamily: "'Source Sans 3', sans-serif" }}
              >
                Fill out the form below and we&apos;ll be in touch shortly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5" data-readdy-form="true" id="estimate-form">
              {/* Honeypot */}
              <input
                type="text"
                name="phone_alt"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                readOnly
                className="hp-field"
              />

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-[#1a1a1a] mb-1.5" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                    Full Name *
                  </label>
                  <input
                    required
                    placeholder="John Smith"
                    name="name"
                    className="w-full px-4 py-3 border border-gray-300 text-sm text-[#1a1a1a] placeholder:text-gray-400 focus:outline-none focus:border-[#e07b1a] focus:ring-1 focus:ring-[#e07b1a] transition-colors"
                    style={{ fontFamily: "'Source Sans 3', sans-serif", borderRadius: '0' }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1a1a1a] mb-1.5" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                    Phone Number *
                  </label>
                  <input
                    required
                    placeholder="(617) 555-0100"
                    type="tel"
                    name="phone"
                    className="w-full px-4 py-3 border border-gray-300 text-sm text-[#1a1a1a] placeholder:text-gray-400 focus:outline-none focus:border-[#e07b1a] focus:ring-1 focus:ring-[#e07b1a] transition-colors"
                    style={{ fontFamily: "'Source Sans 3', sans-serif", borderRadius: '0' }}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a1a1a] mb-1.5" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  Email Address *
                </label>
                <input
                  required
                  placeholder="john@example.com"
                  type="email"
                  name="email"
                  className="w-full px-4 py-3 border border-gray-300 text-sm text-[#1a1a1a] placeholder:text-gray-400 focus:outline-none focus:border-[#e07b1a] focus:ring-1 focus:ring-[#e07b1a] transition-colors"
                  style={{ fontFamily: "'Source Sans 3', sans-serif", borderRadius: '0' }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a1a1a] mb-1.5" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  Service Needed *
                </label>
                <select
                  name="service"
                  required
                  className="w-full px-4 py-3 border border-gray-300 text-sm text-[#1a1a1a] focus:outline-none focus:border-[#e07b1a] focus:ring-1 focus:ring-[#e07b1a] transition-colors bg-white"
                  style={{ fontFamily: "'Source Sans 3', sans-serif", borderRadius: '0' }}
                >
                  <option value="">Select a service...</option>
                  <option value="paver-installation">Paver Installation</option>
                  <option value="retaining-wall">Retaining Wall</option>
                  <option value="landscape-design">Landscape Design</option>
                  <option value="grading-excavation">Grading &amp; Excavation</option>
                  <option value="garden-beds">Garden Beds &amp; Mulching</option>
                  <option value="outdoor-construction">Outdoor Construction</option>
                  <option value="other">Other / Not Sure</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#1a1a1a] mb-1.5" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  Project Details
                </label>
                <textarea
                  name="message"
                  rows={4}
                  maxLength={500}
                  placeholder="Tell us about your project, property address, timeline, or any questions..."
                  className="w-full px-4 py-3 border border-gray-300 text-sm text-[#1a1a1a] placeholder:text-gray-400 focus:outline-none focus:border-[#e07b1a] focus:ring-1 focus:ring-[#e07b1a] transition-colors resize-none"
                  style={{ fontFamily: "'Source Sans 3', sans-serif", borderRadius: '0' }}
                />
                <p
                  className="text-xs text-gray-400 mt-1"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  Maximum 500 characters
                </p>
              </div>

              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="btn-primary w-full justify-center text-base py-4 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {formStatus === 'submitting' ? (
                  <>
                    <i className="ri-loader-4-line animate-spin w-4 h-4 flex items-center justify-center" />
                    SENDING...
                  </>
                ) : (
                  <>
                    <i className="ri-send-plane-line w-4 h-4 flex items-center justify-center" />
                    SEND MY REQUEST
                  </>
                )}
              </button>

              {formStatus === 'success' && (
                <div className="p-4 bg-green-50 border border-green-200 text-green-700 text-sm text-center" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  <i className="ri-checkbox-circle-line mr-1" />
                  Thank you! We&apos;ll be in touch within 24 hours.
                </div>
              )}

              {formStatus === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm text-center" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                  <i className="ri-error-warning-line mr-1" />
                  {formError || 'Something went wrong. Please try again.'}
                </div>
              )}

              <p
                className="text-center text-xs text-gray-400"
                style={{ fontFamily: "'Source Sans 3', sans-serif" }}
              >
                No spam. No obligation. We&apos;ll respond within 24 hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon,
  label,
  value,
  href,
}: {
  icon: string;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div
      className="contact-animate flex items-start gap-4"
      style={{ opacity: 0, transform: 'translateY(20px)', transition: 'all 0.5s ease' }}
    >
      <div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
        <i className={`${icon} text-[#e07b1a] text-lg w-6 h-6 flex items-center justify-center`} />
      </div>
      <div>
        <div className="text-white/50 text-xs uppercase tracking-[0.1em] mb-0.5" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
          {label}
        </div>
        {href ? (
          <a
            href={href}
            className="text-white hover:text-[#e07b1a] transition-colors duration-150 text-sm font-medium"
          >
            {value}
          </a>
        ) : (
          <span className="text-white text-sm font-medium">{value}</span>
        )}
      </div>
    </div>
  );
}