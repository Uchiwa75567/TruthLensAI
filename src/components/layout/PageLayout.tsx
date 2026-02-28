import { Outlet } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ParticleBackground } from '../ui/ParticleBackground';
import { BackgroundVideo } from '../ui/BackgroundVideo';

export const PageLayout = () => (
  <div className="relative min-h-screen bg-slate-theme text-slate-100">
    <BackgroundVideo />
    <ParticleBackground />
    <Navbar />
    <AnimatePresence mode="wait">
      <motion.main
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 md:px-6"
      >
        <Outlet />
      </motion.main>
    </AnimatePresence>
    <div className="relative z-10">
      <Footer />
    </div>
  </div>
);
