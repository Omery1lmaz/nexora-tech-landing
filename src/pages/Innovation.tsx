import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/layout/PageTransition";
import { Rocket, Box, Globe, Cpu, Link, Eye } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const TIMELINE = [
  { year: "2018", title: "Kuruluş", desc: "İki vizyoner mühendis, bir garaj ve sonsuz bir hayal", icon: Rocket, color: "text-blue-400", bg: "bg-blue-500/20" },
  { year: "2020", title: "İlk Ürün", desc: "Nexora Watch 1 dünyayla buluştu, 200.000+ ön sipariş", icon: Box, color: "text-purple-400", bg: "bg-purple-500/20" },
  { year: "2021", title: "Küresel Genişleme", desc: "15 ülkede satış, 1M müşteriye ulaşıldı", icon: Globe, color: "text-lime-400", bg: "bg-lime-500/20" },
  { year: "2022", title: "AI Entegrasyonu", desc: "Yapay zeka destekli kişisel teknoloji çağı başladı", icon: Cpu, color: "text-primary", bg: "bg-primary/20" },
  { year: "2023", title: "Ekosistem", desc: "Tüm cihazlar tek ekosistemde buluştu", icon: Link, color: "text-secondary", bg: "bg-secondary/20" },
  { year: "2024", title: "Gelecek", desc: "Nexora AR gözlükleriyle gerçeklik yeniden tanımlanıyor", icon: Eye, color: "text-white", bg: "bg-white/20" },
];

export default function Innovation() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <PageTransition>
      <div className="pt-32 pb-24 min-h-screen">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-black text-white mb-6"
            >
              Geleceği <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">İnşa Etmek</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-white/60 max-w-2xl mx-auto"
            >
              Sınırları zorluyoruz. Hayal edilmeyeni gerçeğe dönüştürüyoruz.
            </motion.p>
          </div>

          <div className="max-w-4xl mx-auto relative mb-32">
            {/* Vertical Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />

            {TIMELINE.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, type: "spring" }}
                  className={`flex items-center justify-between mb-16 w-full ${isEven ? "flex-row" : "flex-row-reverse"}`}
                >
                  <div className={`w-5/12 ${isEven ? "text-right pr-12" : "text-left pl-12"}`}>
                    <div className={`text-4xl font-black mb-2 ${item.color}`}>{item.year}</div>
                    <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-white/60">{item.desc}</p>
                  </div>
                  
                  <div className="w-2/12 flex justify-center relative">
                    <div className={`w-14 h-14 rounded-full ${item.bg} flex items-center justify-center relative z-10 border-4 border-background`}>
                      <item.icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                  </div>

                  <div className="w-5/12" />
                </motion.div>
              );
            })}
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center mb-32 max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-white mb-8">Performans Metrikleri</h2>
              <div className="space-y-8">
                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-white">Batarya Verimliliği</span>
                    <span className="text-secondary">%94</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <motion.div className="h-full rounded-full bg-secondary" initial={{ width: 0 }} animate={{ width: mounted ? "94%" : 0 }} transition={{ duration: 1.2, ease: "easeOut" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-white">İşlemci Hızı Artışı</span>
                    <span className="text-primary">%240</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <motion.div className="h-full rounded-full bg-primary" initial={{ width: 0 }} animate={{ width: mounted ? "100%" : 0 }} transition={{ duration: 1.2, ease: "easeOut" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-white">Kablosuz İletişim Gecikmesi</span>
                    <span className="text-blue-400">2ms</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <motion.div className="h-full rounded-full bg-blue-400" initial={{ width: 0 }} animate={{ width: mounted ? "98%" : 0 }} transition={{ duration: 1.2, ease: "easeOut" }} />
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 p-10 rounded-3xl"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Ar-Ge Merkezimiz</h3>
              <p className="text-white/60 mb-8 leading-relaxed">
                Yenilik tutkumuz, rakamlara yansıyor. Küresel çapta genişleyen araştırma ve geliştirme ağımızla geleceği bugünden tasarlıyoruz.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <div className="text-3xl font-black text-white">500+</div>
                  <div className="text-sm text-white/50">Mühendis</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-white">12</div>
                  <div className="text-sm text-white/50">Ülke</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-white">847</div>
                  <div className="text-sm text-white/50">Patent</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-white">%15</div>
                  <div className="text-sm text-white/50">Ar-Ge Yatırımı</div>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </PageTransition>
  );
}