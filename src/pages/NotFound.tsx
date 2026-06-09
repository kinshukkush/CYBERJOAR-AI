import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';

const NotFound = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <div className="relative min-h-screen pt-40 pb-32 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 flex items-center justify-center">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-10 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.15, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-20 left-40 w-80 h-80 bg-secondary/15 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="container-custom relative z-10 text-center space-y-12 max-w-3xl"
      >
        {/* 404 Number */}
        <motion.div
          variants={itemVariants}
          className="relative"
        >
          <motion.h1
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-9xl md:text-[200px] font-black text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary"
          >
            404
          </motion.h1>
          <div className="absolute inset-0 text-9xl md:text-[200px] font-black text-primary/10 blur-3xl">
            404
          </div>
        </motion.div>

        {/* Message */}
        <motion.div variants={itemVariants} className="space-y-4">
          <h2 className="text-4xl md:text-5xl font-black text-white">
            Page Not Found
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
        </motion.div>

        {/* Search-like feature */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-r from-slate-900/80 to-slate-800/80 backdrop-blur-xl border border-slate-700/50 max-w-md mx-auto"
        >
          <Search size={24} className="text-primary" />
          <span className="text-slate-400">Lost in navigation?</span>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
        >
          <Link
            to="/"
            className="group relative px-10 py-4 font-bold text-lg rounded-xl overflow-hidden text-white bg-gradient-to-r from-primary to-secondary hover:shadow-2xl hover:shadow-primary/40 transition-all"
          >
            <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative z-10 flex items-center justify-center gap-3">
              Back to Home
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Link>

          <Link
            to="/contact"
            className="group relative px-10 py-4 font-bold text-lg rounded-xl overflow-hidden border-2 border-slate-600 hover:border-primary text-slate-300 hover:text-white hover:bg-primary/10 transition-all"
          >
            Get Support
          </Link>
        </motion.div>

        {/* Navigation links */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4 justify-center pt-8 border-t border-slate-700/50"
        >
          {[
            { label: 'Home', path: '/' },
            { label: 'Services', path: '/services' },
            { label: 'Products', path: '/products' },
            { label: 'About', path: '/about' },
            { label: 'Contact', path: '/contact' },
          ].map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="text-slate-400 hover:text-primary transition-colors font-medium"
            >
              {link.label}
            </Link>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default NotFound;
