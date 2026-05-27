import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PageTransition } from "@/components/layout/PageTransition";
import { Search, Mail, Phone, MessageSquare, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const FAQS = [
  { q: "Siparişim ne zaman gelir?", a: "Siparişleriniz genellikle 1-3 iş günü içerisinde kargoya teslim edilmektedir." },
  { q: "Ürünümü nasıl iade edebilirim?", a: "Teslimattan sonraki 14 gün içinde, ürünün orijinal ambalajında ve kullanılmamış olması şartıyla iade edebilirsiniz." },
  { q: "Garanti süresi ne kadar?", a: "Tüm Nexora ürünleri 2 yıl resmi üretici garantisi altındadır." },
  { q: "Teknik destek almak için ne yapmalıyım?", a: "Cihazınızın seri numarasıyla birlikte canlı destek hattımıza bağlanabilir veya destek@nexora.com adresine e-posta gönderebilirsiniz." },
  { q: "Ödeme seçenekleri neler?", a: "Kredi kartı, banka kartı ve havale/EFT yöntemleriyle güvenle alışveriş yapabilirsiniz." },
  { q: "Kargo ücretsiz mi?", a: "2000 TL ve üzeri tüm alışverişlerinizde kargo ücretsizdir." },
  { q: "Ürün kurulumu nasıl yapılır?", a: "Ürün kutusundan çıkan QR kodu okutarak adım adım kurulum rehberine ulaşabilirsiniz." },
  { q: "Nexora uygulamasını nereden indirebilirim?", a: "Uygulamamızı App Store ve Google Play Store'dan ücretsiz indirebilirsiniz." },
];

export default function Support() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [placeholderIndex, setPlaceholderIndex] = useState(0);

  const placeholders = ["Ürün arıyorum...", "Sipariş durumu...", "Teknik destek..."];

  return (
    <PageTransition>
      <div className="pt-32 pb-24 min-h-screen relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[100px] opacity-30 pointer-events-none" />
        
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-black text-white mb-6"
            >
              Size Nasıl Yardımcı Olabiliriz?
            </motion.h1>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative max-w-2xl mx-auto"
            >
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Search className="w-5 h-5 text-white/50" />
              </div>
              <Input 
                type="text" 
                placeholder={placeholders[placeholderIndex]} 
                className="w-full h-14 pl-12 pr-4 rounded-full bg-white/5 border-white/20 text-lg focus-visible:ring-primary focus-visible:ring-offset-0 focus-visible:border-primary transition-all text-white placeholder:text-white/40"
              />
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/[0.03] border border-white/10 p-8 rounded-3xl text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Canlı Sohbet</h3>
              <p className="text-white/60 mb-4 text-sm">Hemen müşteri temsilcimize bağlanın.</p>
              <div className="flex flex-col gap-2 items-center">
                <span className="text-xs bg-secondary/20 text-secondary px-3 py-1 rounded-full font-medium">Hemen Yanıt</span>
                <span className="text-xs text-white/40">7/24 Aktif</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/[0.03] border border-white/10 p-8 rounded-3xl text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8 text-blue-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">E-posta</h3>
              <p className="text-white/60 mb-4 text-sm">Detaylı sorularınız için bize yazın.</p>
              <div className="flex flex-col gap-2 items-center">
                <span className="text-xs bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full font-medium">~2 Saat Yanıt</span>
                <span className="text-xs text-white/40">destek@nexora.com</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-white/[0.03] border border-white/10 p-8 rounded-3xl text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <Phone className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Telefon</h3>
              <p className="text-white/60 mb-4 text-sm">Uzman ekibimizle birebir görüşün.</p>
              <div className="flex flex-col gap-2 items-center">
                <span className="text-xs bg-secondary/20 text-secondary px-3 py-1 rounded-full font-medium">Hafta İçi 09-18</span>
                <span className="text-xs text-white/40">0850 123 45 67</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-white mb-8 text-center">Sıkça Sorulan Sorular</h2>
            <div className="space-y-4">
              {FAQS.map((faq, index) => (
                <div 
                  key={index}
                  className="bg-white/[0.02] border border-white/10 rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  >
                    <span className="font-medium text-white">{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 text-white/50 transition-transform duration-300 ${openFaq === index ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {openFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-5 pt-0 text-white/60">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}