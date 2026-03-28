import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-[92vh] overflow-hidden"
    >
      {/* Background Image */}
      <Image
        src="/hero-bg.png"
        alt="Warm café ambiance with steaming chai"
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#3E2723]/70 via-[#3E2723]/50 to-[#3E2723]/80" />

      {/* Floating decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[15%] left-[10%] w-2 h-2 rounded-full bg-[#FFAB91]/40 animate-[float_6s_ease-in-out_infinite]" />
        <div className="absolute top-[25%] right-[15%] w-3 h-3 rounded-full bg-[#FFCCBC]/30 animate-[float_8s_ease-in-out_infinite_1s]" />
        <div className="absolute bottom-[30%] left-[20%] w-1.5 h-1.5 rounded-full bg-[#FFE0B2]/35 animate-[float_7s_ease-in-out_infinite_2s]" />
        <div className="absolute top-[40%] right-[8%] w-2.5 h-2.5 rounded-full bg-[#FFAB91]/25 animate-[float_9s_ease-in-out_infinite_0.5s]" />
        <div className="absolute bottom-[20%] right-[25%] w-2 h-2 rounded-full bg-[#FFCCBC]/30 animate-[float_6.5s_ease-in-out_infinite_3s]" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 sm:px-10 max-w-3xl mx-auto">
        {/* Chai cup icon */}
        <div className="mb-4 animate-[wiggle_3s_ease-in-out_infinite] drop-shadow-lg flex justify-center w-full">
          <Image
            src="/cpc-cafe-logo.png"
            alt="Chai Pe Chal Logo"
            width={240}
            height={80}
            className="object-contain h-20 sm:h-28"
          />
        </div>

        {/* Tagline */}
        <h1 className="font-[var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight animate-[fadeInUp_0.8s_ease-out_forwards]">
          Chai, Dost aur
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFCCBC] via-[#FFAB91] to-[#FFE0B2]">
            Chill Vibes
          </span>
        </h1>

        {/* Decorative divider */}
        <div className="flex items-center gap-3 my-6 animate-[fadeInUp_0.8s_ease-out_0.3s_both]">
          <span className="block w-12 h-px bg-gradient-to-r from-transparent to-[#FFAB91]" />
          <span className="text-[#FFCCBC] text-lg">✦</span>
          <span className="block w-12 h-px bg-gradient-to-l from-transparent to-[#FFAB91]" />
        </div>

        {/* Subtext */}
        <p className="text-base sm:text-lg md:text-xl text-[#D7CCC8] max-w-xl leading-relaxed font-light animate-[fadeInUp_0.8s_ease-out_0.5s_both]">
          Your cozy neighbourhood café serving freshly brewed chai, warm
          conversations, and quick bites — all with a vibe that feels like home.
        </p>

        {/* CTA Button */}
        <div className="mt-10 animate-[fadeInUp_0.8s_ease-out_0.7s_both]">
          <Link
            href="/contact"
            id="hero-cta"
            className="group relative inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#FFAB91] to-[#FF8A65] text-[#3E2723] font-semibold text-base sm:text-lg rounded-full shadow-lg shadow-[#FFAB91]/25 transition-all duration-300 hover:shadow-xl hover:shadow-[#FFAB91]/40 hover:scale-105 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            <span>Visit Us</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
              />
            </svg>
          </Link>
        </div>

        {/* Scroll hint */}
        <div className="absolute -bottom-16 left-1/2 -translate-x-1/2 animate-[bounce_2s_ease-in-out_infinite]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 text-[#FFCCBC]/60"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
