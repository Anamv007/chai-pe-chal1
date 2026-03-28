"use client";

import { useState } from "react";
import Link from "next/link";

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

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("Chai");

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section id="menu" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-white relative">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-40 -left-20 w-72 h-72 rounded-full bg-[#FFCCBC]/10 blur-3xl" />
        <div className="absolute bottom-40 -right-20 w-80 h-80 rounded-full bg-[#FFE0B2]/20 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-sm font-semibold tracking-widest uppercase text-[#BF360C] mb-3">
            Handcrafted Delights
          </span>
          <h2 className="font-[var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-[#3E2723] leading-tight">
            Our <span className="text-[#FF8A65]">Menu</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-5">
            <span className="block w-12 h-px bg-gradient-to-r from-transparent to-[#FFAB91]" />
            <span className="text-[#FFAB91] text-lg">✦</span>
            <span className="block w-12 h-px bg-gradient-to-l from-transparent to-[#FFAB91]" />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm sm:text-base font-medium transition-all duration-300 shadow-sm ${
                activeCategory === category
                  ? "bg-[#3E2723] text-white shadow-md scale-105"
                  : "bg-[#FFF8F0] text-[#5D4037] hover:bg-[#FFCCBC]/50 hover:text-[#3E2723]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-6 sm:gap-y-8 min-h-[400px] max-w-5xl mx-auto">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="group py-5 px-6 rounded-2xl hover:bg-[#FFF8F0] border border-transparent hover:border-[#FFCCBC]/40 transition-all duration-500 relative overflow-hidden"
              style={{
                animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
              }}
            >
              {/* Subtle hover gradient */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#FFE0B2]/0 to-transparent rounded-bl-3xl transition-all duration-700 group-hover:from-[#FFE0B2]/30 pointer-events-none" />
              
              <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4 mb-2">
                  <h3 className="font-[var(--font-playfair)] text-xl sm:text-2xl font-bold text-[#3E2723] group-hover:text-[#BF360C] transition-colors duration-300 tracking-wide shrink-0">
                    {item.name}
                  </h3>
                  
                  {/* Dashed connector line */}
                  <div className="hidden sm:block flex-1 border-b-2 border-dashed border-[#FFCCBC]/50 mb-1.5 group-hover:border-[#FFAB91] transition-colors duration-300"></div>
                  
                  <span className="font-[var(--font-playfair)] text-xl font-bold text-[#BF360C] shrink-0">
                    {item.price}
                  </span>
                </div>
                
                <p className="text-[#5D4037] text-sm sm:text-base leading-relaxed font-light mb-4">
                  {item.description}
                </p>

                <div className="flex items-center gap-2 text-xs font-semibold text-[#795548] uppercase tracking-widest">
                  {item.dietary === "veg" ? (
                    <span className="w-2 h-2 rounded-full bg-green-600 shadow-[0_0_8px_rgba(22,163,74,0.6)]"></span>
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-red-600 shadow-[0_0_8px_rgba(220,38,38,0.6)]"></span>
                  )}
                  <span>{item.dietary === "veg" ? "Veg" : "Non-Veg"}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-16 sm:mt-20 flex justify-center">
            <Link href="/menu" className="group relative inline-flex items-center gap-3 px-10 py-4 bg-transparent border border-[#3E2723] text-[#3E2723] font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[#3E2723]/10">
                <div className="absolute inset-0 bg-[#3E2723] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
                <span className="relative z-10 group-hover:text-white transition-colors duration-300">View Full Menu</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 relative z-10 group-hover:text-white transition-colors duration-300 group-hover:translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
                </svg>
            </Link>
        </div>
      </div>
    </section>
  );
}
