import React, { useState } from 'react';

function App() {
  const [cinemaActive, setCinemaActive] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeProcessStep, setActiveProcessStep] = useState(null);
  const [hoveredPortfolioItem, setHoveredPortfolioItem] = useState(null);
  const [hoveredServiceCard, setHoveredServiceCard] = useState(null);
  const [hoveredDestinationCard, setHoveredDestinationCard] = useState(null);

  // Slideshow testimonial quotes
  const slides = [
    {
      quote: "“They captured the quiet sighs, the loud laughs, and everything in between. Looking through our gallery brings back the exact feeling of the golden hour in Jaipur. Absolute fine-art masterpieces.”",
      author: "— Devika & Rohan Malhotra",
      location: "Jaipur Palace Wedding",
      image: "https://weddingshoot.in/wp-content/uploads/7Q8A1251-2.webp",
      rating: 5
    },
    {
      quote: "“Absolute artistic dedication. Their presence was completely non-obtrusive, yet they captured every critical glance and royal detail of our wedding days.”",
      author: "— Ananya & Kabir Kapoor",
      location: "Delhi Heritage Farmhouse",
      image: "https://weddingshoot.in/wp-content/uploads/0E1A6298.webp",
      rating: 5
    },
    {
      quote: "“The hand-bound leather heritage album is a work of pure luxury. It sits in our home like an heirloom that will be passed down for generations.”",
      author: "— Priya & Amit Sen",
      location: "Udaipur Destination Wedding",
      image: "https://weddingshoot.in/wp-content/uploads/7Q8A9888-2.webp",
      rating: 5
    }
  ];

  // Portfolio items with category tags (featuring all 25 extracted images)
  const portfolioItems = [
    {
      id: 1,
      category: 'Reception',
      src: 'https://weddingshoot.in/wp-content/uploads/DR7A9274.webp',
      couple: 'Kabir & Ananya',
      location: 'Udaipur Palace',
      type: 'Royal Reception',
      aspect: 'aspect-[3/4]',
      offset: 'md:translate-y-8'
    },
    {
      id: 2,
      category: 'Haldi',
      src: 'https://weddingshoot.in/wp-content/uploads/DR7A8971_2.webp',
      couple: 'Aarav & Simran',
      location: 'Jaipur Fort',
      type: 'Floral Haldi Rituals',
      aspect: 'aspect-[4/5]',
      offset: 'md:-translate-y-12'
    },
    {
      id: 3,
      category: 'Pre-Wedding',
      src: 'https://weddingshoot.in/wp-content/uploads/X6A2343_2.webp',
      couple: 'Devika & Rohan',
      location: 'Jodhpur Desert Dunes',
      type: 'Golden Hour Pre-Wedding',
      aspect: 'aspect-[3/2]',
      offset: 'md:col-span-2 md:translate-y-4'
    },
    {
      id: 4,
      category: 'Destination',
      src: 'https://weddingshoot.in/wp-content/uploads/IMG_8164.webp',
      couple: 'Rohan & Priya',
      location: 'Leela Palace Udaipur',
      type: 'Palace Courtyard Shoot',
      aspect: 'aspect-[16/10]',
      offset: 'md:col-span-2 md:-translate-y-6'
    },
    {
      id: 5,
      category: 'Mehendi',
      src: 'https://weddingshoot.in/wp-content/uploads/IMG_8808_2.webp',
      couple: 'Karan & Ananya',
      location: 'heritage lawns Delhi',
      type: 'Intimate Outdoor Mehendi',
      aspect: 'aspect-[2/3]',
      offset: 'md:translate-y-12'
    },
    {
      id: 6,
      category: 'Destination',
      src: 'https://weddingshoot.in/wp-content/uploads/IMG_8897_2.webp',
      couple: 'Sid & Rhea',
      location: 'Aman-i-Khás Ranthambore',
      type: 'Forest Estate Nuptials',
      aspect: 'aspect-[3/4]',
      offset: 'md:-translate-y-8'
    },
    {
      id: 7,
      category: 'Reception',
      src: 'https://weddingshoot.in/wp-content/uploads/N3A0314.webp',
      couple: 'Arjun & Meera',
      location: 'Neemrana Fort-Palace',
      type: 'Vintage Reception Gala',
      aspect: 'aspect-[3/4]',
      offset: 'md:translate-y-6'
    },
    {
      id: 8,
      category: 'Destination',
      src: 'https://weddingshoot.in/wp-content/uploads/Wedding-Shoot-JPG.jpg',
      couple: 'Vikram & Aditi',
      location: 'Taj Mahal Palace Mumbai',
      type: 'Royal Ballroom Vows',
      aspect: 'aspect-[16/10]',
      offset: 'md:col-span-2 md:-translate-y-4'
    },
    {
      id: 9,
      category: 'Haldi',
      src: 'https://weddingshoot.in/wp-content/uploads/2022/02/7Q8A1025.webp',
      couple: 'Ishaan & Kiara',
      location: 'ITC Grand Bharat Delhi',
      type: 'Yellow Marigold Splendour',
      aspect: 'aspect-[4/5]',
      offset: 'md:translate-y-10'
    },
    {
      id: 10,
      category: 'Mehendi',
      src: 'https://weddingshoot.in/wp-content/uploads/7Q8A1251-2.webp',
      couple: 'Ranveer & Deepika',
      location: 'Rambagh Palace Jaipur',
      type: 'Henna & Heritage Beats',
      aspect: 'aspect-[2/3]',
      offset: 'md:-translate-y-6'
    },
    {
      id: 11,
      category: 'Destination',
      src: 'https://weddingshoot.in/wp-content/uploads/2023/08/IMG_9506-682x1024.webp',
      couple: 'Aditya & Alia',
      location: 'W Beach Resort Goa',
      type: 'Sunset Shoreline Nuptials',
      aspect: 'aspect-[3/4]',
      offset: 'md:translate-y-8'
    },
    {
      id: 12,
      category: 'Pre-Wedding',
      src: 'https://weddingshoot.in/wp-content/uploads/0E1A6298.webp',
      couple: 'Varun & Natasha',
      location: 'Alila Diwa Goa',
      type: 'Tropical Romance Escape',
      aspect: 'aspect-[3/2]',
      offset: 'md:col-span-2 md:-translate-y-8'
    },
    {
      id: 13,
      category: 'Reception',
      src: 'https://weddingshoot.in/wp-content/uploads/New-Project.webp',
      couple: 'Siddharth & Kiara',
      location: 'Suryagarh Jaisalmer',
      type: 'Golden Sand Reception',
      aspect: 'aspect-[4/5]',
      offset: 'md:translate-y-4'
    },
    {
      id: 14,
      category: 'Destination',
      src: 'https://weddingshoot.in/wp-content/uploads/IMG_1046-1.webp',
      couple: 'Vicky & Katrina',
      location: 'Six Senses Fort Barwara',
      type: 'Fortress Courtyard Union',
      aspect: 'aspect-[3/4]',
      offset: 'md:-translate-y-12'
    },
    {
      id: 15,
      category: 'Pre-Wedding',
      src: 'https://weddingshoot.in/wp-content/uploads/7Q8A9888-2.webp',
      couple: 'Zaheer & Sagarika',
      location: 'Mumbai Cricket Club',
      type: 'Chic Urban Engagement',
      aspect: 'aspect-[16/10]',
      offset: 'md:col-span-2 md:translate-y-6'
    },
    {
      id: 16,
      category: 'Mehendi',
      src: 'https://weddingshoot.in/wp-content/uploads/IMG_1992-1.webp',
      couple: 'Yuvraj & Hazel',
      location: 'Chandigarh Heritage Farms',
      type: 'Vibrant Sangeet Swings',
      aspect: 'aspect-[2/3]',
      offset: 'md:-translate-y-4'
    },
    {
      id: 17,
      category: 'Haldi',
      src: 'https://weddingshoot.in/wp-content/uploads/IMG_2494-2.webp',
      couple: 'Kunal & Soha',
      location: 'Pataudi Palace Haryana',
      type: 'Royal Turmeric Shower',
      aspect: 'aspect-[4/5]',
      offset: 'md:translate-y-12'
    },
    {
      id: 18,
      category: 'Destination',
      src: 'https://weddingshoot.in/wp-content/uploads/7Q8A2114-1.webp',
      couple: 'Virat & Anushka',
      location: 'Tuscany Estate Italy',
      type: 'Private Vineyard Union',
      aspect: 'aspect-[3/4]',
      offset: 'md:-translate-y-6'
    },
    {
      id: 19,
      category: 'Pre-Wedding',
      src: 'https://weddingshoot.in/wp-content/uploads/IMG_2494-3.webp',
      couple: 'Rohit & Ritika',
      location: 'Marine Drive Mumbai',
      type: 'Skyline Silhouette Walk',
      aspect: 'aspect-[3/2]',
      offset: 'md:col-span-2 md:translate-y-8'
    },
    {
      id: 20,
      category: 'Reception',
      src: 'https://weddingshoot.in/wp-content/uploads/2022/02/IMG_5122.webp',
      couple: 'Rahul & Athiya',
      location: 'Khandala Hills Estate',
      type: 'Mist-Covered Banquet',
      aspect: 'aspect-[3/4]',
      offset: 'md:-translate-y-10'
    },
    {
      id: 21,
      category: 'Mehendi',
      src: 'https://weddingshoot.in/wp-content/uploads/bengali-wedding-shoot.webp',
      couple: 'Abhishek & Aishwarya',
      location: 'Jalsa Gardens Mumbai',
      type: 'Earthy Hennah Folk',
      aspect: 'aspect-[2/3]',
      offset: 'md:translate-y-6'
    },
    {
      id: 22,
      category: 'Reception',
      src: 'https://weddingshoot.in/wp-content/uploads/2021/06/IMG_2484.jpg',
      couple: 'Saif & Kareena',
      location: 'Taj Mahal Hotel Delhi',
      type: 'Regal Sherwani Reception',
      aspect: 'aspect-[16/10]',
      offset: 'md:col-span-2 md:-translate-y-8'
    },
    {
      id: 23,
      category: 'Destination',
      src: 'https://weddingshoot.in/wp-content/uploads/2022/02/0E1A9633.webp',
      couple: 'Nick & Priyanka',
      location: 'Umaid Bhawan Palace',
      type: 'Grand Rajputana Vows',
      aspect: 'aspect-[3/4]',
      offset: 'md:translate-y-12'
    },
    {
      id: 24,
      category: 'Haldi',
      src: 'https://weddingshoot.in/wp-content/uploads/DSC08274.webp',
      couple: 'Harbhajan & Geeta',
      location: 'Jalandhar Gardens',
      type: 'Traditional Folk Turmeric',
      aspect: 'aspect-[4/5]',
      offset: 'md:-translate-y-4'
    },
    {
      id: 25,
      category: 'Pre-Wedding',
      src: 'https://weddingshoot.in/wp-content/uploads/DSC07699.webp',
      couple: 'Kapil & Ginni',
      location: 'Amritsar Legacy Palace',
      type: 'Vintage Royal Courtyard',
      aspect: 'aspect-[3/2]',
      offset: 'md:col-span-2 md:translate-y-10'
    }
  ];

  // Process timeline details
  const processSteps = [
    {
      number: "01",
      title: "Discovery Call",
      description: "We align on your aesthetic vision, timeline mechanics, and curated lookbook briefs."
    },
    {
      number: "02",
      title: "Planning Consultation",
      description: "Direct location scoutings, lighting maps, and synchronized team setup blueprints."
    },
    {
      number: "03",
      title: "Wedding Coverage",
      description: "Unobtrusive, multi-angle coverage prioritizing real, unposed heritage frames."
    },
    {
      number: "04",
      title: "Editing & Curation",
      description: "Individual fine-art retouching and proprietary custom color-grading palettes."
    },
    {
      number: "05",
      title: "Gallery Delivery",
      description: "Launch of online secure galleries and delivery of bespoke handcrafted print books."
    }
  ];


  return (
    <main className="w-full min-h-screen bg-[#F8F4EF] font-sans text-[#242220] overflow-x-hidden selection:bg-[#B76E5D] selection:text-[#F8F4EF]">
      
      {/* UTILITY STRIP */}
      <div className="w-full bg-[#1B1A18] text-[#F8F4EF] text-[10px] tracking-[0.25em] font-medium py-3 px-8 flex flex-col md:flex-row justify-between items-center gap-2 z-40 border-b border-[#F8F4EF]/10">
        <div className="flex gap-6">
          <a href="http://bit.ly/amandigitalphotography" target="_blank" rel="noopener noreferrer" className="hover:text-[#B76E5D] transition-colors duration-300">FACEBOOK</a>
          <a href="http://bit.ly/weddingshoot1" target="_blank" rel="noopener noreferrer" className="hover:text-[#B76E5D] transition-colors duration-300">INSTAGRAM</a>
          <a href="https://www.youtube.com/channel/UC9IWnICeJGHk0gvQgQ4PXWQ" target="_blank" rel="noopener noreferrer" className="hover:text-[#B76E5D] transition-colors duration-300">YOUTUBE</a>
        </div>
        <div className="flex gap-6">
          <a href="mailto:amanstudio78@gmail.com" className="hover:text-[#B76E5D] transition-colors duration-300">EMAIL: AMANSTUDIO78@GMAIL.COM</a>
          <a href="tel:8700609950" className="hover:text-[#B76E5D] transition-colors duration-300">CALL: +91 8700609950</a>
        </div>
      </div>

      {/* HEADER NAVIGATION */}
      <header className="w-full bg-[#F8F4EF]/95 backdrop-blur-md sticky top-0 z-50 border-b border-[#242220]/5 px-8 md:px-12 py-6 flex justify-between items-center">
        <div className="font-serif text-2xl md:text-3xl font-black tracking-tight text-[#242220] hover:text-[#B76E5D] transition-colors duration-300 cursor-pointer">
          W.S.S.
        </div>
        <nav className="flex gap-6 md:gap-8 uppercase text-[10px] md:text-[11px] tracking-[0.2em] font-semibold text-[#242220]">
          <a href="#portfolio" className="hover:text-[#B76E5D] transition-colors duration-300">Portfolio</a>
          <a href="#featured" className="hover:text-[#B76E5D] transition-colors duration-300">Stories</a>
          <a href="#services" className="hover:text-[#B76E5D] transition-colors duration-300">Studio</a>
          <a href="#contact" className="hover:text-[#B76E5D] transition-colors duration-300">Availability</a>
        </nav>
      </header>

      {/* SECTION 1: THE SPLIT-SCREEN HERO CANVAS */}
      <section className="relative min-h-[calc(100vh-80px)] w-full grid grid-cols-1 lg:grid-cols-12 items-stretch overflow-hidden">
        {/* Left Side typography */}
        <div className="lg:col-span-6 bg-[#F8F4EF] flex flex-col justify-between p-8 md:p-16 lg:p-20 relative z-10">
          
          <div className="my-auto max-w-xl relative">
            {/* Elegant Background Traditional Mandala/Sunburst SVG */}
            <svg viewBox="0 0 100 100" className="absolute -top-20 -left-20 w-80 h-80 pointer-events-none fill-none stroke-current opacity-[0.12] text-[#B76E5D] select-none z-0 animate-[spin_240s_linear_infinite]">
              <circle cx="50" cy="50" r="45" strokeWidth="0.5" strokeDasharray="1 1" />
              <circle cx="50" cy="50" r="35" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="25" strokeWidth="0.75" />
              <path d="M50 5 L50 95 M5 50 L95 50 M18.18 18.18 L81.82 81.82 M18.18 81.82 L81.82 18.18" strokeWidth="0.3" />
              <path d="M50 5 L47 15 L50 20 L53 15 Z" fill="currentColor" opacity="0.3" />
              <circle cx="50" cy="50" r="4" strokeWidth="1" />
            </svg>

            <div className="relative z-10">
              <span className="block font-sans tracking-[0.25em] text-[11px] uppercase mb-6 text-[#B76E5D] font-bold">
                Luxury Wedding Photography Studio
              </span>
              <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.75rem] leading-[1.05] mb-8 text-[#242220] font-bold">
                Capturing Wedding Stories That Feel <span className="italic font-medium text-[#B76E5D]">Timeless.</span>
              </h1>
              <p className="font-sans text-base md:text-[1.125rem] leading-relaxed text-[#242220]/80 mb-10 font-light max-w-lg">
                Every smile, every tear, every celebration deserves to be remembered with elegance and authenticity. We create wedding imagery that families will cherish for generations.
              </p>
              
              <div className="flex flex-wrap gap-4 mb-12">
                <a 
                  href="#contact" 
                  className="bg-[#B76E5D] text-[#F8F4EF] uppercase text-xs tracking-[0.25em] font-bold px-10 py-5 hover:bg-[#1B1A18] hover:text-[#F8F4EF] transition-all duration-300 shadow-lg"
                >
                  Check Availability
                </a>
                <a 
                  href="#portfolio" 
                  className="border border-[#242220]/30 text-[#242220] uppercase text-xs tracking-[0.25em] font-bold px-10 py-5 hover:bg-[#242220] hover:text-[#F8F4EF] transition-all duration-300"
                >
                  View Wedding Stories
                </a>
              </div>

              {/* Trust Row */}
              <div className="pt-8 border-t border-[#242220]/10 grid grid-cols-2 md:grid-cols-4 gap-6 text-[10px] tracking-[0.2em] font-bold text-[#242220]/60 uppercase">
                <div>
                  <span className="block text-lg font-serif text-[#B76E5D] mb-1">★★★★★ 4.9</span>
                  Google Rating
                </div>
                <div>
                  <span className="block text-lg font-serif text-[#B76E5D] mb-1">500+</span>
                  Weddings Shot
                </div>
                <div>
                  <span className="block text-lg font-serif text-[#B76E5D] mb-1">15+ Years</span>
                  In Excellence
                </div>
                <div>
                  <span className="block text-lg font-serif text-[#B76E5D] mb-1">98%</span>
                  Client Referrals
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Right Side Immersive Image with zoom effect */}
        <div className="lg:col-span-6 relative overflow-hidden h-[60vh] lg:h-auto bg-[#EFE7DF] group">
          <img 
            src="https://weddingshoot.in/wp-content/uploads/DSC07699.webp" 
            alt="Cinematic Wedding Couple Portrait" 
            fetchpriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center scale-100 group-hover:scale-[1.03] transition-transform duration-[4s] ease-out z-0"
          />
          <div className="absolute inset-0 bg-[#1B1A18]/5 group-hover:bg-[#1B1A18]/0 transition-colors duration-1000 z-10 pointer-events-none"></div>
        </div>
      </section>

      {/* SECTION 2: TRUST METRIC CARDS */}
      <section className="w-full bg-[#EFE7DF] px-8 lg:px-24 py-24 border-b border-[#242220]/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B76E5D] block font-bold mb-4">THE BENCHMARK</span>
            <h2 className="font-serif text-3xl md:text-5xl text-[#242220] font-bold">Uncompromised Studio Credentials</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { num: "500+", title: "Weddings Captured", desc: "Across diverse cultures" },
              { num: "15+", title: "Years of Experience", desc: "Pioneering wedding visuals" },
              { num: "4.9★", title: "Google Rating", desc: "Backed by 100+ clients" },
              { num: "98%", title: "Referral-Based", desc: "Driven entirely by word of mouth" },
              { num: "100%", title: "Transparent Process", desc: "No hidden fees, strict delivery" }
            ].map((card, idx) => (
              <div 
                key={idx} 
                className="bg-[#F8F4EF] border border-[#242220]/5 p-8 flex flex-col justify-between hover:translate-y-[-4px] transition-transform duration-500 hover:shadow-lg group"
              >
                <span className="font-serif text-4xl lg:text-5xl text-[#B76E5D] font-bold block mb-4 group-hover:scale-105 transition-transform duration-300">
                  {card.num}
                </span>
                <div>
                  <h4 className="font-sans text-xs tracking-widest uppercase text-[#242220] font-bold mb-2">{card.title}</h4>
                  <p className="font-sans text-[13px] leading-relaxed text-[#242220]/60 font-light">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12 text-[10px] tracking-widest uppercase font-bold text-[#B76E5D]">
            [ COMMISSIONED ALL OVER INDIA & INTERNATIONAL DESTINATIONS ]
          </div>
        </div>
      </section>

      {/* SECTION 3: FEATURED WEDDING STORIES */}
      <section id="featured" className="w-full bg-[#F8F4EF] px-8 lg:px-24 py-36 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-20">
            <div>
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B76E5D] block font-bold mb-4">THE STORYTELLING GALLERY</span>
              <h2 className="font-serif text-4xl lg:text-6xl text-[#242220] font-bold leading-tight">Featured Love Stories</h2>
            </div>
            <p className="font-sans text-base leading-relaxed text-[#242220]/75 max-w-sm font-light">
              Bespoke portfolios detailing couples, heritage locations, and the unedited human connections behind their celebrations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 items-start">
            {[
              {
                couple: "Aarav & Simran",
                loc: "Udaipur Palace Wedding",
                summary: "An opulent palace union showcasing royal Rajasthani setups, candid sunset courtyard vows, and dramatic architectural frames.",
                img: "https://weddingshoot.in/wp-content/uploads/IMG_8164.webp"
              },
              {
                couple: "Rohan & Priya",
                loc: "Goa Beach Wedding",
                summary: "A modern coastal gathering captured entirely in soft warm light, documenting emotional seaside ceremonies and raw outdoor dances.",
                img: "https://weddingshoot.in/wp-content/uploads/X6A2343_2.webp"
              },
              {
                couple: "Karan & Ananya",
                loc: "Jaipur Royal Wedding",
                summary: "A timeless heritage affair detailed across multiple legacy spaces, focusing on intricate gold details and unscripted family tears.",
                img: "https://weddingshoot.in/wp-content/uploads/DR7A8971_2.webp"
              }
            ].map((story, idx) => (
              <div key={idx} className="group cursor-pointer flex flex-col gap-6">
                <div className="w-full aspect-[4/5] overflow-hidden bg-[#EFE7DF] relative border border-[#242220]/10 shadow-md">
                  <img 
                    src={story.img} 
                    alt={story.couple} 
                    loading="lazy"
                    className="w-full h-full object-cover scale-100 group-hover:scale-105 transition-transform duration-[1.5s] ease-out"
                  />
                  <div className="absolute inset-0 bg-[#1B1A18]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex items-center justify-center">
                    <span className="text-[#F8F4EF] font-sans text-xs uppercase tracking-[0.3em] font-bold border-b border-[#F8F4EF] pb-2">VIEW LOVE STORY</span>
                  </div>
                </div>
                <div>
                  <span className="font-sans text-[10px] tracking-[0.25em] text-[#B76E5D] uppercase font-bold block mb-1">{story.loc}</span>
                  <h3 className="font-serif text-2xl text-[#242220] font-bold mb-3">{story.couple}</h3>
                  <p className="font-sans text-sm leading-relaxed text-[#242220]/70 font-light mb-4">{story.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: CURATED GALLERY */}
      <section id="portfolio" className="w-full bg-[#F8F4EF] py-36 px-8 lg:px-24 border-t border-[#242220]/10">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center mb-16">
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B76E5D] block font-bold mb-4">THE CURATED ARCHIVES</span>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#242220] font-bold">Selected Portfolios</h2>
          </div>

          {/* CSS Columns Masonry */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 lg:gap-10 [column-fill:_balance]">
            {portfolioItems.map((item) => (
              <div 
                key={item.id}
                className="break-inside-avoid mb-10 flex flex-col group cursor-pointer animate-fade-in"
                onMouseEnter={() => setHoveredPortfolioItem(item.id)}
                onMouseLeave={() => setHoveredPortfolioItem(null)}
              >
                <div className={`w-full ${item.aspect} overflow-hidden bg-[#EFE7DF] relative border border-[#242220]/10 shadow-md transition-all duration-500 group-hover:shadow-xl group-hover:border-[#B76E5D]/30`}>
                  <img 
                    src={item.src} 
                    alt={item.couple} 
                    loading="lazy"
                    className="w-full h-full object-cover scale-100 group-hover:scale-[1.03] transition-transform duration-[1.5s] ease-out"
                  />
                  {/* Glassmorphism Hover Reveal Card Details */}
                  <div className={`absolute inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity duration-500 flex flex-col justify-end p-6 md:p-8 ${
                    hoveredPortfolioItem === item.id ? 'opacity-100' : 'opacity-0'
                  }`}>
                    <span className="text-[#B76E5D] font-sans text-[9px] tracking-widest uppercase font-bold mb-2">
                      {item.category} / {item.type}
                    </span>
                    <h3 className="text-[#F8F4EF] font-serif text-xl md:text-2xl font-bold mb-1">{item.couple}</h3>
                    <p className="text-[#F8F4EF]/80 font-sans text-xs tracking-wider uppercase">{item.location}</p>
                  </div>
                </div>

                {/* Editorial Text Strip Below Image (Always Visible) */}
                <div className="mt-4 px-2 flex justify-between items-start">
                  <div>
                    <h4 className="font-serif text-lg md:text-xl text-[#242220] font-bold group-hover:text-[#B76E5D] transition-colors duration-300">
                      {item.couple}
                    </h4>
                    <p className="font-sans text-[10px] tracking-[0.15em] text-[#242220]/50 uppercase mt-1.5 font-semibold">
                      {item.location}
                    </p>
                  </div>
                  <span className="font-sans text-[9px] tracking-[0.15em] text-[#B76E5D] uppercase border border-[#B76E5D]/30 px-2.5 py-1 font-bold rounded-sm group-hover:bg-[#B76E5D] group-hover:text-[#F8F4EF] transition-all duration-300">
                    {item.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 5: BRAND STORY SECTION */}
      <section className="w-full bg-[#EFE7DF] py-36 px-8 lg:px-24 overflow-hidden border-b border-[#242220]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          {/* Left: Headline & Content */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B76E5D] block font-bold mb-6">OUR PHILOSOPHY</span>
            <h2 className="font-serif text-4xl lg:text-6xl text-[#242220] font-bold leading-[1.15] mb-8">
              We Build Relationships, <span className="italic font-medium text-[#B76E5D]">Not Just Galleries.</span>
            </h2>
            <p className="font-sans text-base md:text-[1.125rem] leading-relaxed text-[#242220]/85 mb-8 font-light">
              Wedding photography at the luxury tier is not merely about staging perfect frames. It is about understanding the delicate family dynamics, syncing with the rhythm of raw reactions, and preserving real emotions without intrusion.
            </p>
            <p className="font-sans text-base leading-relaxed text-[#242220]/80 mb-10 font-light italic">
              "We bypass standard checklists to focus on the fleeting instances—the micro-interactions, the quiet sighs, and the unprompted laughter that document your lineage's true legacy."
            </p>
            <div>
              <a href="#contact" className="inline-block font-sans text-xs tracking-[0.25em] uppercase text-[#242220] border-b-2 border-[#242220] pb-2 hover:text-[#B76E5D] hover:border-[#B76E5D] transition-colors duration-500 font-bold">
                COMMISSION OUR VISION [ &rarr; ]
              </a>
            </div>
          </div>

          {/* Right: Immersive Editorial Image */}
          <div className="lg:col-span-6 relative w-full flex justify-end">
            <div className="w-full md:w-[85%] aspect-[3/4] overflow-hidden bg-[#F8F4EF] relative shadow-2xl border-4 border-[#F8F4EF]">
              <img 
                src="https://weddingshoot.in/wp-content/uploads/IMG_8897_2.webp" 
                alt="Brand Story Couple Frame" 
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: SERVICES REDESIGN */}
      <section id="services" className="w-full bg-[#F8F4EF] py-36 px-8 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B76E5D] block font-bold mb-4">THE EXPERTISE</span>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#242220] font-bold">Luxury Studio Offerings</h2>
            <div className="w-16 h-[1px] bg-[#242220]/30 mt-4 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {[
              {
                title: "Wedding Photography",
                desc: "High-end visual documentation of traditional celebrations, mapping legacy spaces and emotional reactions.",
                deliver: ["Dual Principal Photographers", "High-Resolution Digital Vault", "HAND-RETRIEVED RAW FILES ON DEMAND"],
                img: "https://weddingshoot.in/wp-content/uploads/Wedding-Shoot-JPG.jpg"
              },
              {
                title: "Candid Photography",
                desc: "Unobtrusive documentation capturing unscripted highlights and real human connections in natural light.",
                deliver: ["Candid Specialists", "Color-Corrected Heritage Tone Gradients", "Private Client Selection Portals"],
                img: "https://weddingshoot.in/wp-content/uploads/N3A0314.webp"
              },
              {
                title: "Cinematic Wedding Films",
                desc: "Moving pictures engineered with state-of-the-art cinematic tools, matching high-end movie grades.",
                deliver: ["Steadicam & Drone Aerial Teams", "Bespoke Orchestrated Soundtracks", "Cinematic Trailer & Feature Movie"],
                img: "https://weddingshoot.in/wp-content/uploads/bengali-wedding-shoot.webp"
              },
              {
                title: "Pre-Wedding Shoots",
                desc: "Curated editorial engagements mapped in wild architectural sites or natural landscape vistas.",
                deliver: ["Custom Moodboarding Sessions", "Concept & Wardrobe Consulting", "Curated Cinematic Teasers"],
                img: "https://weddingshoot.in/wp-content/uploads/2022/02/7Q8A1025.webp"
              },
              {
                title: "Destination Weddings",
                desc: "Global travel assignments covering majestic palace venues, royal desert horizons, or luxury coastal properties.",
                deliver: ["Pre-Wedding Venue Light Scoutings", "Full-Season Coverage Blueprint", "Multi-Language Media Support Teams"],
                img: "https://weddingshoot.in/wp-content/uploads/2022/02/IMG_5122.webp"
              },
              {
                title: "Luxury Wedding Albums",
                desc: "Fine-art printing and physical binding of premium heirloom books, handcrafted with top-tier materials.",
                deliver: ["Bespoke Leather/Silk Bound Coverings", "Premium Archival Matte Paper Prints", "Handcrafted Protective Presentation Case"],
                img: "https://weddingshoot.in/wp-content/uploads/DR7A9274.webp"
              }
            ].map((service, idx) => (
              <div 
                key={idx}
                className="bg-[#EFE7DF]/40 border border-[#242220]/5 p-8 flex flex-col justify-between hover:bg-[#EFE7DF] transition-all duration-500 hover:shadow-xl group min-h-[520px]"
                onMouseEnter={() => setHoveredServiceCard(idx)}
                onMouseLeave={() => setHoveredServiceCard(null)}
              >
                <div>
                  <div className="w-full aspect-[16/10] overflow-hidden bg-[#EFE7DF] border border-[#242220]/10 mb-8 relative">
                    <img 
                      src={service.img} 
                      alt={service.title} 
                      loading="lazy"
                      className={`w-full h-full object-cover transition-transform duration-[1.5s] ease-out ${
                        hoveredServiceCard === idx ? 'scale-105' : 'scale-100'
                      }`}
                    />
                  </div>
                  <h3 className="font-serif text-2xl text-[#242220] font-bold mb-4">{service.title}</h3>
                  <p className="font-sans text-sm leading-relaxed text-[#242220]/75 font-light mb-6">{service.desc}</p>
                </div>
                <div>
                  <div className="border-t border-[#242220]/10 pt-4 mb-6">
                    <span className="font-sans text-[9px] tracking-widest uppercase text-[#B76E5D] font-bold block mb-2">DELIVERABLES:</span>
                    <ul className="flex flex-col gap-1 text-[11px] text-[#242220]/70 font-semibold uppercase">
                      {service.deliver.map((item, idy) => (
                        <li key={idy}>• {item}</li>
                      ))}
                    </ul>
                  </div>
                  <a href="#contact" className="inline-block font-sans text-xs tracking-wider uppercase text-[#B76E5D] font-bold group-hover:translate-x-2 transition-transform duration-300">
                    Learn More [ &rarr; ]
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: WHY CHOOSE US */}
      <section className="w-full bg-[#EFE7DF]/50 py-36 px-8 lg:px-24 border-t border-[#242220]/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B76E5D] block font-bold mb-4">THE SUPERIORITY</span>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#242220] font-bold">Why Couples Trust WeddingShoot</h2>
            <div className="w-16 h-[1px] bg-[#242220]/30 mt-4 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Personalized Experience", desc: "Bespoke digital moodboards, custom schedules, and tailored shoot guides matching your profile." },
              { title: "Fast Delivery Guarantee", desc: "Raw selection portals within 7 days, complete processed archives delivered under 60 days." },
              { title: "Dedicated Creative Team", desc: "Elite team of principal shooters and directors. No third-party outsourcing." },
              { title: "Premium Color Editing", desc: "Color corrections styled with custom aesthetic tone gradients matching premium lookbooks." },
              { title: "Destination Coverage", desc: "Full travel readiness, venue scouts, and custom setups for palaces and beach fronts." },
              { title: "15+ Years Expertise", desc: "Handling complex traditional logistics and diverse lighting maps smoothly." }
            ].map((prop, idx) => (
              <div 
                key={idx}
                className="bg-[#F8F4EF] border border-[#242220]/5 p-8 hover:translate-y-[-4px] hover:shadow-lg transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif text-3xl text-[#B76E5D] font-bold block mb-4">0{idx + 1}</span>
                  <h3 className="font-serif text-xl text-[#242220] font-bold mb-3">{prop.title}</h3>
                  <p className="font-sans text-sm leading-relaxed text-[#242220]/70 font-light">{prop.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: THE HEIRLOOM CAROUSEL (TESTIMONIAL REDESIGN - DARK THEME) */}
      <section className="relative w-full min-h-screen bg-[#1B1A18] text-[#F8F4EF] flex flex-col justify-center py-32 px-8 lg:px-24 overflow-hidden border-y border-[#F8F4EF]/10">
        
        {/* Background Film-Negative Strip with mix-blend-screen for dark BG */}
        <div className="absolute inset-y-0 right-0 w-full lg:w-[50%] opacity-20 mix-blend-screen flex gap-6 items-center pointer-events-none z-0">
          {slides.map((slide, idx) => (
            <div 
              key={idx} 
              className={`h-[70vh] aspect-[2/3] bg-[#1B1A18] border-[12px] border-double border-[#F8F4EF] flex-shrink-0 transition-all duration-1000 shadow-2xl ${
                idx === activeSlide ? 'scale-105 opacity-100' : 'scale-90 opacity-30'
              }`}
            >
              <img src={slide.image} alt="Film strip frame" loading="lazy" className="w-full h-full object-cover grayscale" />
            </div>
          ))}
        </div>

        {/* Testimonial Quote Block - Dark Luxury Glassmorphism */}
        <div className="relative z-10 max-w-4xl text-left bg-[#1B1A18]/90 backdrop-blur-md p-8 md:p-16 border border-[#F8F4EF]/20 shadow-2xl max-w-3xl overflow-hidden">
          {/* Traditional Paisley Motif Background SVG */}
          <svg viewBox="0 0 80 100" className="absolute -bottom-6 -right-6 w-48 h-60 pointer-events-none fill-none stroke-current opacity-[0.12] text-[#B76E5D] select-none z-0">
            <path d="M40 90 C10 90 5 60 5 45 C5 20 25 10 40 5 C55 10 75 20 75 45 C75 60 70 90 40 90 Z" strokeWidth="0.5" />
            <path d="M40 80 C20 80 15 55 15 45 C15 30 30 20 40 15 C50 20 65 30 65 45 C65 55 60 80 40 80 Z" strokeWidth="0.3" strokeDasharray="1 1" />
            <path d="M40 15 C40 15 35 30 40 45 C45 30 40 15 40 15 Z" strokeWidth="0.25" fill="currentColor" fillOpacity="0.05" />
          </svg>

          <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B76E5D] mb-6 block font-bold relative z-10">CHAPTERS OF TRUST</span>
          <div className="min-h-[220px] flex items-center relative z-10">
            <h2 className="font-serif italic text-2xl md:text-4xl lg:text-[2.5rem] leading-[1.3] text-[#F8F4EF] mb-8 font-medium">
              {slides[activeSlide].quote}
            </h2>
          </div>
          <p className="font-sans text-xs tracking-[0.25em] uppercase text-[#F8F4EF]/85 mb-2 font-semibold relative z-10">
            {slides[activeSlide].author}
          </p>
          <span className="block font-sans text-[9px] tracking-widest text-[#B76E5D] uppercase mb-12 relative z-10">
            [ {slides[activeSlide].location} ]
          </span>

          <div className="flex gap-4 md:gap-8 items-center border-t border-[#F8F4EF]/20 pt-8 max-w-md flex-wrap relative z-10">
            {slides.map((slide, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveSlide(idx)}
                className={`font-sans text-[10px] tracking-[0.2em] uppercase px-4 py-2 border transition-all duration-500 font-bold ${
                  idx === activeSlide 
                    ? 'bg-[#F8F4EF] text-[#1B1A18] border-[#F8F4EF] shadow-lg' 
                    : 'text-[#F8F4EF]/60 border-transparent hover:text-[#F8F4EF] hover:border-[#F8F4EF]/25'
                }`}
              >
                [ 0{idx + 1} / {idx === 0 ? 'DEVIKA' : idx === 1 ? 'ANANYA' : 'PRIYA'} ]
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: GOOGLE REVIEW STANDALONE TRUST */}
      <section className="w-full bg-[#F8F4EF] py-20 px-8 border-b border-[#242220]/10">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B76E5D] block font-bold mb-4">REVIEWS ENGINE</span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#242220] font-bold mb-6">4.9★ Rating On Google</h2>
          <p className="font-sans text-base leading-relaxed text-[#242220]/75 mb-8 max-w-xl font-light">
            Loved and trusted by over 100+ couples globally. Google review highlights cite our transparency, unprompted candids, and professional dedication.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-10 font-sans text-xs tracking-widest uppercase font-bold text-[#242220]/60">
            <span>[ 100+ VERIFIED FIVE-STAR RATINGS ]</span>
            <span className="w-[1px] h-6 bg-[#242220]/20 hidden sm:block"></span>
            <span>[ GOLD MEDAL SERVICE AWARDS ]</span>
          </div>
        </div>
      </section>

      {/* SECTION 10: DESTINATION WEDDINGS GRID */}
      <section className="w-full bg-[#F8F4EF] py-36 px-8 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B76E5D] block font-bold mb-4">AVAILABLE NATIONWIDE</span>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#242220] font-bold">Featured Destination Coordinates</h2>
            <div className="w-16 h-[1px] bg-[#242220]/30 mt-4 mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Jaipur", img: "https://weddingshoot.in/wp-content/uploads/IMG_1046-1.webp" },
              { name: "Udaipur", img: "https://weddingshoot.in/wp-content/uploads/IMG_8164.webp" },
              { name: "Goa", img: "https://weddingshoot.in/wp-content/uploads/IMG_1992-1.webp" },
              { name: "Kerala", img: "https://weddingshoot.in/wp-content/uploads/IMG_2494-2.webp" },
              { name: "Rishikesh", img: "https://weddingshoot.in/wp-content/uploads/7Q8A2114-1.webp" },
              { name: "Dubai", img: "https://weddingshoot.in/wp-content/uploads/IMG_2494-3.webp" },
              { name: "Thailand", img: "https://weddingshoot.in/wp-content/uploads/2021/06/IMG_2484.jpg" },
              { name: "Bali", img: "https://weddingshoot.in/wp-content/uploads/DSC08274.webp" }
            ].map((dest, idx) => (
              <div 
                key={idx}
                className="relative aspect-[3/4] overflow-hidden bg-[#EFE7DF] border border-[#242220]/10 shadow-sm group cursor-pointer"
                onMouseEnter={() => setHoveredDestinationCard(idx)}
                onMouseLeave={() => setHoveredDestinationCard(null)}
              >
                <img 
                  src={dest.img} 
                  alt={dest.name} 
                  loading="lazy"
                  className={`w-full h-full object-cover grayscale transition-transform duration-1000 ${
                    hoveredDestinationCard === idx ? 'scale-105 rotate-1 filter-none' : 'scale-100'
                  }`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1B1A18]/70 via-transparent to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-[#F8F4EF] font-serif text-xl md:text-2xl font-bold">{dest.name}</h3>
                  <span className="text-[#B76E5D] font-sans text-[8px] tracking-widest uppercase font-bold mt-1">AVAILABLE TO BOOK</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 11: UPGRADED 5-STEP TIMELINE PROCESS */}
      <section className="w-full bg-[#F8F4EF] py-36 px-8 lg:px-24 border-t border-[#242220]/10 relative overflow-hidden">
        {/* Running Scroll Vine Pattern Background SVG */}
        <svg viewBox="0 0 600 80" className="absolute top-[28px] left-0 right-0 w-full h-16 pointer-events-none fill-none stroke-current opacity-[0.12] text-[#B76E5D] select-none z-0">
          <path d="M0 40 C50 20 100 60 150 40 C200 20 250 60 300 40 C350 20 400 60 450 40 C500 20 550 60 600 40" strokeWidth="0.5" strokeDasharray="3 3" />
        </svg>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
            <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B76E5D] block font-bold mb-4">THE METHODOLOGY</span>
            <h2 className="font-serif text-4xl lg:text-5xl text-[#242220] font-bold">Curated Journey Timeline</h2>
          </div>
          
          <div className="relative flex flex-col lg:flex-row justify-between gap-12 lg:gap-8 items-stretch">
            <div className="absolute top-[28px] left-[28px] lg:left-0 right-0 h-[1px] bg-[#242220]/15 hidden lg:block z-0"></div>
            <div className="absolute top-0 bottom-0 left-[28px] w-[1px] bg-[#242220]/15 block lg:hidden z-0"></div>

            {processSteps.map((step, idx) => (
              <div 
                key={idx}
                className="flex flex-col lg:items-start relative z-10 group cursor-pointer lg:w-1/5"
                onMouseEnter={() => setActiveProcessStep(idx)}
                onMouseLeave={() => setActiveProcessStep(null)}
              >
                <div className="flex items-center gap-6 lg:flex-col lg:items-start lg:gap-0">
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center font-sans text-sm font-bold border-2 transition-all duration-500 z-10 ${
                    activeProcessStep === idx 
                      ? 'bg-[#B76E5D] border-[#B76E5D] text-[#F8F4EF] scale-110 shadow-lg' 
                      : 'bg-[#F8F4EF] border-[#242220]/30 text-[#242220]/60'
                  }`}>
                    {step.number}
                  </div>
                  <h3 className={`font-serif text-xl mt-0 lg:mt-8 font-bold transition-colors duration-500 ${
                    activeProcessStep === idx ? 'text-[#B76E5D]' : 'text-[#242220]'
                  }`}>
                    {step.title}
                  </h3>
                </div>
                
                <div className={`mt-4 pl-20 lg:pl-0 transition-all duration-500 ease-out ${
                  activeProcessStep === idx 
                    ? 'opacity-100 translate-y-0 text-[#242220]' 
                    : 'opacity-40 -translate-y-1 text-[#242220]/60'
                }`}>
                  <p className="font-sans text-[13px] leading-relaxed max-w-xs font-light">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: SIGNATURE CINEMATIC SECTION (FULL-WIDTH DRAMATIC PAUSE) */}
      <section className="relative w-full py-52 bg-[#1B1A18] text-[#F8F4EF] flex flex-col items-center justify-center overflow-hidden border-y border-[#F8F4EF]/10">
        
        {/* Full screen cinematic backdrop with overlay */}
        <div className="absolute inset-0 bg-[#1B1A18]/65 mix-blend-multiply z-10"></div>
        <img 
          src="https://weddingshoot.in/wp-content/uploads/X6A2343_2.webp" 
          alt="Cinematic Signature Canvas" 
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center scale-100 hover:scale-[1.04] transition-transform duration-[8s] ease-out z-0 filter brightness-[0.45] sepia-[0.1]"
        />

        <div className="relative z-20 max-w-4xl text-center px-8 flex flex-col items-center">
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B76E5D] font-bold mb-6 block">SIGNATURE VISION</span>
          <h2 className="font-serif italic text-3xl md:text-5xl lg:text-[4rem] mb-8 max-w-3xl leading-tight font-light">
            “Moments You'll Relive Forever.”
          </h2>
          <p className="font-sans text-xs md:text-sm tracking-[0.25em] uppercase text-[#F8F4EF]/80 max-w-md border-t border-[#F8F4EF]/20 pt-8 font-bold">
            Photography that becomes more valuable with every passing year.
          </p>
        </div>
      </section>

      {/* SECTION 13: EXCLUSIVITY SCARCITY SECTION */}
      <section className="w-full bg-[#EFE7DF] py-24 px-8 border-b border-[#242220]/10">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B76E5D] block font-bold mb-6">EXCLUSIVE CALENDAR</span>
          <h2 className="font-serif text-3xl md:text-5xl text-[#242220] font-bold mb-6 leading-tight">We Accept Only A Limited Number Of Weddings Each Season.</h2>
          <p className="font-sans text-base leading-relaxed text-[#242220]/75 mb-10 max-w-xl font-light">
            To ensure every couple receives our full creative attention, we intentionally limit the number of weddings we take on each year. This lets us guarantee high-end, bespoke curation.
          </p>
          <a href="#contact" className="bg-[#242220] text-[#F8F4EF] uppercase text-xs tracking-[0.25em] font-bold px-12 py-6 hover:bg-[#B76E5D] hover:text-[#F8F4EF] transition-all duration-300 shadow-2xl">
            Check Availability
          </a>
        </div>
      </section>

      {/* SECTION 14: THE ATELIER CONTACT INQUIRY SECTION (FORM OVERHAUL) */}
      <section id="contact" className="w-full bg-[#F8F4EF] py-36 lg:py-48 px-8 lg:px-24 border-t border-[#242220]/10 relative overflow-hidden">
        
        {/* Minimalist Heritage Sunburst / Mandap Symmetry Top-view SVG */}
        <svg viewBox="0 0 120 120" className="absolute -bottom-16 -right-16 w-96 h-96 pointer-events-none fill-none stroke-[#B76E5D] opacity-15 select-none z-0">
          <rect x="10" y="10" width="100" height="100" strokeWidth="0.5" transform="rotate(45 60 60)" />
          <rect x="20" y="20" width="80" height="80" strokeWidth="0.3" />
          <circle cx="60" cy="60" r="45" strokeWidth="0.5" />
          <circle cx="60" cy="60" r="35" strokeWidth="0.3" strokeDasharray="3 3" />
          <polygon points="60,15 70,35 95,35 80,55 95,75 70,75 60,95 50,75 25,75 40,55 25,35 50,35" strokeWidth="0.25" />
          <circle cx="60" cy="60" r="10" strokeWidth="0.5" />
          <line x1="60" y1="0" x2="60" y2="120" strokeWidth="0.25" />
          <line x1="0" y1="60" x2="120" y2="60" strokeWidth="0.25" />
        </svg>

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20 lg:gap-32 items-start relative z-10">
          
          {/* Left Side (40%) Coordinates */}
          <div className="w-full lg:w-[40%] flex flex-col justify-between min-h-[500px]">
            <div>
              <span className="font-sans text-[10px] tracking-[0.3em] uppercase text-[#B76E5D] mb-6 block font-bold">RESERVATIONS</span>
              <h2 className="font-serif text-4xl lg:text-6xl text-[#242220] mb-8 leading-tight font-black">Commission Our Vision.</h2>
              <p className="font-sans text-sm md:text-base leading-relaxed text-[#242220]/80 border-l-2 border-[#B76E5D] pl-6 py-2 font-light mb-12">
                Due to our commitment to direct involvement and uncompromised post-production craftsmanship, our calendar is capped at a strictly limited number of luxury weddings each seasonal cycle.
              </p>
            </div>

            <div className="flex flex-col gap-6 font-sans text-xs tracking-widest uppercase font-bold text-[#242220]/80">
              <div>
                <span className="block text-[9px] text-[#B76E5D] mb-1 font-bold">STUDIO COORDINATES:</span>
                Shop no. 14, Palam Vihar Rd, block C 2, Ashok Vihar Phase II, Gurugram, Haryana
              </div>
              <div>
                <span className="block text-[9px] text-[#B76E5D] mb-1 font-bold">DIRECT CHANNELS:</span>
                <a href="tel:8700609950" className="hover:text-[#B76E5D]">CALL: +91 8700609950</a><br />
                <a href="mailto:amanstudio78@gmail.com" className="hover:text-[#B76E5D]">EMAIL: AMANSTUDIO78@GMAIL.COM</a>
              </div>
              <div className="flex gap-4">
                <a href="https://api.whatsapp.com/send?phone=918700609950" target="_blank" rel="noopener noreferrer" className="text-[#B76E5D] hover:underline">[ WHATSAPP ]</a>
                <a href="http://bit.ly/weddingshoot1" target="_blank" rel="noopener noreferrer" className="text-[#B76E5D] hover:underline">[ INSTAGRAM ]</a>
              </div>
            </div>
          </div>

          {/* Right Side (60%) Luxury Grid Input System */}
          <div className="w-full lg:w-[60%]">
            <form onSubmit={(e) => { e.preventDefault(); alert("Assignment reservation request submitted."); }} className="flex flex-col gap-10">
              
              <div className="flex flex-col gap-8">
                
                {/* Row 1: Full Name */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#242220]/60 font-bold">Your Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Enter name" 
                      className="border-b border-[#242220] focus:border-[#B76E5D] bg-transparent outline-none pb-2 w-full text-lg font-serif placeholder:italic placeholder:font-serif placeholder:text-[#242220]/30 transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#242220]/60 font-bold">Partner's Name</label>
                    <input 
                      type="text" 
                      placeholder="Enter name (Optional)" 
                      className="border-b border-[#242220] focus:border-[#B76E5D] bg-transparent outline-none pb-2 w-full text-lg font-serif placeholder:italic placeholder:font-serif placeholder:text-[#242220]/30 transition-colors"
                    />
                  </div>
                </div>

                {/* Row 2: Wedding Date & Venue Location */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#242220]/60 font-bold">Wedding Date</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Winter 2026 / Spring 2027" 
                      className="border-b border-[#242220] focus:border-[#B76E5D] bg-transparent outline-none pb-2 w-full text-lg font-serif placeholder:italic placeholder:font-serif placeholder:text-[#242220]/30 transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#242220]/60 font-bold">Event Venue / City</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Enter city or venue location" 
                      className="border-b border-[#242220] focus:border-[#B76E5D] bg-transparent outline-none pb-2 w-full text-lg font-serif placeholder:italic placeholder:font-serif placeholder:text-[#242220]/30 transition-colors"
                    />
                  </div>
                </div>

                {/* Row 3: WhatsApp Number & Email Address */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#242220]/60 font-bold">Contact Number (WhatsApp)</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="Enter phone number" 
                      className="border-b border-[#242220] focus:border-[#B76E5D] bg-transparent outline-none pb-2 w-full text-lg font-serif placeholder:italic placeholder:font-serif placeholder:text-[#242220]/30 transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#242220]/60 font-bold">Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="Enter email address" 
                      className="border-b border-[#242220] focus:border-[#B76E5D] bg-transparent outline-none pb-2 w-full text-lg font-serif placeholder:italic placeholder:font-serif placeholder:text-[#242220]/30 transition-colors"
                    />
                  </div>
                </div>

                {/* Row 4: Budget Range */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#242220]/60 font-bold">Estimated Photography Budget (INR)</label>
                  <select 
                    className="border-b border-[#242220] focus:border-[#B76E5D] bg-transparent outline-none pb-2 w-full text-lg font-serif text-[#242220]/80 transition-colors"
                  >
                    <option value="" disabled selected>Select budget scale</option>
                    <option value="under-3" className="bg-[#F8F4EF] text-[#242220]">Under 3 Lakhs</option>
                    <option value="3-5" className="bg-[#F8F4EF] text-[#242220]">3 - 5 Lakhs</option>
                    <option value="5-8" className="bg-[#F8F4EF] text-[#242220]">5 - 8 Lakhs</option>
                    <option value="8-12" className="bg-[#F8F4EF] text-[#242220]">8 - 12 Lakhs</option>
                    <option value="above-12" className="bg-[#F8F4EF] text-[#242220]">Above 12 Lakhs</option>
                  </select>
                </div>

                {/* Row 5: Message */}
                <div className="flex flex-col gap-2">
                  <label className="font-sans text-[10px] tracking-[0.2em] uppercase text-[#242220]/60 font-bold">Your Vision / Message</label>
                  <textarea 
                    rows="4"
                    placeholder="Tell us about your celebration details or visual plans..."
                    className="border-b border-[#242220] focus:border-[#B76E5D] bg-transparent outline-none pb-2 w-full text-lg font-serif placeholder:italic placeholder:font-serif placeholder:text-[#242220]/30 transition-colors resize-none"
                  ></textarea>
                </div>

              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button 
                  type="submit" 
                  className="w-full sm:w-auto bg-[#1B1A18] text-[#F8F4EF] uppercase text-xs tracking-[0.25em] font-bold px-12 py-6 hover:bg-[#B76E5D] hover:text-[#F8F4EF] hover:scale-[1.03] transition-all duration-300 shadow-2xl"
                >
                  SECURE YOUR ASSIGNMENT DATE
                </button>
              </div>

            </form>
          </div>

        </div>
      </section>

      {/* SECTION 15: PRESTIGE STUDIO FOOTER (REDESIGN) */}
      <footer className="w-full bg-[#1B1A18] text-[#F8F4EF] py-24 px-8 lg:px-24 relative overflow-hidden border-t border-[#F8F4EF]/10">
        
        {/* Grand Footer Mandala Crest SVG */}
        <svg viewBox="0 0 150 150" className="absolute bottom-4 right-4 w-[28rem] h-[28rem] pointer-events-none fill-none stroke-current opacity-[0.06] text-[#B76E5D] select-none z-0 animate-[spin_300s_linear_infinite]">
          <circle cx="75" cy="75" r="70" strokeWidth="0.25" strokeDasharray="3 3" />
          <circle cx="75" cy="75" r="55" strokeWidth="0.25" />
          <circle cx="75" cy="75" r="40" strokeWidth="0.5" strokeDasharray="1 1" />
          <polygon points="75,10 82,35 110,20 95,45 130,55 98,68 115,110 82,90 75,140 68,90 35,110 52,68 20,55 55,45 40,20 68,35" strokeWidth="0.25" />
          <circle cx="75" cy="75" r="6" fill="currentColor" />
        </svg>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 justify-between relative z-10">
          
          {/* Brand Story Pillar (5 columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <h4 className="font-serif text-2xl font-bold mb-6 text-[#F8F4EF]">WEDDING SHOOT</h4>
              <p className="font-sans text-sm leading-relaxed text-[#F8F4EF]/65 max-w-md font-light mb-8">
                Est. 2010. Grounded in Gurgaon, serving global destinations with unbending visual artistry and transparent financial clarity from day zero.
              </p>
              <div className="flex gap-4">
                <a href="http://bit.ly/amandigitalphotography" target="_blank" rel="noopener noreferrer" className="hover:text-[#B76E5D] transition-colors duration-300">FB</a>
                <a href="http://bit.ly/weddingshoot1" target="_blank" rel="noopener noreferrer" className="hover:text-[#B76E5D] transition-colors duration-300">IG</a>
                <a href="https://www.youtube.com/channel/UC9IWnICeJGHk0gvQgQ4PXWQ" target="_blank" rel="noopener noreferrer" className="hover:text-[#B76E5D] transition-colors duration-300">YT</a>
              </div>
            </div>
          </div>

          {/* Quick Links (2 columns) */}
          <div className="lg:col-span-2 flex flex-col">
            <h5 className="font-serif text-lg text-[#F8F4EF] mb-6 font-semibold border-b border-[#F8F4EF]/10 pb-2">Quick Links</h5>
            <div className="flex flex-col gap-4 text-[11px] tracking-[0.2em] uppercase font-semibold text-[#F8F4EF]/80">
              <a href="#portfolio" className="hover:text-[#B76E5D] transition-colors duration-300">[ Portfolio ]</a>
              <a href="#featured" className="hover:text-[#B76E5D] transition-colors duration-300">[ Featured Stories ]</a>
              <a href="#services" className="hover:text-[#B76E5D] transition-colors duration-300">[ Studio Services ]</a>
              <a href="#contact" className="hover:text-[#B76E5D] transition-colors duration-300">[ Contact Us ]</a>
            </div>
          </div>

          {/* Useful Links (2 columns) */}
          <div className="lg:col-span-2 flex flex-col">
            <h5 className="font-serif text-lg text-[#F8F4EF] mb-6 font-semibold border-b border-[#F8F4EF]/10 pb-2">Useful Links</h5>
            <div className="flex flex-col gap-4 text-[11px] tracking-[0.2em] uppercase font-semibold text-[#F8F4EF]/80">
              <a href="https://weddingshoot.in/blogs/" className="hover:text-[#B76E5D] transition-colors duration-300">[ Blog Stories ]</a>
              <a href="https://weddingshoot.in/songs-selection/" className="hover:text-[#B76E5D] transition-colors duration-300">[ Song Selector ]</a>
              <a href="https://weddingshoot.in/corporate-photographers/" className="hover:text-[#B76E5D] transition-colors duration-300">[ Corporate ]</a>
              <a href="https://weddingshoot.in/privacy-policy/" className="hover:text-[#B76E5D] transition-colors duration-300">[ Privacy ]</a>
            </div>
          </div>

          {/* Instagram Feed Mockup (3 columns) */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <div>
              <h5 className="font-serif text-lg text-[#F8F4EF] mb-6 font-semibold border-b border-[#F8F4EF]/10 pb-2">Instagram Feed</h5>
              <div className="grid grid-cols-3 gap-2">
                {[
                  "https://weddingshoot.in/wp-content/uploads/IMG_8808_2.webp",
                  "https://weddingshoot.in/wp-content/uploads/New-Project.webp",
                  "https://weddingshoot.in/wp-content/uploads/2023/08/IMG_9506-682x1024.webp",
                  "https://weddingshoot.in/wp-content/uploads/DSC07699.webp",
                  "https://weddingshoot.in/wp-content/uploads/DR7A9274.webp",
                  "https://weddingshoot.in/wp-content/uploads/X6A2343_2.webp"
                ].map((item, idx) => (
                  <a 
                    key={idx} 
                    href="http://bit.ly/weddingshoot1" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="relative aspect-square overflow-hidden bg-[#242220] border border-[#F8F4EF]/10 group"
                  >
                    <img 
                      src={item} 
                      alt="Instagram mockup" 
                      loading="lazy"
                      className="w-full h-full object-cover grayscale group-hover:scale-105 group-hover:filter-none transition-all duration-300" 
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Legal Bottom */}
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-[#F8F4EF]/10 flex flex-col md:flex-row justify-between items-center gap-6 font-sans text-[9px] tracking-[0.3em] uppercase text-[#F8F4EF]/40 font-bold">
          <p>Copyright &copy; 2026 Wedding Shoot Studio. Developed with Next.js Core Engineering.</p>
          <p>All rights reserved. Serving global destinations.</p>
        </div>
      </footer>

      {/* WHATSAPP FLOAT BUTTON */}
      <a 
        href="https://api.whatsapp.com/send?phone=918700609950" 
        target="_blank" 
        rel="noopener noreferrer" 
        className="fixed bottom-6 left-6 z-50 bg-[#25D366] hover:bg-[#20ba5a] text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center border border-white/20"
        title="WhatsApp Connect"
      >
        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.498 1.45 5.411 1.451 5.56 0 10.082-4.522 10.086-10.086.002-2.695-1.047-5.228-2.951-7.133C17.29 1.48 14.766.43 12.01.43 6.448.43 1.928 4.952 1.924 10.516c-.001 1.913.501 3.78 1.457 5.389L2.35 20.25l4.297-1.127zM17.906 14.65c-.371-.186-2.199-1.085-2.527-1.205-.328-.12-.568-.18-.808.18-.24.36-.928 1.166-1.138 1.405-.21.239-.42.27-.791.084-.372-.187-1.566-.577-2.985-1.843-1.103-.983-1.847-2.196-2.064-2.568-.217-.373-.023-.574.163-.76.167-.167.371-.433.557-.65.186-.216.248-.371.372-.618.124-.247.062-.463-.03-.65-.093-.186-.808-1.95-1.107-2.67-.293-.708-.59-.613-.808-.624-.209-.011-.45-.013-.69-.013-.24 0-.63.09-.96.463-.33.372-1.262 1.233-1.262 3.01s1.293 3.485 1.478 3.733c.186.247 2.548 3.89 6.173 5.46.862.373 1.536.597 2.06.764.866.275 1.655.236 2.279.143.696-.104 2.199-.899 2.508-1.77.309-.87.309-1.617.217-1.77-.093-.153-.34-.244-.712-.43z"/>
        </svg>
      </a>

    </main>
  );
}

export default App;
