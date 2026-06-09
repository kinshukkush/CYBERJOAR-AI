import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.23, 0.86, 0.39, 0.96],
      },
    },
    hover: {
      y: -8,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
  };

  return (
    <div className="relative min-h-screen pt-40 pb-32 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Large background blur orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-0 left-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-20 right-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute top-1/2 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
        />
      </div>

      {/* Tactical Background Map with enhanced effects */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-gradient-to-br from-slate-950/80 via-slate-950/60 to-slate-900/80 z-10"
        />
        <motion.img
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.25 }}
          transition={{ duration: 1.2 }}
          src="/img/threat_map_bg.png"
          alt="Global Tactical Map"
          className="w-full h-full object-cover mix-blend-screen hue-rotate-[-160deg] contrast-150"
        />

        {/* Animated grid overlay */}
        <motion.div
          animate={{ opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(rgba(244,63,94,0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="container-custom relative z-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="max-w-5xl mx-auto"
        >
          {/* Header Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-primary/40 text-primary text-xs tracking-widest font-bold mb-8 bg-gradient-to-r from-primary/10 to-secondary/10 hover:border-primary/80 transition-all group overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            <Sparkles size={16} className="relative z-10" />
            <span className="relative z-10">[ FILE: CLASSIFIED DOSSIER ]</span>
          </motion.div>

          {/* Main Heading */}
          <motion.div variants={itemVariants} className="mb-16">
            <h1 className="text-6xl md:text-8xl font-black leading-tight tracking-tight mb-4">
              <span className="text-slate-100">Our</span>
              <br />
              <motion.span
                className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary animate-pulse"
                initial={{ backgroundPosition: '0% 50%' }}
                animate={{ backgroundPosition: '100% 50%' }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Story
              </motion.span>
            </h1>
            <motion.p
              variants={itemVariants}
              className="text-xl text-slate-400 mt-6 font-light max-w-2xl leading-relaxed"
            >
              Crafting intelligence solutions that transform tomorrow's challenges into strategic advantages.
            </motion.p>
          </motion.div>

          {/* Content Sections */}
          <motion.div className="space-y-8">
            {/* Who We Are Section */}
            <motion.section
              variants={sectionVariants}
              whileHover="hover"
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />

              <motion.div className="relative bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border border-primary/30 group-hover:border-primary/60 p-10 md:p-12 rounded-2xl shadow-xl group-hover:shadow-2xl group-hover:shadow-primary/20 transition-all duration-300 overflow-hidden">
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-primary/20 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />

                {/* Border glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 via-transparent to-secondary/20 opacity-0 group-hover:opacity-50 transition-opacity duration-300" />

                <div className="relative z-10 space-y-4">
                  <motion.h2
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-3xl md:text-4xl font-black text-slate-100 flex items-center gap-4 group-hover:text-white transition-colors"
                  >
                    <motion.span
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="w-3 h-3 bg-gradient-to-r from-primary to-secondary rounded-full shadow-lg shadow-primary/50"
                    />
                    Who We Are?
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="text-lg text-slate-300 leading-relaxed font-light group-hover:text-white transition-colors"
                  >
                    CyberJoar AI is a technology-driven company specializing in Artificial Intelligence,
                    Machine Learning, Data Analytics, Secure Full-Stack Development, and Cybersecurity.
                    <span className="block mt-4 text-slate-400">
                      With hands-on experience working alongside national security, law enforcement, and
                      enterprise leaders, we design and deliver scalable, secure, and intelligence-driven solutions
                      that redefine industry standards.
                    </span>
                  </motion.p>
                </div>
              </motion.div>
            </motion.section>

            {/* Mission Section - Premium styling */}
            <motion.section
              variants={sectionVariants}
              whileHover="hover"
              className="group relative"
            >
              <motion.div className="relative overflow-hidden rounded-2xl">
                {/* Animated gradient background */}
                <motion.div
                  animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
                  transition={{ duration: 15, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-br from-primary/40 via-secondary/20 to-transparent opacity-30 group-hover:opacity-50 transition-opacity duration-300"
                  style={{ backgroundSize: '400% 400%' }}
                />

                {/* Glass effect */}
                <div className="relative bg-slate-950/40 backdrop-blur-xl border border-primary/50 group-hover:border-primary/80 p-10 md:p-14 shadow-2xl group-hover:shadow-2xl group-hover:shadow-primary/30 transition-all duration-300">
                  {/* Top gradient line */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent origin-left"
                  />

                  <div className="relative space-y-6">
                    <motion.h2
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 }}
                      className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-100 to-white flex items-center gap-4"
                    >
                      <motion.span
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="w-3 h-3 bg-white rounded-full shadow-lg shadow-white/50"
                      />
                      Our Mission
                    </motion.h2>

                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                      className="text-2xl md:text-3xl font-black italic tracking-tight leading-relaxed text-white drop-shadow-lg"
                    >
                      "To create <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">digital advantage</span> through innovation, security, and actionable intelligence."
                    </motion.p>

                    {/* Decorative elements */}
                    <motion.div
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 3, repeat: Infinity }}
                      className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-tl from-primary/20 to-transparent rounded-tl-full blur-2xl pointer-events-none"
                    />
                  </div>
                </div>
              </motion.div>
            </motion.section>

            {/* Vision Section */}
            <motion.section
              variants={sectionVariants}
              whileHover="hover"
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 via-transparent to-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />

              <motion.div className="relative bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border border-secondary/30 group-hover:border-secondary/60 p-10 md:p-12 rounded-2xl shadow-xl group-hover:shadow-2xl group-hover:shadow-secondary/20 transition-all duration-300 overflow-hidden">
                {/* Corner accent */}
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-secondary/20 rounded-tr-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />

                {/* Border glow on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-secondary/20 via-transparent to-primary/20 opacity-0 group-hover:opacity-50 transition-opacity duration-300" />

                <div className="relative z-10 space-y-4">
                  <motion.h2
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="text-3xl md:text-4xl font-black text-slate-100 flex items-center gap-4 group-hover:text-white transition-colors"
                  >
                    <motion.span
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 2.5, repeat: Infinity }}
                      className="w-3 h-3 bg-gradient-to-r from-secondary to-primary rounded-full shadow-lg shadow-secondary/50"
                    />
                    Our Vision
                  </motion.h2>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="text-lg text-slate-300 leading-relaxed font-light group-hover:text-white transition-colors"
                  >
                    To be a global leader in delivering intelligence-driven digital advantage, where
                    innovation meets security, and data transforms into actionable insights.
                    <span className="block mt-4 text-slate-400">
                      We aspire to empower enterprises and institutions with AI-powered, secure, and scalable
                      solutions that shape a resilient, informed, and future-ready digital world.
                    </span>
                  </motion.p>

                  {/* Hover indicator */}
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                    className="flex items-center gap-2 text-secondary font-bold text-sm pt-4"
                  >
                    <span>Learn more</span>
                    <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </motion.div>
                </div>
              </motion.div>
            </motion.section>
          </motion.div>

          {/* Bottom accent line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
            className="mt-20 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent origin-left"
          />
        </motion.div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Enhanced text rendering */
        h1, h2, h3 {
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
        }

        /* Gradient animation helper */
        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
    </div>
  );
};

export default About;