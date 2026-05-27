import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function CtaTestimonial() {
  return (
    <section id="support" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24"
        >
          <div className="text-6xl text-primary/30 font-serif mb-6 leading-none">"</div>
          <h2 className="text-2xl md:text-4xl font-light text-white leading-relaxed mb-8">
            Hayatı kolaylaştıran bir ekosistem. Nexora sadece teknoloji üretmiyor, <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">geleceğin yaşam tarzını</span> tasarlıyor.
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/10 overflow-hidden">
              <div className="w-full h-full bg-gradient-to-tr from-primary to-secondary opacity-80" />
            </div>
            <div className="text-left">
              <div className="text-white font-bold">Caner Yılmaz</div>
              <div className="text-white/50 text-sm">Tech Reviewer</div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white/[0.03] border border-white/10 rounded-3xl p-12 backdrop-blur-sm relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-primary" />
          
          <h3 className="text-3xl font-bold text-white mb-4">Geleceğe Adım Atın</h3>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            Nexora ekosistemine katılın. Ön sipariş vererek premium cihazlara ilk sahip olanlardan biri olun ve teknoloji devrimini yaşayın.
          </p>
          <Button size="lg" className="h-14 px-10 bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg font-bold rounded-full">
            Ön Siparişe Başla
          </Button>
        </motion.div>
      </div>
    </section>
  );
}