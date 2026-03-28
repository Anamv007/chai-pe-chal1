import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Chai Pe Chal",
  description: "Visit Chai Pe Chal in Dwarka, New Delhi. Find our exact location, opening hours, and connect with us on social media.",
};

// Required links
const MAP_LINK = "https://maps.app.goo.gl/UAM7Wq3pDTYrCqK4A";
const INSTA_LINK = "https://www.instagram.com/chai.pe.chal/";

export default function ContactPage() {
  return (
    <div className="bg-[#FFF8F0] min-h-screen relative overflow-hidden pt-32 pb-32 sm:pt-40 sm:pb-48 px-4 sm:px-6 lg:px-8">
      {/* Background ambient blurring */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-[#FFCCBC]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] rounded-full bg-[#FFE0B2]/20 blur-[130px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto z-10">
        
        {/* 1. Hero Section */}
        <div className="text-center mb-24 sm:mb-32">
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#BF360C] mb-4 animate-[fadeInUp_0.8s_ease-out_both]">
            Find Your Way
          </span>
          <h1 className="font-[var(--font-playfair)] text-5xl md:text-6xl lg:text-7xl font-bold text-[#3E2723] leading-tight flex items-center justify-center gap-4 animate-[fadeInUp_0.8s_ease-out_0.2s_both]">
            <span className="relative">
              Visit Us
              <span className="absolute -inset-4 bg-[#FFE0B2]/30 blur-2xl rounded-full z-0 opacity-0 transition-opacity duration-1000 animate-pulse"></span>
            </span>
            <span className="text-5xl mt-2 animate-bounce relative z-10">📍</span>
          </h1>
          <div className="flex items-center justify-center gap-3 mt-8 animate-[fadeInUp_0.8s_ease-out_0.4s_both]">
            <span className="block w-20 h-px bg-gradient-to-r from-transparent via-[#BF360C]/40 to-[#FFAB91]" />
            <span className="text-[#BF360C] text-xl">✦</span>
            <span className="block w-20 h-px bg-gradient-to-l from-transparent via-[#BF360C]/40 to-[#FFAB91]" />
          </div>
          <p className="mt-8 text-[#5D4037] text-xl sm:text-2xl max-w-2xl mx-auto font-[var(--font-playfair)] tracking-wide animate-[fadeInUp_0.8s_ease-out_0.6s_both]">
            Come for the chai. Stay for the vibes.
          </p>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-stretch">
          
          {/* 2 & 4. Left Column: Contact Cards */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            
            {/* Address Card */}
            <div className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-[2rem] border border-[#FFCCBC]/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_-15px_rgba(62,39,35,0.12)] hover:-translate-y-2 transition-all duration-[600ms] group animate-[fadeInUp_1s_ease-out_0.3s_both]">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFE0B2]/60 to-[#FFCCBC]/40 flex items-center justify-center text-[#BF360C] mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path fillRule="evenodd" d="M11.54 22.351l.07.04.028.016a.76.76 0 00.723 0l.028-.015.071-.041a16.975 16.975 0 001.144-.742 19.58 19.58 0 002.683-2.282c1.944-1.99 3.963-4.98 3.963-8.827a8.25 8.25 0 00-16.5 0c0 3.846 2.02 6.837 3.963 8.827a19.58 19.58 0 002.682 2.282 16.975 16.975 0 001.145.742zM12 13.5a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="font-[var(--font-playfair)] text-2xl font-bold text-[#3E2723] mb-3">Location</h3>
              <p className="text-[#6D4C41] font-light leading-relaxed text-lg">
                Dwarka Mor, Plot no 341,<br/>
                opp. Metro pillar no- 791, Nishat Park,<br/>
                Sector 15 Dwarka, New Delhi 110059
              </p>
            </div>

            {/* Timings Card */}
            <div className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-[2rem] border border-[#FFCCBC]/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_-15px_rgba(62,39,35,0.12)] hover:-translate-y-2 transition-all duration-[600ms] group animate-[fadeInUp_1s_ease-out_0.5s_both]">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFE0B2]/60 to-[#FFCCBC]/40 flex items-center justify-center text-[#BF360C] mb-6 group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-500 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12.75 6a.75.75 0 00-1.5 0v6c0 .414.336.75.75.75h4.5a.75.75 0 000-1.5h-3.75V6z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="font-[var(--font-playfair)] text-2xl font-bold text-[#3E2723] mb-3">Opening Hours</h3>
              <p className="text-[#6D4C41] font-light leading-relaxed text-lg">
                <strong>Everyday:</strong> 10:00 AM - 11:00 PM<br/>
                <span className="text-sm italic opacity-80">(Perfect for those late-night cravings)</span>
              </p>
            </div>

            {/* Social / Phone Card */}
            <div className="bg-white/80 backdrop-blur-md p-8 sm:p-10 rounded-[2rem] border border-[#FFCCBC]/50 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_60px_-15px_rgba(62,39,35,0.12)] hover:-translate-y-2 transition-all duration-[600ms] group animate-[fadeInUp_1s_ease-out_0.7s_both] flex flex-col items-start">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFE0B2]/60 to-[#FFCCBC]/40 flex items-center justify-center text-[#BF360C] mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500 shadow-inner">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="font-[var(--font-playfair)] text-2xl font-bold text-[#3E2723] mb-3">Reach Out</h3>
              <p className="text-[#6D4C41] font-light leading-relaxed text-lg mb-6">
                +91 87000 23018
              </p>
              
              <a 
                href={INSTA_LINK} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#3E2723] text-white text-sm font-semibold rounded-full shadow-[0_0_15px_rgba(62,39,35,0.2)] hover:shadow-[0_0_25px_rgba(62,39,35,0.4)] transition-all duration-300 hover:-translate-y-1 w-full justify-center"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                </svg>
                Follow us for updates
              </a>
            </div>
          </div>

          {/* 3 & 5. Right Column: Google Maps & CTA */}
          <div className="lg:col-span-3 flex flex-col h-full animate-[fadeInUp_1.2s_ease-out_0.5s_both]">
            {/* The Map */}
            <div className="relative flex-grow bg-white/50 backdrop-blur-md rounded-[2.5rem] sm:rounded-[3rem] p-3 sm:p-5 border border-[#FFCCBC]/50 shadow-[0_10px_40px_rgb(0,0,0,0.05)] w-full h-[400px] lg:h-auto overflow-hidden group">
              {/* Optional glowing effect behind map */}
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FFE0B2]/10 to-[#FFAB91]/10 rounded-[2.5rem] opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
              
              <iframe 
                src="https://maps.google.com/maps?q=Chai%20Pe%20Chal,%20Dwarka%20Mor,%20New%20Delhi&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full rounded-[2rem] sm:rounded-[2.5rem] border-0 outline-none grayscale-[0.2] contrast-[0.95] sepia-[0.1] hover:grayscale-0 hover:contrast-100 hover:sepia-0 transition-all duration-[1500ms]" 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Chai Pe Chal Google Maps Location"
              ></iframe>
            </div>

            {/* Direct CTA */}
            <div className="mt-8 flex justify-center">
              <a 
                href={MAP_LINK} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-4 px-12 py-5 bg-[#BF360C] text-white font-bold text-lg rounded-full overflow-hidden transition-all duration-500 shadow-[0_10px_30px_rgba(191,54,12,0.3)] hover:shadow-[0_15px_40px_rgba(191,54,12,0.5)] hover:-translate-y-1 w-full sm:w-auto justify-center"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-[#FF8A65] to-[#BF360C] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10 flex items-center gap-3">
                  Get Directions
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5v-15m0 0l-6.75 6.75M12 4.5l6.75 6.75" />
                  </svg>
                </span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
