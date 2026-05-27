import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence } from "framer-motion";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Products from "@/pages/Products";
import Innovation from "@/pages/Innovation";
import Support from "@/pages/Support";
import { Navbar } from "@/components/layout/Navbar";

function AnimatedRouter() {
  const [location] = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Switch location={location} key={location}>
        <Route path="/" component={Home} />
        <Route path="/urunler" component={Products} />
        <Route path="/inovasyon" component={Innovation} />
        <Route path="/destek" component={Support} />
        <Route component={NotFound} />
      </Switch>
    </AnimatePresence>
  );
}

function App() {
  return (
    <TooltipProvider>
      <WouterRouter>
        <div className="min-h-screen bg-background selection:bg-primary/30 selection:text-white flex flex-col">
          <Navbar />
          <main className="flex-1 flex flex-col">
            <AnimatedRouter />
          </main>
          <footer className="py-8 border-t border-white/5 text-center mt-auto">
            <p className="text-white/40 text-sm">
              &copy; {new Date().getFullYear()} Nexora. Tüm hakları saklıdır.
            </p>
          </footer>
        </div>
      </WouterRouter>
      <Toaster />
    </TooltipProvider>
  );
}

export default App;