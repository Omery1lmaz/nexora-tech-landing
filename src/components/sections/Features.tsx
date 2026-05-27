import { motion, type Variants } from "framer-motion";
import { Cpu, Zap, Wifi, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: <Cpu className="w-8 h-8 text-secondary group-hover:text-white transition-colors" />,
    title: "Yenilikçi Tasarım",
    description: "Estetik ve fonksiyonelliği bir araya getiren minimalist yaklaşım."
  },
  {
    icon: <Zap className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
    title: "Güçlü Performans",
    description: "En yoğun iş yüklerinde bile taviz vermeyen donanım gücü."
  },
  {
    icon: <Wifi className="w-8 h-8 text-secondary group-hover:text-white transition-colors" />,
    title: "Kesintisiz Bağlantı",
    description: "Akıllı cihazlar arası anında senkronizasyon ve veri akışı."
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-primary group-hover:text-white transition-colors" />,
    title: "Güvenli Altyapı",
    description: "Kişisel verilerinizi koruyan askeri düzeyde şifreleme."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

export function Features() {
  return (
    <section id="features" className="py-32 relative overflow-hidden bg-background">
      <div className="absolute inset-0 bg-white/[0.01] border-y border-white/5" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 relative">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black text-white relative inline-block overflow-hidden"
          >
            Sınırları Aşan Özellikler
            <motion.div 
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "linear", repeatDelay: 1 }}
              className="absolute inset-0 w-1/3 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-[-20deg]"
            />
          </motion.h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 perspective-[1000px]"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="relative h-[280px] w-full [transform-style:preserve-3d] group"
            >
              <div className="absolute inset-0 w-full h-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front Side */}
                <div className="absolute inset-0 w-full h-full p-8 rounded-3xl bg-white/[0.03] border border-white/5 flex flex-col items-center justify-center text-center [backface-visibility:hidden]">
                  <motion.div 
                    whileHover={{ scale: 1.2 }}
                    className="w-16 h-16 rounded-2xl bg-white/[0.05] flex items-center justify-center mb-6 relative"
                  >
                    {feature.icon}
                    <div className="absolute inset-0 rounded-2xl bg-primary/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white">{feature.title}</h3>
                </div>

                {/* Back Side */}
                <div className="absolute inset-0 w-full h-full p-8 rounded-3xl bg-gradient-to-br from-primary/20 to-secondary/10 border border-primary/30 flex items-center justify-center text-center [transform:rotateY(180deg)] [backface-visibility:hidden]">
                  <p className="text-white/90 font-medium leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}