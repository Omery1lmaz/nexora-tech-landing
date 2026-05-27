import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/layout/PageTransition";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

import kulaklikImg from "@/assets/images/kulaklik-pro.png";
import watchImg from "@/assets/images/watch-x.png";
import laptopImg from "@/assets/images/laptop-air.png";
import phoneImg from "@/assets/images/phone-15.png";
import vrImg from "@/assets/images/vr-headset.png";

const CATEGORIES = ["Tümü", "Kulaklıklar", "Akıllı Saatler", "Laptoplar", "Telefonlar", "VR & AR"];

const ALL_PRODUCTS = [
  { id: 1, name: "Nexora Kulaklık Pro", price: "₺4.299", category: "Kulaklıklar", image: kulaklikImg, desc: "Aktif gürültü engelleme ve kayıpsız ses deneyimi." },
  { id: 2, name: "Nexora Watch X", price: "₺6.599", category: "Akıllı Saatler", image: watchImg, desc: "Gelişmiş sağlık takibi ve 14 gün pil ömrü." },
  { id: 3, name: "Nexora Laptop Air", price: "₺32.999", category: "Laptoplar", image: laptopImg, desc: "Ultra ince tasarım, devasa işlem gücü." },
  { id: 4, name: "Nexora Phone 15", price: "₺26.499", category: "Telefonlar", image: phoneImg, desc: "Profesyonel kamera sistemi ve yapay zeka." },
  { id: 5, name: "Nexora Vision Pro", price: "₺45.999", category: "VR & AR", image: vrImg, desc: "Karma gerçeklikte yeni bir boyut." },
  { id: 6, name: "Nexora Buds Lite", price: "₺1.899", category: "Kulaklıklar", image: kulaklikImg, desc: "Kompakt tasarım, güçlü baslar." },
  { id: 7, name: "Nexora Watch Sport", price: "₺4.199", category: "Akıllı Saatler", image: watchImg, desc: "Aksiyon tutkunları için dayanıklı tasarım." },
  { id: 8, name: "Nexora Studio Pro", price: "₺48.999", category: "Laptoplar", image: laptopImg, desc: "Kreatif profesyoneller için masaüstü gücü." },
];

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("Tümü");
  
  const filteredProducts = activeCategory === "Tümü" 
    ? ALL_PRODUCTS 
    : ALL_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <PageTransition>
      <div className="pt-32 pb-24 min-h-screen">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary mb-6 inline-block"
            >
              Tüm Nexora Koleksiyonu
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/60 max-w-2xl mx-auto"
            >
              Geleceği şekillendiren teknolojilerimizi keşfedin.
            </motion.p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-16 relative z-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`relative px-6 py-3 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === cat ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="active-category"
                    className="absolute inset-0 bg-white/10 rounded-full border border-white/20"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            ))}
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4, type: "spring" }}
                  className="bg-white/[0.03] border border-white/10 rounded-3xl overflow-hidden group hover:border-primary/50 transition-colors flex flex-col"
                >
                  <div className="h-64 p-8 flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-white/[0.05] to-transparent">
                    <motion.img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-full object-contain drop-shadow-2xl transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs text-primary font-medium mb-2">{product.category}</div>
                    <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
                    <p className="text-sm text-white/50 mb-6 flex-1">{product.desc}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-lg font-bold text-secondary">{product.price}</span>
                      <Button size="sm" className="rounded-full bg-white/10 hover:bg-primary text-white hover:text-white">
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        Sepete Ekle
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}