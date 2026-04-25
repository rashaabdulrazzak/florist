/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence, useReducedMotion } from 'motion/react';
import { ShoppingCart, Instagram, Send, Facebook, Menu, X, ArrowUpRight, Share2 } from 'lucide-react';
import { useState, useRef } from 'react';
import React from 'react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const heroRef = useRef(null);
  const isReducedMotion = useReducedMotion();
  const { scrollYProgress: heroScrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroScale = useTransform(heroScrollYProgress, [0, 0.7], [1, 1.08]);
  const heroRotate = useTransform(heroScrollYProgress, [0, 0.7], [0, 2]);

  const categories = [
    { id: '01', title: 'باقات الزفاف', image: 'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&q=80&w=800', size: 'col-span-2 row-span-2' },
    { id: '02', title: 'تنسيقات هدايا', image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=800', size: 'col-span-1 row-span-1' },
    { id: '03', title: 'نباتات ظل', image: 'https://images.unsplash.com/photo-1453904300235-0f2f60b15b5d?auto=format&fit=crop&q=80&w=800', size: 'col-span-1 row-span-1' },
  ];

  const featured = [
    { id: 1, name: 'أوركيد ملكي', price: '250 ر.س', image: 'https://images.unsplash.com/photo-1596438459194-f275f413d6ff?auto=format&fit=crop&q=80&w=400' },
    { id: 2, name: 'روز وردي', price: '180 ر.س', image: 'https://images.unsplash.com/photo-1589244159943-460088ed5c92?auto=format&fit=crop&q=80&w=400' },
    { id: 3, name: 'لافندر هادئ', price: '120 ر.س', image: 'https://images.unsplash.com/photo-1772551935588-d7e132bc9aed?q=80&w=985&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&q=80&w=400' },
    { id: 4, name: 'توليب نقي', price: '210 ر.س', image: 'https://images.unsplash.com/photo-1773526945051-0a20a76e6014?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&q=80&w=400' }
  ];

  const shareProduct = (name: string) => {
    const text = `اكتشف ${name} من متجر أزهار الربيع`;
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: name, text, url });
    } else {
      navigator.clipboard.writeText(`${text} ${url}`);
      alert('تم نسخ الرابط!');
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-paper selection:bg-brand-accent selection:text-brand-bg font-sans" dir="rtl">
      {/* Noise Texture Overlay */}
       <div className="fixed inset-0 pointer-events-none noise z-50"></div> 

      {/* Modern Navigation */}
      <nav className="fixed top-0 left-0 w-full z-[60] px-6 py-5 flex justify-between items-center bg-brand-bg/70 backdrop-blur-md border-b border-white/10">
        <h1 className="text-2xl font-display italic tracking-tight">أزهار الربيع</h1>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-10 text-xs uppercase tracking-[0.24em] font-mono opacity-70">
            <a href="#about" className="hover:text-brand-accent transition-colors focus-visible:outline-none focus-visible:text-brand-accent">عن المتجر</a>
            <a href="#shop" className="hover:text-brand-accent transition-colors focus-visible:outline-none focus-visible:text-brand-accent">المجموعات</a>
            <a href="#contact" className="hover:text-brand-accent transition-colors focus-visible:outline-none focus-visible:text-brand-accent">تواصل</a>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="relative group p-2 rounded-full focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-accent/70">
              <ShoppingCart className="w-5 h-5 group-hover:text-brand-accent transition-colors" />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-accent text-brand-bg text-[9px] flex items-center justify-center rounded-sm font-bold">0</span>
            </button>
            <button className="p-2 border border-white/20 rounded-full hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-accent/70" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[70] bg-[#0A0A0A] p-12 flex flex-col justify-center items-start overflow-hidden"
          >
            <button className="fixed top-8 right-8 p-4 border border-white/10 rounded-full" onClick={() => setIsMenuOpen(false)}>
              <X className="w-8 h-8" />
            </button>
            <div className="fixed -bottom-20 -right-20 w-[60vw] h-[60vw] bg-brand-accent/5 rounded-full blur-[120px]"></div>
            
            <div className="space-y-4">
              {['الرئيسية', 'المجموعات', 'المتجر', 'من نحن', 'تواصل معنا'].map((item, idx) => (
                <motion.div 
                  key={item}
                  initial={{ x: 50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group flex items-baseline gap-6"
                >
                  <span className="text-brand-accent font-mono text-xl">0{idx + 1}</span>
                  <a href="#" className="text-6xl md:text-8xl font-display hover:italic transition-all duration-300" onClick={() => setIsMenuOpen(false)}>
                    {item}
                  </a>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero: Editorial Style */}
      <section ref={heroRef} className="relative min-h-[140vh] flex flex-col justify-center px-6 md:px-12 pt-40 pb-20">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.img 
            style={{
              scale: isReducedMotion ? 1 : heroScale,
              rotate: isReducedMotion ? 0 : heroRotate,
            }}
            src="https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?q=80&w=2076&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover grayscale-[15%] saturate-[105%] contrast-[108%] opacity-45"
            referrerPolicy="no-referrer"
          />
          {/* <div className="absolute inset-0 bg-brand-bg/72"></div> */}
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-8">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center gap-4 mb-10 overflow-hidden">
                <span className="h-[1px] w-20 bg-brand-accent"></span>
                <span className="font-mono text-brand-accent text-xs uppercase tracking-[0.6em] whitespace-nowrap">Spring/Summer 2026 Collection</span>
              </div>
              
              <h1 className="text-6xl md:text-[12vw] font-display leading-[0.84] mb-14 tracking-tight overflow-hidden">
                <motion.span 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="block"
                >أزهار الربيع</motion.span>
                <motion.span 
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="block italic text-brand-accent decoration-brand-accent/30 underline decoration-1 underline-offset-[14px]"
                >جمال يتنفس</motion.span>
              </h1>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="md:col-span-4 space-y-12"
          >
            <p className="text-lg md:text-xl text-brand-paper/65 font-light leading-relaxed italic border-s border-white/15 ps-8">
              "نحن لا نقوم بتنسيق الزهور فحسب؛ نحن نصمم المشاعر بلغة الطبيعة الخام."
            </p>
            
            <div className="flex flex-col gap-6">
              <button className="group relative w-full border border-brand-accent/40 bg-brand-accent/10 backdrop-blur-sm px-10 py-7 text-sm uppercase tracking-[0.3em] font-bold overflow-hidden transition-colors hover:border-brand-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-accent/70">
                <span className="relative z-10 text-brand-accent group-hover:text-brand-bg transition-colors duration-500">استوديو التصميم</span>
                <div className="absolute inset-0 bg-brand-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16, 1, 0.3, 1]"></div>
              </button>
              
              <div className="flex justify-between items-center px-4">
                <div className="flex gap-4">
                  <div className="w-2 h-2 rounded-full bg-brand-accent animate-pulse"></div>
                  <span className="text-xs font-mono uppercase opacity-60">متاح الآن للتوصيل السريع</span>
                </div>
                <div className="flex gap-2">
                  <div className="w-8 h-[1px] bg-white/20"></div>
                  <span className="text-xs font-mono uppercase opacity-60 whitespace-nowrap">RIYADH / DUBAI</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={isReducedMotion ? undefined : { opacity: [0.2, 0.45, 0.2] }}
          transition={isReducedMotion ? undefined : { duration: 2.4, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.35em]">Scroll</span>
          <div className="w-[1px] h-20 bg-gradient-to-b from-brand-accent to-transparent"></div>
        </motion.div>
      </section>

      {/* Bento Category Grid */}
      <section id="shop" className="py-40 px-6 md:px-12 bg-[#050505] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-brand-bg to-transparent"></div>
        
        <div className="max-w-7xl mx-auto">
          <div className="relative flex flex-col md:flex-row justify-between items-start md:items-end mb-24 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="font-mono text-brand-accent text-xs uppercase tracking-[0.5em] mb-4 block">الكتالوج الحصري</span>
              <h2 className="text-5xl md:text-8xl font-display italic tracking-tight leading-none">مجموعاتنا</h2>
            </motion.div>
            
            <div className="flex flex-col items-end gap-4">
              <span className="font-mono text-xs uppercase opacity-55 border-s border-brand-accent ps-4">أرشيف الربيع ٢٠٢٦</span>
              <p className="text-brand-paper/55 text-sm max-w-[230px] text-right font-light italic">تصاميم تتجاوز المألوف، وتمنح كل مساحة طابعًا نباتيًا هادئًا.</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-6 grid-rows-2 gap-4 h-auto md:h-[90vh]">
            {categories.map((cat, idx) => (
              <motion.div 
                key={cat.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className={`${cat.size === 'col-span-2 row-span-2' ? 'md:col-span-3 md:row-span-2' : 'md:col-span-3 md:row-span-1'} bento-card relative group cursor-pointer`}
              >
                <img 
                  src={cat.image} 
                  className="w-full h-full object-cover grayscale-[10%] saturate-[105%] group-hover:saturate-[115%] transition-all duration-[1.2s] ease-out scale-105 group-hover:scale-100"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-bg/45 group-hover:bg-brand-bg/15 transition-all duration-700"></div>
                
                <div className="absolute top-10 left-10 z-10">
                  <span className="font-mono text-brand-accent text-sm block mb-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform -translate-x-4 group-hover:translate-x-0">
                    S/S 26
                  </span>
                  <h3 className="text-4xl md:text-5xl font-display group-hover:italic transition-all duration-500">
                    {cat.title}
                  </h3>
                </div>

                <div className="absolute bottom-10 right-10 z-10 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="w-14 h-14 glass rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform duration-700">
                    <ArrowUpRight className="w-6 h-6 text-brand-accent" />
                  </div>
                </div>
                
                {/* ID vertical text */}
                <div className="absolute bottom-10 left-10 font-mono text-xs opacity-35 group-hover:opacity-100 transition-opacity">
                  ID: {cat.id}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products with Share Functionality */}
      <section id="shop-listing" className="py-40 px-6 md:px-12 bg-brand-bg relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-24 gap-12 border-b border-white/5 pb-10">
            <h2 className="text-5xl md:text-7xl font-display uppercase tracking-wide leading-none">المختار حديثاً</h2>
            <p className="font-mono text-xs opacity-60 uppercase border-s border-brand-accent ps-4">
              Local blooms / Same-day in Riyadh & Dubai
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-24">
            {featured.map((item, idx) => (
              <motion.div 
                key={item.id} 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative"
              >
                <div className="relative aspect-[4/5] bg-[#0A0A0A] overflow-hidden border border-white/5 mb-8">
                  <img 
                    src={item.image} 
                    className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-900 ease-[0.16, 1, 0.3, 1]" 
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Modern Share Overlay - Minimalist Icons */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-sm bg-brand-bg/35">
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      onClick={() => shareProduct(item.name)}
                      className="w-16 h-16 glass rounded-full flex items-center justify-center text-brand-accent hover:bg-brand-accent hover:text-brand-bg transition-all"
                    >
                      <Share2 className="w-6 h-6" />
                    </motion.button>
                    
                    <div className="flex gap-4 translate-y-8 group-hover:translate-y-0 transition-all duration-500 delay-100">
                      <button className="w-12 h-12 glass rounded-full flex items-center justify-center hover:text-brand-accent transition-colors"><Instagram className="w-4 h-4" /></button>
                      <button className="w-12 h-12 glass rounded-full flex items-center justify-center hover:text-brand-accent transition-colors"><Facebook className="w-4 h-4" /></button>
                      <button className="w-12 h-12 glass rounded-full flex items-center justify-center hover:text-brand-accent transition-colors"><Send className="w-4 h-4" /></button>
                    </div>
                  </div>
                  
                  {/* Quick Add Label */}
                  <div className="absolute bottom-6 left-6 font-mono text-[10px] uppercase tracking-[0.2em] text-brand-accent px-3 py-1 border border-brand-accent/30 rounded-full">
                    S/S 26 Limited
                  </div>
                </div>
                
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between items-baseline">
                    <h3 className="text-2xl font-display uppercase tracking-tight group-hover:italic transition-all">{item.name}</h3>
                    <span className="font-mono text-sm opacity-50 tracking-tighter">{item.price}</span>
                  </div>
                  <div className="h-[1px] w-0 group-hover:w-full bg-brand-accent transition-all duration-700 opacity-30"></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modern Footer */}
      <footer className="bg-[#050505] pt-32 pb-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
            <div className="lg:col-span-6">
              <h1 className="text-5xl md:text-7xl font-display leading-none mb-12">دع الجمال <br /> <span className="italic text-brand-accent underline decoration-1 underline-offset-8">يتحدث</span></h1>
              <p className="max-w-md text-brand-paper/55 font-light leading-relaxed mb-12">
                انضم إلى قائمتنا البريدية الحصرية لتلقي إشعارات المجموعات الموسمية قبل إطلاقها للجمهور.
              </p>
              <div className="flex border-b border-brand-accent pb-4 max-w-sm">
                <input 
                  type="email" 
                  placeholder="البريد الإلكتروني" 
                  className="bg-transparent flex-1 outline-none text-brand-paper placeholder:text-brand-paper/20"
                />
                <button className="group">
                  <Send className="w-5 h-5 text-brand-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            
            <div className="lg:col-span-6 grid grid-cols-2 md:grid-cols-3 gap-12 text-sm">
              <div className="space-y-6">
                <h4 className="font-mono text-brand-accent uppercase text-xs tracking-[0.2em]">تواصل</h4>
                <ul className="space-y-4 opacity-50 font-light">
                  <li>إنستقرام</li>
                  <li>واتساب</li>
                  <li>تيك توك</li>
                </ul>
              </div>
              <div className="space-y-6">
                <h4 className="font-mono text-brand-accent uppercase text-xs tracking-[0.2em]">عناوين</h4>
                <ul className="space-y-4 opacity-50 font-light">
                  <li>الرياض، التحلية</li>
                  <li>دبي، سيتي ووك</li>
                </ul>
              </div>
              <div className="space-y-6 col-span-2 md:col-span-1">
                <h4 className="font-mono text-brand-accent uppercase text-xs tracking-[0.2em]">مساعدة</h4>
                <ul className="space-y-4 opacity-50 font-light">
                  <li>تتبع الطلب</li>
                  <li>سياسة الإرجاع</li>
                  <li>الشحن الدولي</li>
                </ul>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5 opacity-40 text-xs font-mono tracking-[0.18em] uppercase">
            <p>© ٢٠٢٦ أزهار الربيع STUDIO</p>
            <div className="flex gap-12">
              <a href="#">الخصوصية</a>
              <a href="#">الشروط</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
