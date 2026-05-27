import { motion } from "framer-motion";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Activity, Users, Star, Headset } from "lucide-react";

const stats = [
  { value: 120, suffix: "+", label: "Premium Ürün", icon: Activity },
  { value: 2.5, suffix: "M+", label: "Mutlu Müşteri", icon: Users },
  { prefix: "%", value: 98, label: "Memnuniyet Oranı", icon: Star },
  { value: 24, prefix: "7/", label: "Uzman Destek", icon: Headset },
];

export function Stats() {
  return (
    <section id="stats" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="rounded-[3rem] relative overflow-hidden p-12 md:p-20">
          
          {/* Animated Gradient Background */}
          <motion.div 
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-gradient-to-r from-primary/20 via-purple-500/20 to-secondary/20 bg-[length:200%_200%]"
          />
          
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 pointer-events-none mix-blend-overlay" />
          <div className="absolute inset-0 border border-white/10 rounded-[3rem]" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 relative z-10">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="text-center group"
              >
                <motion.div 
                  whileInView={{ rotate: [0, 360] }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.15 + 0.3 }}
                  className="w-16 h-16 mx-auto bg-white/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white/20 transition-colors backdrop-blur-md"
                >
                  <stat.icon className="w-8 h-8 text-white/80" />
                </motion.div>
                
                <div className="text-4xl md:text-6xl font-black text-white mb-3">
                  <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
                </div>
                <div className="text-white/70 font-medium tracking-wide uppercase text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}