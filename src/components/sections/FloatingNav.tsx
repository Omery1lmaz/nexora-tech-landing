import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";

const SECTIONS = [
  { id: "hero", label: "Anasayfa" },
  { id: "features", label: "Özellikler" },
  { id: "products", label: "Ürünler" },
  { id: "stats", label: "İstatistikler" },
  { id: "support", label: "Destek" }
];

export function FloatingNav() {
  const { scrollY } = useScroll();
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sectionElements = SECTIONS.map(s => document.getElementById(s.id)).filter(Boolean);
      
      let currentSection = "hero";
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sectionElements) {
        if (section && scrollPosition >= section.offsetTop) {
          currentSection = section.id;
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div 
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col gap-3"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1 }}
    >
      {SECTIONS.map((section) => (
        <a 
          key={section.id} 
          href={`#${section.id}`}
          className="group flex items-center justify-end"
        >
          <span className="opacity-0 group-hover:opacity-100 transition-opacity text-xs font-medium text-white/70 mr-3 px-2 py-1 bg-white/10 rounded-md backdrop-blur-sm">
            {section.label}
          </span>
          <div className="w-3 h-3 rounded-full relative bg-white/20 transition-all duration-300">
            {activeSection === section.id && (
              <motion.div 
                layoutId="floating-nav-active"
                className="absolute inset-0 bg-primary rounded-full shadow-[0_0_10px_rgba(123,92,240,0.8)]"
              />
            )}
          </div>
        </a>
      ))}
    </motion.div>
  );
}