import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Features } from "@/components/sections/Features";
import { Products } from "@/components/sections/Products";
import { Stats } from "@/components/sections/Stats";
import { CtaTestimonial } from "@/components/sections/CtaTestimonial";
import { FloatingNav } from "@/components/sections/FloatingNav";
import { PageTransition } from "@/components/layout/PageTransition";

export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <Features />
      <Products />
      <Stats />
      <CtaTestimonial />
      <FloatingNav />
    </PageTransition>
  );
}