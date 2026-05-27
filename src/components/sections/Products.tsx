import { useState, useRef } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

import kulaklikImg from "@/assets/images/kulaklik-pro.png";
import watchImg from "@/assets/images/watch-x.png";
import laptopImg from "@/assets/images/laptop-air.png";
import phoneImg from "@/assets/images/phone-15.png";

const products = [
  {
    id: 1,
    name: "Nexora Kulaklık Pro",
    price: "₺4.299",
    category: "Ses Sistemleri",
    image: kulaklikImg,
    color: "from-purple-900/40 to-transparent",
    featured: true
  },
  {
    id: 2,
    name: "Nexora Watch X",
    price: "₺6.599",
    category: "Giyilebilir Teknoloji",
    image: watchImg,
    color: "from-lime-900/30 to-transparent",
  },
  {
    id: 3,
    name: "Nexora Laptop Air",
    price: "₺32.999",
    category: "Bilgisayar",
    image: laptopImg,
    color: "from-blue-900/40 to-transparent",
  },
  {
    id: 4,
    name: "Nexora Phone 15",
    price: "₺26.499",
    category: "Akıllı Telefon",
    image: phoneImg,
    color: "from-rose-900/30 to-transparent",
  }
];

export function Products() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  return (
    <section id="products" className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">Seçkin Ekosistem</h2>
            <p className="text-white/60 max-w-md text-lg">Mükemmellik için tasarlandı. Her bir ürün, daha akıllı bir yaşam için birbirine bağlı.</p>
          </motion.div>
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={prev} className="rounded-full border-white/20 text-white hover:bg-white/10 hover:text-white bg-transparent h-12 w-12">
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <Button variant="outline" size="icon" onClick={next} className="rounded-full border-white/20 text-white hover:bg-white/10 hover:text-white bg-transparent h-12 w-12">
              <ChevronRight className="w-6 h-6" />
            </Button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div className="flex -mx-4">
            <AnimatePresence mode="wait">
              {/* Desktop View: Grid */}
              <div className="hidden lg:grid grid-cols-4 w-full px-4 gap-6">
                {products.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
              
              {/* Mobile/Tablet View: Carousel */}
              <motion.div 
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="w-full px-4 lg:hidden"
              >
                <ProductCard product={products[currentIndex]} index={0} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, index }: { product: typeof products[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative rounded-[2.5rem] bg-white/[0.03] border border-white/10 cursor-pointer w-full perspective-[1000px]"
    >
      <div className={`absolute inset-0 rounded-[2.5rem] bg-gradient-to-b ${product.color} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
      
      <div className="p-8 relative z-10 flex flex-col h-[480px]">
        <div className="flex justify-between items-start mb-8 relative z-20">
          <div className="flex flex-col gap-2 items-start">
            {product.featured && (
              <motion.span 
                animate={{ boxShadow: ["0 0 0 0 rgba(195,245,60,0.4)", "0 0 0 10px rgba(195,245,60,0)"] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-[10px] font-bold text-background bg-secondary px-3 py-1 rounded-full uppercase tracking-wider"
              >
                Öne Çıkan
              </motion.span>
            )}
            <span className="text-xs font-medium text-white/50 tracking-wider uppercase bg-white/5 px-3 py-1 rounded-full backdrop-blur-sm">
              {product.category}
            </span>
          </div>
          <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/20 flex items-center justify-center text-white transition-colors">
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="relative flex-1 flex items-center justify-center mb-8" style={{ transform: "translateZ(50px)" }}>
          <motion.img 
            className="w-full h-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-[1.15]"
            src={product.image} 
            alt={product.name} 
          />
        </div>

        <div style={{ transform: "translateZ(30px)" }}>
          <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
          <motion.p 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="text-secondary font-bold text-xl inline-block px-3 py-1 bg-secondary/10 rounded-lg"
          >
            {product.price}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}