"use client";

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white relative">
      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#BF360C] mb-3">
            Come On Over
          </span>
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-[#3E2723] leading-tight">
            Let's Catch Up Over <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BF360C] to-[#FF8A65]">Chai</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="block w-12 h-px bg-gradient-to-r from-transparent to-[#FFAB91]" />
            <span className="text-[#FFAB91] text-lg">✦</span>
            <span className="block w-12 h-px bg-gradient-to-l from-transparent to-[#FFAB91]" />
          </div>
        </div>

        {/* Contact Module Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0 bg-[#FFF8F0] rounded-3xl overflow-hidden shadow-xl shadow-[#3E2723]/5 border border-[#FFCCBC]/30">

          {/* Info Column */}
          <div className="lg:col-span-5 p-8 sm:p-12 flex flex-col justify-center relative bg-gradient-to-br from-[#FFF8F0] to-[#FFE0B2]/30">
            {/* Background design */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#FFCCBC]/20 rounded-bl-full pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-[#FFAB91]/10 rounded-tr-full pointer-events-none" />

            <div className="space-y-10 relative z-10">

              {/* Address */}
              <div className="flex gap-4 group">
                <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-full bg-[#FFAB91]/20 flex items-center justify-center text-[#BF360C] group-hover:bg-[#BF360C] group-hover:text-white transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-[var(--font-playfair)] font-bold text-[#3E2723] mb-2">Our Location</h4>
                  <p className="text-[#5D4037] leading-relaxed text-base">
                    Dwarka Mor, Plot no 341,<br />
                    opp. Metro pillar no- 791, Nishat Park,<br />
                    Sector 15 Dwarka, New Delhi 110059
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex gap-4 group">
                <div className="mt-1 flex-shrink-0 w-12 h-12 rounded-full bg-[#FFAB91]/20 flex items-center justify-center text-[#BF360C] group-hover:bg-[#BF360C] group-hover:text-white transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-xl font-[var(--font-playfair)] font-bold text-[#3E2723] mb-2">Opening Hours</h4>
                  <p className="text-[#5D4037] mb-1">Monday - Sunday</p>
                  <p className="text-[#BF360C] font-semibold text-lg">10:00 AM - 11:00 PM</p>
                </div>
              </div>

              {/* Instagram CTA */}
              <div className="pt-6 border-t border-[#3E2723]/10">
                <p className="text-sm text-[#795548] mb-5 uppercase tracking-wider font-semibold">Follow Our Journey</p>
                <a
                  href="https://www.instagram.com/chai.pe.chal/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-3.5 bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888] text-white rounded-full font-medium sm:text-lg shadow-lg shadow-[#bc1888]/30 hover:shadow-xl hover:shadow-[#bc1888]/50 hover:-translate-y-1 transition-all duration-300"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                  </svg>
                  <span>@chai.pe.chal</span>
                </a>
              </div>

            </div>
          </div>

          {/* Map Column */}
          <div className="lg:col-span-7 h-[450px] lg:h-auto min-h-[450px] relative">
            {/* A subtle overlay to make map match the vibe aesthetically slightly */}
            <div className="absolute inset-0 bg-[#3E2723]/5 pointer-events-none mix-blend-multiply z-10" />
            <iframe
              src="https://maps.google.com/maps?q=Chai%20Pe%20Chal,%20Dwarka%20Mor,%20New%20Delhi&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full object-cover z-0"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
}
