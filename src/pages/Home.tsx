import { motion } from 'framer-motion';
import { Shield, Cpu, Database, Network, ArrowRight, Zap, Lock, LineChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import SatelliteBackground from '../components/ui/SatelliteBackground';

const Home = () => {
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null);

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
    hidden: { opacity: 0, x: -30, y: 10 },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.7,
        ease: 'easeOut',
      },
    },
  };

  const floatingVariants = {
    initial: { y: 0 },
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  const features = [
    {
      icon: <Cpu size={40} />,
      title: 'AI/ML Solutions',
      desc: 'Advanced frameworks in computer vision and NLP.',
      color: 'from-blue-500 to-cyan-500',
      badge: 'Next-Gen',
    },
    {
      icon: <Shield size={40} />,
      title: 'Cybersecurity',
      desc: 'Red & Blue Teaming, comprehensive security operations.',
      color: 'from-red-500 to-pink-500',
      badge: 'Enterprise',
    },
    {
      icon: <Database size={40} />,
      title: 'Data Analytics',
      desc: 'Transforming complex information into actionable clarity.',
      color: 'from-purple-500 to-indigo-500',
      badge: 'Real-Time',
    },
    {
      icon: <Network size={40} />,
      title: 'Narrative Intelligence',
      desc: 'Detecting disinformation and influence patterns.',
      color: 'from-green-500 to-emerald-500',
      badge: 'Advanced',
    },
  ];

  const statistic = [
    { label: 'Active Deployments', value: '500+' },
    { label: 'Threat Detection Rate', value: '99.8%' },
    { label: 'Systems Protected', value: '1000+' },
    { label: 'Response Time', value: '<2ms' },
  ];

  return (
    <div className="pt-24 min-h-screen relative overflow-hidden bg-slate-950">
      {/* Satellite Background Animation */}
      <SatelliteBackground />

      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-40 right-20 w-80 h-80 bg-secondary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-16 pb-32">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <motion.div
              initial="hidden"
              animate="visible"
              variants={containerVariants}
              className="space-y-8"
            >
              {/* Badge */}
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-3 px-5 py-3 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/40 hover:border-primary/80 transition-all group cursor-pointer relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
                <span className="relative w-3 h-3 rounded-full bg-gradient-to-r from-primary to-secondary animate-pulse shadow-lg shadow-primary/50" />
                <span className="relative text-primary text-sm font-bold tracking-widest">DEFENSE-GRADE AI SYSTEMS</span>
              </motion.div>

              {/* Main Heading */}
              <motion.div variants={itemVariants} className="space-y-4">
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-slate-100 via-primary to-slate-100">
                  Intelligence <br />
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary animate-pulse">Into Advantage</span>
                </h1>
              </motion.div>

              {/* Subheading */}
              <motion.p
                variants={itemVariants}
                className="text-lg md:text-xl text-slate-300 max-w-2xl font-light leading-relaxed"
              >
                Shaping Tomorrow's Intelligence. We've Got You Covered.
                <br />
                <span className="text-slate-400">
                  Innovation, Security, and Intelligence for the modern digital battlefield.
                </span>
              </motion.p>

              {/* CTA Buttons */}
              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/services"
                  className="group relative px-8 py-4 text-lg font-bold rounded-xl overflow-hidden inline-flex items-center justify-center gap-3 bg-gradient-to-r from-primary to-secondary hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 transform hover:scale-105"
                >
                  <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="relative z-10 text-white">Deploy Now</span>
                  <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/contact"
                  className="group relative px-8 py-4 text-lg font-bold rounded-xl overflow-hidden inline-flex items-center justify-center gap-2 border-2 border-secondary hover:bg-secondary/20 transition-all duration-300"
                >
                  <span className="relative z-10 text-secondary group-hover:text-white">Contact Command</span>
                  <ArrowRight size={20} className="relative z-10 text-secondary group-hover:text-white group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>

              {/* Quick Stats */}
              <motion.div
                variants={itemVariants}
                className="grid grid-cols-2 gap-4 pt-8 border-t border-slate-700/50"
              >
                {statistic.map((stat, idx) => (
                  <div key={idx} className="space-y-2 group cursor-default">
                    <p className="text-xs uppercase tracking-widest text-slate-500 font-bold group-hover:text-primary transition-colors">
                      {stat.label}
                    </p>
                    <p className="text-2xl font-black text-primary group-hover:scale-110 transition-transform origin-left">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Hero Image with Enhanced Effects */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              variants={floatingVariants}
              className="relative"
            >
              <motion.div
                animate={floatingVariants.animate}
                className="relative rounded-3xl overflow-hidden border-2 border-primary/40 shadow-2xl shadow-primary/20 group"
              >
                {/* Gradient border animation */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-transparent to-secondary opacity-0 group-hover:opacity-50 transition-opacity duration-300 rounded-3xl" />

                {/* Scanline effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent opacity-0 group-hover:opacity-100 animate-scanline pointer-events-none z-20" />

                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-secondary/15 mix-blend-overlay pointer-events-none z-10" />

                {/* Glowing elements */}
                <div className="absolute top-4 right-4 w-32 h-32 bg-primary/20 rounded-full blur-2xl animate-pulse z-5" />
                <div className="absolute bottom-8 left-8 w-40 h-40 bg-secondary/20 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '1.5s' }} />

                {/* Image */}
                <img
                  src="/img/hero_satellite_map.png"
                  alt="Tactical Satellite View"
                  className="w-full h-full object-cover opacity-95 group-hover:opacity-100 transition-opacity duration-500 group-hover:scale-110 transform duration-700 hue-rotate-[-160deg] contrast-125"
                />

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-primary/50 rounded-tl-2xl" />
                <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-primary/50 rounded-tr-2xl" />
                <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-primary/50 rounded-bl-2xl" />
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-primary/50 rounded-br-2xl" />
              </motion.div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-6 px-6 py-3 bg-gradient-to-r from-primary/80 to-secondary/80 rounded-full text-white font-bold text-sm backdrop-blur-md border border-primary/50 shadow-lg shadow-primary/40 z-20"
              >
                LIVE MONITORING
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 relative z-10">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-4 gap-6"
          >
            {statistic.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative bg-gradient-to-br from-slate-900/80 to-slate-800/80 border border-primary/20 hover:border-primary/50 p-8 rounded-2xl backdrop-blur-md hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <p className="text-sm uppercase tracking-widest text-slate-400 font-bold mb-2">
                    {stat.label}
                  </p>
                  <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary group-hover:from-white group-hover:to-primary transition-all">
                    {stat.value}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-32 relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 to-primary/5" />
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#f43f5e 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto text-center space-y-8"
          >
            <h2 className="text-5xl md:text-6xl font-black">
              Cybersecurity to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary">
                Narrative Intelligence
              </span>
            </h2>

            <p className="text-xl text-slate-300 leading-relaxed font-light">
              Driven by innovation, we specialize in AI, data analytics, and cybersecurity to create future-ready digital ecosystems.
              <br />
              <span className="text-slate-400">
                With hands-on experience working alongside national security, law enforcement, and enterprise leaders, we design and deliver scalable, secure, and intelligence-driven solutions.
              </span>
            </p>

            <Link
              to="/about"
              className="inline-flex items-center gap-3 text-primary hover:text-white transition-colors font-bold text-lg group relative"
            >
              <span className="relative z-10">Access Full Dossier</span>
              <ArrowRight size={24} className="group-hover:translate-x-2 group-hover:rotate-45 transition-all" />
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section className="py-32 relative z-10">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-6xl font-black mb-6 text-slate-100"
            >
              Core Capabilities
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-400 max-w-2xl mx-auto font-light"
            >
              Delivering secure, scalable, and intelligence-driven solutions across multiple domains.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                onMouseEnter={() => setHoveredFeature(i)}
                onMouseLeave={() => setHoveredFeature(null)}
                className="group relative h-full"
              >
                {/* Gradient border */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl p-[2px]`}
                >
                  <div className="absolute inset-0 bg-slate-950 rounded-2xl" />
                </div>

                <div className="relative h-full bg-gradient-to-br from-slate-900/90 to-slate-800/90 border border-slate-700/50 group-hover:border-transparent p-8 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 backdrop-blur-sm">
                  {/* Animated background gradient */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />

                  {/* Corner glow */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl" />

                  {/* Badge */}
                  <div className="relative z-10 mb-6 inline-flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${feature.color} animate-pulse`} />
                    <span className="text-xs uppercase tracking-widest font-bold text-slate-400 group-hover:text-white transition-colors">
                      {feature.badge}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className={`relative z-10 mb-6 w-16 h-16 rounded-xl flex items-center justify-center bg-gradient-to-br ${feature.color} text-white group-hover:scale-125 transition-transform duration-300 shadow-lg`}>
                    {feature.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-black mb-4 text-slate-100 relative z-10 group-hover:text-white transition-colors">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-400 relative z-10 font-light leading-relaxed group-hover:text-slate-300 transition-colors">
                    {feature.desc}
                  </p>

                  {/* CTA Link */}
                  <div className="relative z-10 mt-6 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="font-bold text-sm">Explore</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5" />
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(#a855f7 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto text-center space-y-8"
          >
            <h2 className="text-5xl md:text-6xl font-black text-slate-100">
              Ready to Deploy <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Advanced Intelligence?</span>
            </h2>

            <p className="text-xl text-slate-400 font-light">
              Join hundreds of organizations leveraging our cutting-edge solutions for strategic advantage.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-8"
            >
              <Link
                to="/contact"
                className="group relative px-10 py-4 text-lg font-bold rounded-xl overflow-hidden inline-flex items-center justify-center gap-3 bg-gradient-to-r from-primary to-secondary hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 transform hover:scale-105"
              >
                <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative z-10 text-white">Start Your Deployment</span>
                <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/services"
                className="group relative px-10 py-4 text-lg font-bold rounded-xl overflow-hidden inline-flex items-center justify-center gap-2 border-2 border-slate-600 hover:border-primary hover:bg-primary/10 transition-all duration-300"
              >
                <span className="relative z-10 text-slate-300 group-hover:text-white">View Services</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <style>{`
        @keyframes scanline {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(100%);
          }
        }

        .animate-scanline {
          animation: scanline 3s linear infinite;
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .group:hover {
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        /* Enhanced text effects */
        h1, h2 {
          letter-spacing: -0.02em;
        }

        /* Smooth hover states */
        a {
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        /* Gradient text animation */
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

export default Home;