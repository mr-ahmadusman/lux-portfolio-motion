import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AOS from 'aos';
import 'aos/dist/aos.css';

// Components
import CustomCursor from '../components/CustomCursor';
import Header from '../components/Header';
import Hero from '../components/Hero';
import About from '../components/About';
import Portfolio from '../components/Portfolio';
import WildlifeMotion from '../components/WildlifeMotion';
import WildlifeStories from '../components/WildlifeStories';
import Services from '../components/Services';
import ConservationImpact from '../components/ConservationImpact';
import GearShowcase from '../components/GearShowcase';
import ExpeditionTimeline from '../components/ExpeditionTimeline';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

const PortfolioPage = () => {
  const [isDark, setIsDark] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Initialize AOS
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-cubic',
    });

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setIsDark(savedTheme === 'dark');
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }

    // Loading animation
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => {
      clearTimeout(timer);
      AOS.refresh();
    };
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    document.documentElement.classList.toggle('dark', newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <CustomCursor />
      
      {/* Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-center">
              <motion.div
                className="font-playfair text-4xl font-bold text-gradient mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                Marcus Wildhart
              </motion.div>
              <motion.div
                className="w-32 h-1 bg-gradient-nature rounded-full mx-auto"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
              <motion.p
                className="text-muted-foreground mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                Wildlife Conservation Photography
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Header isDark={isDark} toggleTheme={toggleTheme} />
        
        <main>
          <Hero />
          <About />
          <Portfolio />
          <WildlifeMotion />
          <WildlifeStories />
          <ConservationImpact />
          <Services />
          <GearShowcase />
          <ExpeditionTimeline />
          <Testimonials />
          <Contact />
        </main>

        {/* Footer */}
        <footer className="py-12 bg-secondary text-secondary-foreground">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              <div>
                <div className="font-playfair text-2xl font-bold text-gradient mb-2">
                  Marcus Wildhart
                </div>
                <p className="text-muted-foreground">
                  Wildlife Photographer & Conservation Advocate
                </p>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-muted-foreground">
                  © 2024 Marcus Wildhart Photography. All rights reserved.
                </p>
              </div>

              <div className="flex justify-end space-x-6">
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  data-cursor="hover"
                >
                  Instagram
                </a>
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  data-cursor="hover"
                >
                  Behance
                </a>
                <a 
                  href="#" 
                  className="text-muted-foreground hover:text-primary transition-colors duration-300"
                  data-cursor="hover"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </footer>
      </motion.div>
    </div>
  );
};

export default PortfolioPage;