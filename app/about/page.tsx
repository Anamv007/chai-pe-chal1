import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Our Story | Chai Pe Chal",
  description: "Learn how Chai Pe Chal brought the authentic Delhi tapri culture to a cozy, modern café perfect for late-night hangouts.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FFF8F0] min-h-screen relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32 px-4 sm:px-6 lg:px-8">
      {/* Background ambient blurring */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-[#FFCCBC]/15 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full bg-[#FFE0B2]/15 blur-[120px] pointer-events-none -translate-y-1/2" />

      <div className="relative max-w-6xl mx-auto z-10">
        
        {/* 1. Hero Section */}
        <div className="text-center mb-24 sm:mb-32">
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#BF360C] mb-4 animate-[fadeInUp_0.6s_ease-out_both]">
            The Journey
          </span>
          <h1 className="font-[var(--font-playfair)] text-5xl md:text-6xl lg:text-7xl font-bold text-[#3E2723] leading-tight flex flex-col items-center justify-center animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
            <span className="relative">
              Our Story
              <span className="absolute -inset-2 bg-[#FFCCBC]/20 blur-xl rounded-full z-0 opacity-0 transition-opacity duration-1000 animate-pulse"></span>
            </span>
            <div className="mt-8 sm:mt-12 sm:inline-block animate-[bounce_3s_ease-in-out_infinite] drop-shadow-lg">
              <Image 
                src="/cpc-cafe-logo.png" 
                alt="Chai Pe Chal Logo" 
                width={120} 
                height={60} 
                className="w-24 h-auto sm:w-32 object-contain" 
              />
            </div>
          </h1>
          <div className="flex items-center justify-center gap-3 mt-8 animate-[fadeInUp_0.8s_ease-out_0.4s_both]">
            <span className="block w-20 h-px bg-gradient-to-r from-transparent via-[#BF360C]/40 to-[#FFAB91]" />
            <span className="text-[#BF360C] text-xl">✦</span>
            <span className="block w-20 h-px bg-gradient-to-l from-transparent via-[#BF360C]/40 to-[#FFAB91]" />
          </div>
          <p className="mt-8 text-[#5D4037] text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed font-light animate-[fadeInUp_0.8s_ease-out_0.6s_both]">
            A sanctuary where the nostalgic charm of a classic Delhi tapri seamlessly blends with the refined warmth of a modern refuge. Great chai, authentic bites, and pure chill vibes.
          </p>
        </div>

        {/* 2. Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-40 sm:mb-56">
          <div className="order-2 lg:order-1 relative group animate-[fadeInUp_1s_ease-out_0.3s_both]">
            {/* Decorative background shapes */}
            <div className="absolute -inset-6 bg-gradient-to-tr from-[#FFAB91]/20 to-[#FFE0B2]/20 rounded-[40px] transform -rotate-3 blur-sm transition-transform duration-700 group-hover:rotate-0" />
            
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] sm:aspect-square lg:aspect-[4/5] border border-[#FFCCBC]/20">
              <img 
                src="https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&q=80" 
                alt="A warm cup of classic Indian chai" 
                className="w-full h-full object-cover sm:scale-105 transition-transform duration-[2000ms] ease-out group-hover:scale-100"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3E2723]/90 via-[#3E2723]/20 to-transparent" />
              <div className="absolute bottom-10 left-10 right-10">
                <p className="font-[var(--font-playfair)] text-2xl sm:text-3xl font-medium tracking-wide text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] leading-tight">
                  "It always starts with a cup of chai."
                </p>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 space-y-8 animate-[fadeInUp_1s_ease-out_0.5s_both]">
            <h2 className="font-[var(--font-playfair)] text-5xl sm:text-6xl font-bold text-[#3E2723] leading-[1.15]">
              Born from the Streets of <br className="hidden sm:block" /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#BF360C] to-[#FF8A65]">Delhi</span>
            </h2>
            <div className="w-20 h-1.5 bg-gradient-to-r from-[#BF360C] to-[#FFAB91] rounded-full opacity-80"></div>
            <div className="space-y-7 text-[#6D4C41] text-lg sm:text-xl leading-relaxed font-light text-justify sm:text-left">
              <p>
                <strong>Chai Pe Chal</strong> wasn't conceived in a quiet boardroom; it was forged over endless cups of steaming cutting chai at a lively, bustling tapri in Delhi. Amidst the clinking of delicate glass cups and the roar of the city, we realized a profound truth. While the modern world offered countless polished coffee chains, finding a sanctuary that felt truly like <em>"our spot"</em> was surprisingly rare.
              </p>
              <p>
                We longed for a place that captured the raw, vibrant soul of the tapri culture—the unfiltered conversations, the comforting smell of boiling cardamom, the immediate joy of perfectly spiced snacks. But we wanted it wrapped in the embrace of warm, ambient lighting, plush seating, and a vibe welcoming enough for late-night philosophical talks or solitary evenings spent with a good book.
              </p>
              <p>
                Today, our café serves as exactly that. It's an elegant, modern homage to the classic Indian chai culture—a space purposefully crafted to foster connection, slow down time, and bring people closer, one kulhad at a time.
              </p>
            </div>
          </div>
        </div>

        {/* 3. Experience Section */}
        <div className="mb-40 sm:mb-56">
          <div className="text-center mb-24 animate-[fadeInUp_1s_ease-out_0.2s_both]">
            <h2 className="font-[var(--font-playfair)] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#3E2723]">Why You'll Love It Here</h2>
            <p className="mt-6 text-[#8D6E63] font-semibold tracking-[0.2em] uppercase text-sm">The Chai Pe Chal Experience</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 sm:px-0">
            {/* Card 1 */}
            <div className="bg-white/80 backdrop-blur-md p-10 sm:p-12 rounded-[2rem] border border-[#FFCCBC]/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_-15px_rgba(62,39,35,0.15)] hover:-translate-y-3 transition-all duration-[600ms] ease-out group animate-[fadeInUp_1s_ease-out_0.3s_both]">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFE0B2]/60 to-[#FFCCBC]/40 flex items-center justify-center text-3xl mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-inner">
                🛋️
              </div>
              <h3 className="font-[var(--font-playfair)] text-3xl font-bold text-[#3E2723] mb-5 tracking-tight">Cozy Atmosphere</h3>
              <p className="text-[#6D4C41] font-light leading-relaxed text-lg">
                Warm Edison glow, velvet-soft seating, and a curated acoustic playlist. We've designed every corner to feel like a luxurious extension of your own living room.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white/80 backdrop-blur-md p-10 sm:p-12 rounded-[2rem] border border-[#FFCCBC]/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_-15px_rgba(62,39,35,0.15)] hover:-translate-y-3 transition-all duration-[600ms] ease-out group md:translate-y-8 animate-[fadeInUp_1s_ease-out_0.5s_both]">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFE0B2]/60 to-[#FFCCBC]/40 flex items-center justify-center text-3xl mb-8 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 shadow-inner">
                ⚡
              </div>
              <h3 className="font-[var(--font-playfair)] text-3xl font-bold text-[#3E2723] mb-5 tracking-tight">Quick Service</h3>
              <p className="text-[#6D4C41] font-light leading-relaxed text-lg">
                We respect your time as much as your taste. Our kitchen flow is engineered to serve piping hot chai and delectable bites precisely when the craving strikes.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-white/80 backdrop-blur-md p-10 sm:p-12 rounded-[2rem] border border-[#FFCCBC]/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_-15px_rgba(62,39,35,0.15)] hover:-translate-y-3 transition-all duration-[600ms] ease-out group md:translate-y-16 animate-[fadeInUp_1s_ease-out_0.7s_both]">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFE0B2]/60 to-[#FFCCBC]/40 flex items-center justify-center text-3xl mb-8 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-inner">
                🌙
              </div>
              <h3 className="font-[var(--font-playfair)] text-3xl font-bold text-[#3E2723] mb-5 tracking-tight">Late Night Haven</h3>
              <p className="text-[#6D4C41] font-light leading-relaxed text-lg">
                Whether you're pouring over late-night work or settling into deep midnight conversations with friends, our doors and our hearts remain open for you.
              </p>
            </div>
          </div>
        </div>

        {/* 4. Image Section */}
        <div className="mb-40 sm:mb-56 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 max-w-5xl mx-auto px-4 sm:px-0">
          <div className="aspect-square md:aspect-[3/4] rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-xl border border-white/50 group animate-[fadeInUp_1s_ease-out_0.2s_both]">
            <img src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80" alt="People laughing at cafe" className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[1500ms]" loading="lazy" />
          </div>
          <div className="aspect-square md:aspect-[3/4] rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-xl border border-white/50 md:translate-y-10 group animate-[fadeInUp_1s_ease-out_0.4s_both]">
            <img src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80" alt="Tea preparation" className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[1500ms]" loading="lazy" />
          </div>
          <div className="aspect-square md:aspect-[3/4] rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-xl border border-white/50 md:translate-y-20 group animate-[fadeInUp_1s_ease-out_0.6s_both]">
            <img src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80" alt="Cozy cafe corner" className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[1500ms]" loading="lazy" />
          </div>
          <div className="aspect-square md:aspect-[3/4] rounded-3xl sm:rounded-[2.5rem] overflow-hidden shadow-xl border border-white/50 md:translate-y-32 group animate-[fadeInUp_1s_ease-out_0.8s_both]">
            <img src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=800&q=80" alt="Cafe aesthetic" className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[1500ms]" loading="lazy" />
          </div>
        </div>

        {/* 5. Call-to-Action */}
        <div className="mt-32 sm:mt-56 lg:mt-64 relative bg-[#3E2723] rounded-3xl p-10 sm:p-20 text-center shadow-2xl overflow-hidden">
          {/* Decorative shapes */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#BF360C] blur-[100px] opacity-40 rounded-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#FFAB91] blur-[100px] opacity-20 rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="font-[var(--font-playfair)] text-4xl sm:text-5xl lg:text-6xl font-bold text-[#FFF8F0] leading-tight mb-8">
              Come visit us and experience <br className="hidden sm:block" />
              the vibe.
            </h2>
            <Link 
              href="/#contact" 
              className="inline-flex items-center gap-3 px-10 py-4 bg-[#FFCCBC] text-[#3E2723] font-bold rounded-full transition-all duration-300 shadow-[0_0_20px_rgba(255,204,188,0.2)] hover:shadow-[0_0_30px_rgba(255,204,188,0.4)] hover:bg-white hover:-translate-y-1"
            >
              <span>Visit Us</span>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
