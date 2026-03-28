"use client";
import Link from "next/link";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-[#FFF8F0] relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FFCCBC]/10 skew-x-12 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-[#FFE0B2]/10 -skew-x-12 -translate-x-1/2 pointer-events-none" />
      
      <div className="relative max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Image Column */}
          <div className="order-2 lg:order-1 relative group">
            {/* Decorative background shape */}
            <div className="absolute -inset-4 bg-[#FFAB91]/20 rounded-3xl transform -rotate-3 transition-transform duration-500 group-hover:rotate-0" />
            <div className="absolute -inset-4 bg-[#FFE0B2]/30 rounded-3xl transform rotate-3 transition-transform duration-500 group-hover:rotate-0" />
            
            <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/5] sm:aspect-square lg:aspect-[4/5]">
              <img 
                src="https://images.unsplash.com/photo-1525610553991-2bede1a236e2?w=800&q=80" 
                alt="Friends hanging out at Chai Pe Chal" 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3E2723]/60 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-xl text-white transform transition-transform duration-300 group-hover:-translate-y-1">
                  <p className="font-[var(--font-playfair)] text-xl font-medium tracking-wide">
                    "More than a café, it's your second home."
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Text Column */}
          <div className="order-1 lg:order-2">
            <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#BF360C] mb-4">
              Our Story
            </span>
            
            <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl lg:text-5xl font-bold text-[#3E2723] leading-tight mb-6">
              Where Every Sip Tells A <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BF360C] to-[#FF8A65]">Story</span>
            </h2>
            
            <div className="flex items-center gap-3 mb-8">
              <span className="block w-12 h-px bg-gradient-to-r from-transparent to-[#FFAB91]" />
              <span className="text-[#FFAB91] text-lg">✦</span>
            </div>
            
            <div className="space-y-6 text-[#5D4037] text-base sm:text-lg leading-relaxed font-light">
              <p>
                It started with a simple idea: bringing back the charm of old-school tapris but with a modern, cozy twist. <strong>Chai Pe Chal</strong> isn't just about grabbing a quick cup of coffee; it's about the hours spent laughing with friends, the quiet moments with a good book, and the warmth of a community coming together.
              </p>
              <p>
                We source the finest local tea leaves and freshly roast our coffee beans to ensure every cup feels like a warm hug. Whether you're here for our signature kulhad chai, a cheesy vada pav, or just a comfortable chair to work from, we've got a spot waiting for you.
              </p>
            </div>
            
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-[#3E2723]/10 pt-8">
              <div>
                <h4 className="font-bold text-3xl sm:text-4xl text-[#3E2723] mb-1">Authentic</h4>
                <p className="text-sm font-medium text-[#795548] uppercase tracking-wider">Spices & Blends</p>
              </div>
              <div>
                <h4 className="font-bold text-3xl sm:text-4xl text-[#3E2723] mb-1">Cozy</h4>
                <p className="text-sm font-medium text-[#795548] uppercase tracking-wider">Vibe & Ambiance</p>
              </div>
            </div>
            
            <div className="mt-10">
              <Link href="/about" className="inline-block relative overflow-hidden group px-8 py-3.5 bg-[#3E2723] text-white font-semibold rounded-full shadow-lg shadow-[#3E2723]/25 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <span className="relative z-10 flex items-center gap-2">
                  Read Our Full Journey
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 transition-transform group-hover:translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#5D4037] to-[#3E2723] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </Link>
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
