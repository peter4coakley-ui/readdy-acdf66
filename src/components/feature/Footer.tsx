const services = [
  'Paver Installation',
  'Retaining Walls',
  'Landscape Design',
  'Grading & Excavation',
  'Garden Beds & Mulching',
  'Outdoor Construction',
];

const areas = [
  'Lynn, MA (Primary)',
  'Saugus',
  'Revere',
  'Swampscott',
  'Nahant',
  'Lynnfield',
  'Peabody',
  'Salem',
];

export default function Footer() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ backgroundColor: '#0a1628' }}>
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Column 1 — Brand */}
          <div>
            <img
              src="https://storage.readdy-site.link/project_files/9c0e7ba3-fbc3-4d2a-a826-3d1303d6cc80/497915c9-6dc0-4339-9fb3-9a37ede46872_compressed_ChatGPT-Image-Jul-2-2026-08_47_39-PM.webp"
              alt="RMS Landscaping & Construction"
              className="h-20 w-auto object-contain mb-4"
            />
            <div className="text-white font-heading font-bold text-sm tracking-wider mb-0.5">
              RMS LANDSCAPING
            </div>
            <div className="text-[#e07b1a] font-heading font-bold text-sm tracking-wider mb-4">
              &amp; CONSTRUCTION
            </div>
            <p
              className="text-white/50 text-sm leading-relaxed mb-5"
              style={{ fontFamily: "'Source Sans 3', sans-serif", lineHeight: '1.7' }}
            >
              Transforming outdoor spaces across Lynn, MA and the North Shore.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200 hover:bg-[#e07b1a]/90 text-white"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
              >
                <i className="ri-facebook-fill text-sm w-4 h-4 flex items-center justify-center" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-200 hover:bg-[#e07b1a]/90 text-white"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)' }}
              >
                <i className="ri-instagram-line text-sm w-4 h-4 flex items-center justify-center" />
              </a>
            </div>
          </div>

          {/* Column 2 — Our Services */}
          <div>
            <h4 className="text-[#e07b1a] font-heading font-bold uppercase text-sm tracking-wider mb-5">
              OUR SERVICES
            </h4>
            <ul className="space-y-2.5">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => scrollToSection(e, '#services')}
                    className="text-white/50 text-sm transition-colors duration-150 hover:text-white"
                    style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Service Areas */}
          <div>
            <h4 className="text-[#e07b1a] font-heading font-bold uppercase text-sm tracking-wider mb-5">
              SERVICE AREAS
            </h4>
            <ul className="space-y-2.5">
              {areas.map((area) => (
                <li
                  key={area}
                  className="text-white/50 text-sm"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h4 className="text-[#e07b1a] font-heading font-bold uppercase text-sm tracking-wider mb-5">
              CONTACT US
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <i className="ri-phone-line text-[#e07b1a] mt-0.5 w-4 h-4 flex items-center justify-center" />
                <a
                  href="tel:3347696576"
                  className="text-white/50 text-sm transition-colors duration-150 hover:text-white"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  (334) 769-6576
                </a>
              </div>
              <div className="flex items-start gap-3">
                <i className="ri-mail-line text-[#e07b1a] mt-0.5 w-4 h-4 flex items-center justify-center" />
                <a
                  href="mailto:Rmslconstruction@gmail.com"
                  className="text-white/50 text-sm transition-colors duration-150 hover:text-white"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  Rmslconstruction@gmail.com
                </a>
              </div>
              <div className="flex items-start gap-3">
                <i className="ri-map-pin-line text-[#e07b1a] mt-0.5 w-4 h-4 flex items-center justify-center" />
                <span
                  className="text-white/50 text-sm"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  Lynn, MA &amp; North Shore
                </span>
              </div>
              <div className="flex items-start gap-3">
                <i className="ri-time-line text-[#e07b1a] mt-0.5 w-4 h-4 flex items-center justify-center" />
                <span
                  className="text-white/50 text-sm"
                  style={{ fontFamily: "'Source Sans 3', sans-serif" }}
                >
                  Mon–Fri: 7am – 7pm
                </span>
              </div>
            </div>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="btn-primary mt-6 text-xs py-3 px-5 inline-flex"
            >
              FREE ESTIMATE
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-white/40 text-xs"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            &copy; 2025 RMS Landscaping &amp; Construction. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="https://app.nocoos.com/signin?redirect=/project"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-white/40 text-xs transition-colors duration-200 hover:text-white/70"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Admin Log In
            </a>
            <p
              className="text-white/40 text-xs"
              style={{ fontFamily: "'Source Sans 3', sans-serif" }}
            >
              Lynn, Massachusetts
            </p>
          </div>
        </div>
        <div className="pb-5 text-center">
          <a
            href="https://nocoos.com/"
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="text-white/30 text-xs transition-colors duration-200 hover:text-white/50"
            style={{ fontFamily: "'Source Sans 3', sans-serif" }}
          >
            Built by NOCO OS
          </a>
        </div>
      </div>
    </footer>
  );
}