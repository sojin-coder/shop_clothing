import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  ChevronDown, 
  Quote, 
  Instagram, 
  Facebook, 
  Twitter, 
  Linkedin, 
  ArrowRight,
  Globe,
  Award,
  Store,
  Layers
} from 'lucide-react';

// --- Sub-Components ---

const StatCounter = ({ target, label }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 2000;
      const increment = target / (duration / 16);
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.ceil(start));
        }
      }, 16);
      return () => clearInterval(timer);
    }
  }, [inView, target]);

  return (
    <div ref={ref} className="p-8 border border-neutral-800 bg-white/5 backdrop-blur-sm hover:border-white transition-all duration-500 text-center group ">
      <div className="text-5xl font-serif mb-2 group-hover:scale-110 transition-transform">{count}</div>
      <div className="text-xs tracking-widest uppercase text-neutral-400">{label}</div>
    </div>
  );
};

const TeamCard = ({ name, role, desc, img }) => (
  <div className="group h-[400px] [perspective:1000px] cursor-pointer">
    <div className="relative h-full w-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
      {/* Front */}
      <div className="absolute inset-0">
        <img src={img} alt={name} className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 rounded-sm" />
      </div>
      {/* Back */}
      <div className="absolute inset-0 h-full w-full bg-white text-black [backface-visibility:hidden] [transform:rotateY(180deg)] flex flex-col items-center justify-center p-6 text-center">
        <h3 className="text-2xl font-serif mb-1">{name}</h3>
        <p className="text-sm font-bold mb-4">{role}</p>
        <p className="text-sm text-neutral-600 mb-6">{desc}</p>
        <div className="flex gap-4">
          <Instagram size={20} className="hover:text-neutral-500 cursor-pointer" />
          <Linkedin size={20} className="hover:text-neutral-500 cursor-pointer" />
        </div>
      </div>
    </div>
  </div>
);

// --- Main Page ---

export default function AboutPage() {
  return (
    <div className="bg-black text-white font-sans selection:bg-white selection:text-black mt-[-80px]">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <video 
          autoPlay muted loop playsInline 
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-60"
        >
          <source src="https://player.vimeo.com/external/370331468.sd.mp4?s=1c4c3a3b6e8e8a5d5f5d5e5d5e5d5e5d&profile_id=139" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 z-10" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="relative z-20 text-center px-4"
        >
          <h1 className="text-6xl md:text-9xl font-serif tracking-[0.2em] uppercase mb-6">The Essence</h1>
          <p className="text-lg md:text-xl tracking-[0.5em] font-light">ESTABLISHED 2024 · PARIS</p>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 z-20"
        >
          <ChevronDown size={40} strokeWidth={1} />
        </motion.div>
      </section>

      {/* 2. STATS SECTION */}
      <section className="py-20 px-6 border-y border-neutral-900">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          <StatCounter target={50} label="Collections" />
          <StatCounter target={120} label="Boutiques" />
          <StatCounter target={30} label="Awards" />
          <StatCounter target={15} label="Countries" />
        </div>
      </section>

      {/* 3. TIMELINE SECTION */}
      <section className="py-24 px-6 bg-[#050505]">
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-20 relative after:content-[''] after:block after:w-24 after:h-px after:bg-white after:mx-auto after:mt-6">Our Journey</h2>
        
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-neutral-700 to-transparent hidden md:block" />
          
          {[
            { year: "2020", title: "The Beginning", text: "Founded in a small atelier in Paris with just 3 artisans and a dream." },
            { year: "2022", title: "First Collection", text: "Debut collection 'Noir' sells out in 48 hours, catching international eyes." },
            { year: "2024", title: "Global Expansion", text: "Opening flagship stores in Tokyo, New York, and Milan." },
            { year: "2025", title: "Future Forward", text: "Recognized as one of the most ethical fashion brands worldwide." }
          ].map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col md:flex-row items-center justify-between mb-16 last:mb-0 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="text-6xl font-serif font-bold opacity-20 md:w-[200px] text-center outline-text">{item.year}</div>
              <div className="md:w-[40%] p-8 bg-neutral-900 border border-neutral-800 hover:border-white transition-colors">
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-neutral-400 leading-relaxed">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. TEAM SECTION */}
      <section className="py-24 px-6">
        <h2 className="text-4xl md:text-5xl font-serif text-center mb-20">The Artisans</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <TeamCard 
            name="Elena Noir" role="Creative Director" desc="20 years of couture experience"
            img="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
          />
          <TeamCard 
            name="Marcus Chen" role="Master Tailor" desc="3rd generation tailor"
            img="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80"
          />
          <TeamCard 
            name="Sofia Laurent" role="Sustainability Head" desc="Eco-innovation pioneer"
            img="https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=800&q=80"
          />
        </div>
      </section>

      {/* 5. PARALLAX GALLERY */}
      <section className="py-24 bg-[#0a0a0a]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-4 px-4">
          {[
            { img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2", title: "Atelier Paris" },
            { img: "https://images.unsplash.com/photo-1445205170230-053b83016050", title: "Fabric Research" },
            { img: "https://images.unsplash.com/photo-1469334031218-e382a71b716b", title: "Runway Show" },
            { img: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d", title: "Campaign" }
          ].map((item, idx) => (
            <div key={idx} className="relative h-[500px] overflow-hidden group">
              <img 
                src={`${item.img}?auto=format&fit=crop&w=800&q=80`} 
                alt={item.title} 
                className="w-full h-full object-cover grayscale contrast-125 group-hover:scale-110 group-hover:grayscale-0 transition-all duration-[1.5s]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-8">
                <h3 className="text-xl font-serif">{item.title}</h3>
                <p className="text-sm text-neutral-400">View Collection</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-24 px-6 bg-neutral-900/50">
        <div className="max-w-3xl mx-auto text-center">
          <Quote size={50} className="mx-auto mb-8 text-neutral-700" />
          <p className="text-2xl md:text-3xl font-serif italic leading-relaxed mb-10">
            "FashionStore doesn't just create clothes; they create wearable art. The attention to detail is unparalleled."
          </p>
          <div className="flex items-center justify-center gap-4">
            <img 
              src="https://images.unsplash.com/photo-1494790108777-766fd1f4f38c?auto=format&fit=crop&w=200&q=80" 
              className="w-16 h-16 rounded-full grayscale" 
              alt="Avatar"
            />
            <div className="text-left">
              <h4 className="font-bold">Isabelle Moreau</h4>
              <p className="text-sm text-neutral-500">Fashion Editor, Vogue</p>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Styles for text stroke */}
      <style jsx>{`
        .outline-text {
          -webkit-text-stroke: 1px rgba(255,255,255,0.3);
          color: transparent;
        }
      `}</style>
    </div>
  );
}