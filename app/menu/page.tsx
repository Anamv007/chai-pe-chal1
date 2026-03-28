import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Menu | Chai Pe Chal",
  description: "Explore our premium selection of Chai, Coffee, Fast Food, and Chinese dishes.",
};

// Types
type Category = "Chai" | "Coffee" | "Fast Food" | "Chinese";

interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  category: Category;
  dietary?: "veg" | "non-veg";
}

// Menu Data
const menuItems: MenuItem[] = [
  // Chai
  { id: "c1", name: "Classic Masala Chai", price: "₹30", description: "Our signature blend of strong tea and aromatic Indian spices.", category: "Chai", dietary: "veg" },
  { id: "c2", name: "Adrak Tulsi Chai", price: "₹40", description: "Soothing ginger and holy basil infused tea, perfect for any weather.", category: "Chai", dietary: "veg" },
  { id: "c3", name: "Elaichi Premium", price: "₹45", description: "Rich cardamom flavored milk tea with a touch of sweetness.", category: "Chai", dietary: "veg" },
  { id: "c4", name: "Kesar Kulhad Chai", price: "₹60", description: "Saffron infused tea served in a traditional earthen pot.", category: "Chai", dietary: "veg" },
  { id: "c5", name: "Kashmiri Kahwa", price: "₹70", description: "Traditional green tea preparation with saffron, almonds, and spices.", category: "Chai", dietary: "veg" },
  { id: "c6", name: "Cutting Chai", price: "₹20", description: "Half-glass of strong, boiled tapri-style Mumbai tea.", category: "Chai", dietary: "veg" },
  
  // Coffee
  { id: "cf1", name: "Filter Kaapi", price: "₹50", description: "Authentic South Indian degree coffee frothed to perfection.", category: "Coffee", dietary: "veg" },
  { id: "cf2", name: "Cappuccino", price: "₹99", description: "Rich espresso topped with deeply frothed steamed milk.", category: "Coffee", dietary: "veg" },
  { id: "cf3", name: "Cold Coffee Classic", price: "₹120", description: "Thick, sweet, and creamy chilled coffee blend.", category: "Coffee", dietary: "veg" },
  { id: "cf4", name: "Hazelnut Frappe", price: "₹149", description: "Iced blended coffee with premium hazelnut syrup and whipped cream.", category: "Coffee", dietary: "veg" },
  { id: "cf5", name: "Mocha Burst", price: "₹130", description: "Espresso combined with rich chocolate syrup and steamed milk.", category: "Coffee", dietary: "veg" },
  { id: "cf6", name: "Americano", price: "₹80", description: "Simple, smooth, and robust watered-down espresso.", category: "Coffee", dietary: "veg" },

  // Fast Food
  { id: "ff1", name: "Bombay Vada Pav", price: "₹35", description: "Spicy potato dumpling stuffed in a soft bun with lip-smacking chutneys.", category: "Fast Food", dietary: "veg" },
  { id: "ff2", name: "Peri Peri Fries", price: "₹90", description: "Crispy french fries tossed in an addictive spicy peri peri mix.", category: "Fast Food", dietary: "veg" },
  { id: "ff3", name: "Cheese Grilled Sandwich", price: "₹110", description: "Three layers of bread loaded with veggies, cheese, and green chutney.", category: "Fast Food", dietary: "veg" },
  { id: "ff4", name: "Classic Aloo Tikki Burger", price: "₹85", description: "Crunchy potato patty with fresh lettuce, tomatoes and special mayo.", category: "Fast Food", dietary: "veg" },
  { id: "ff5", name: "Nachos with Salsa", price: "₹120", description: "Crispy corn tortillas served with tangy Mexican salsa and cheese dip.", category: "Fast Food", dietary: "veg" },
  { id: "ff6", name: "Paneer Wrap", price: "₹140", description: "Soft tortilla strip heavily stuffed with spiced cottage cheese.", category: "Fast Food", dietary: "veg" },

  // Chinese
  { id: "ch1", name: "Veg Hakka Noodles", price: "₹130", description: "Wok-tossed noodles with julienned vegetables and soy sauce.", category: "Chinese", dietary: "veg" },
  { id: "ch2", name: "Chilli Paneer Dry", price: "₹160", description: "Cottage cheese cubes tossed in a spicy, sweet and tangy sauce.", category: "Chinese", dietary: "veg" },
  { id: "ch3", name: "Veg Manchurian", price: "₹140", description: "Fried veggie balls in a spicy, sweet and tangy brown sauce.", category: "Chinese", dietary: "veg" },
  { id: "ch4", name: "Spring Rolls", price: "₹110", description: "Crispy deep-fried rolls stuffed with crunchy stir-fried veggies.", category: "Chinese", dietary: "veg" },
  { id: "ch5", name: "Fried Rice", price: "₹130", description: "Classic wok-tossed rice with finely chopped seasonal vegetables.", category: "Chinese", dietary: "veg" },
  { id: "ch6", name: "Honey Chilli Potato", price: "₹140", description: "Crispy potato fries glazed with sticky honey-chilli sauce.", category: "Chinese", dietary: "veg" },
];

const categories: Category[] = ["Chai", "Coffee", "Fast Food", "Chinese"];

export default function MenuPage() {
  return (
    <div className="bg-[#FFF8F0] min-h-screen relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32 px-4 sm:px-6 lg:px-8">
      {/* Background ambient blurring */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#FFCCBC]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-0 w-[600px] h-[600px] rounded-full bg-[#FFE0B2]/10 blur-[120px] pointer-events-none" />

      <div className="relative max-w-6xl mx-auto z-10">
        
        {/* Page Header */}
        <div className="text-center mb-20">
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#BF360C] mb-4">
            Sip, Relish & Repeat
          </span>
          <h1 className="font-[var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl font-bold text-[#3E2723] leading-tight flex items-center justify-center gap-4 sm:gap-6">
            Our Full Menu 
            <Image 
              src="/cpc-cafe-logo.png" 
              alt="Chai Pe Chal Logo" 
              width={100} 
              height={50} 
              className="w-16 h-auto sm:w-24 object-contain translate-y-1 drop-shadow-md" 
            />
          </h1>
          <div className="flex items-center justify-center gap-3 mt-6">
            <span className="block w-16 h-px bg-gradient-to-r from-transparent to-[#FFAB91]" />
            <span className="text-[#FFAB91] text-lg">✦</span>
            <span className="block w-16 h-px bg-gradient-to-l from-transparent to-[#FFAB91]" />
          </div>
          <p className="mt-6 text-[#5D4037] text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-light">
            Indulge in our carefully crafted selection of beverages and delectable bites. 
            All our ingredients are locally sourced for the freshest taste.
          </p>
        </div>

        {/* Menu Categories Loop */}
        <div className="space-y-32">
          {categories.map((category) => {
            const items = menuItems.filter((item) => item.category === category);
            
            return (
              <section key={category} className="relative">
                {/* Category Heading */}
                <div className="mb-14 flex flex-col items-center">
                  <h2 className="font-[var(--font-playfair)] text-4xl sm:text-5xl font-bold text-[#3E2723] tracking-wide relative inline-block">
                    <span className="absolute -inset-2 bg-[#FFCCBC]/20 blur-xl rounded-full z-0 opacity-0 transition-opacity duration-1000 animate-pulse"></span>
                    <span className="relative z-10">{category}</span>
                  </h2>
                  <span className="mt-4 block w-16 h-1 bg-gradient-to-r from-transparent via-[#BF360C] to-transparent opacity-50"></span>
                </div>

                {/* Items Grid for this Category */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-8 sm:gap-y-10 max-w-5xl mx-auto">
                  {items.map((item, index) => (
                    <div
                      key={item.id}
                      className="group py-6 px-8 rounded-3xl bg-white/70 hover:bg-white border border-[#FFCCBC]/30 shadow-sm hover:shadow-[0_12px_40px_-10px_rgba(62,39,35,0.1)] hover:border-[#FFCCBC]/80 hover:-translate-y-1.5 transition-all duration-500 relative overflow-hidden backdrop-blur-sm"
                      style={{
                        animation: `fadeInUp 0.7s ease-out ${index * 0.1}s both`,
                      }}
                    >
                      {/* Subtle hover gradient */}
                      <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-[#FFE0B2]/0 to-transparent rounded-bl-[80px] transition-all duration-700 group-hover:from-[#FFE0B2]/40 pointer-events-none" />
                      
                      <div className="relative z-10">
                        {/* Name & Price */}
                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 mb-3">
                          <h3 className="font-[var(--font-playfair)] text-2xl font-bold text-[#3E2723] group-hover:text-[#BF360C] transition-colors duration-300 tracking-wide shrink-0">
                            {item.name}
                          </h3>
                          
                          {/* Premium dashed connector line */}
                          <div className="hidden sm:block flex-1 border-b-[1.5px] border-dashed opacity-25 border-[#3E2723] mb-1.5 group-hover:opacity-40 group-hover:border-[#BF360C] transition-colors duration-300"></div>
                          
                          <span className="font-[var(--font-playfair)] text-xl sm:text-2xl font-bold text-[#BF360C] shrink-0">
                            {item.price}
                          </span>
                        </div>
                        
                        {/* Description */}
                        <p className="text-[#6D4C41] text-sm sm:text-base leading-relaxed font-light mb-5 text-justify sm:text-left pr-2 group-hover:text-[#4E342E] transition-colors duration-300">
                          {item.description}
                        </p>

                        {/* Dietary tags */}
                        <div className="flex items-center gap-2.5 text-xs font-semibold text-[#8D6E63] uppercase tracking-widest mt-auto">
                          {item.dietary === "veg" ? (
                            <span className="w-2.5 h-2.5 rounded-full bg-green-600 shadow-[0_0_10px_rgba(22,163,74,0.4)] transition-shadow duration-300 group-hover:shadow-[0_0_12px_rgba(22,163,74,0.8)]"></span>
                          ) : (
                            <span className="w-2.5 h-2.5 rounded-full bg-red-600 shadow-[0_0_10px_rgba(220,38,38,0.4)] transition-shadow duration-300 group-hover:shadow-[0_0_12px_rgba(220,38,38,0.8)]"></span>
                          )}
                          <span className="group-hover:text-[#5D4037] transition-colors duration-300">
                            {item.dietary === "veg" ? "Pure Veg" : "Non-Veg"}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Back to Home Button */}
        <div className="mt-24 sm:mt-32 flex justify-center">
            <Link href="/" className="group relative inline-flex items-center gap-3 px-10 py-4 bg-transparent border border-[#3E2723] text-[#3E2723] font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[#3E2723]/10">
                <div className="absolute inset-0 bg-[#3E2723] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 relative z-10 group-hover:text-white transition-colors duration-300 group-hover:-translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                <span className="relative z-10 group-hover:text-white transition-colors duration-300">Back to Home</span>
            </Link>
        </div>

      </div>
    </div>
  );
}
