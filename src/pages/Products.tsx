import { motion } from 'framer-motion';
import { Activity, Search, Mic, Globe, ArrowRight, Zap } from 'lucide-react';
import { useState } from 'react';

const Products = () => {
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  const products = [
    {
      id: 'mimir',
      icon: <Activity size={40} />,
      name: 'MIMIR',
      subtitle: 'Predictive Analysis of Security Ecosystem',
      desc: 'MIMIR uses advanced machine learning to analyze security signals, identify hidden patterns, and forecast potential breaches — empowering proactive defense across your cyber landscape.',
      image: '/img/mimir_asset.png',
      color: 'from-blue-500 to-cyan-500',
      badge: 'PREDICTIVE AI',
      features: ['ML-Powered', 'Real-time', 'Proactive'],
    },
    {
      id: 'odin',
      icon: <Search size={40} />,
      name: 'ODIN',
      subtitle: 'Your Personal Agent to Find the Data You Want',
      desc: 'ODIN searches across structured and unstructured data sources to deliver precise, actionable insights — turning complex information into clarity within seconds.',
      image: '/img/odin_asset.png',
      color: 'from-purple-500 to-pink-500',
      badge: 'INTELLIGENT SEARCH',
      features: ['Multi-source', 'Precise', 'Instant'],
    },
    {
      id: 'wrap',
      icon: <Mic size={40} />,
      name: 'WRAP',
      subtitle: 'Your Voice-Based Agent',
      desc: 'WRAP transforms the way you interact with your security systems through intuitive voice control — enabling instant access, response, and reporting with natural conversation.',
      image: '/img/wrap_asset.png',
      color: 'from-green-500 to-emerald-500',
      badge: 'VOICE CONTROL',
      features: ['Voice-enabled', 'Intuitive', 'Responsive'],
    },
    {
      id: 'rovi',
      icon: <Globe size={40} />,
      name: 'Rov-I',
      subtitle: 'Analytics Based on OSINT, ADINT, and Breach Data',
      desc: 'Rov-I integrates open-source, adversarial, and breach intelligence to map digital threats, profile actors, and deliver deep situational awareness in real time.',
      image: '/img/rovi_asset.png',
      color: 'from-orange-500 to-red-500',
      badge: 'THREAT INTELLIGENCE',
      features: ['OSINT', 'Real-time', 'Comprehensive'],
    },
  ];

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
      transition: {
        duration: 0.7,
        ease: [0.23, 0.86, 0.39, 0.96],
      },
    },
  };

  return (
    <div className="relative min-h-screen pt-40 pb-32 overflow-hidden bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      {/* Animated background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-10 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.15, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-40 left-40 w-80 h-80 bg-secondary/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ opacity: [0.1, 0.25, 0.1] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute top-1/3 right-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
        />
      </div>

      {/* Grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: 'radial-gradient(rgba(244,63,94,0.1) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }}
      />

      <div className="container-custom relative z-10">
        {/* Header Section */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="text-center mb-24"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-primary/40 text-white text-xs tracking-widest font-bold mb-8 bg-gradient-to-r from-primary/20 to-secondary/20 hover:border-primary/80 transition-all group overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            <motion.span
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative w-2 h-2 bg-primary rounded-full"
            />
            <span className="relative z-10">CUTTING-EDGE SOLUTIONS</span>
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants} className="mb-8">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight">
              <span className="text-slate-100">Our</span>
              <br />
              <motion.span
                className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary"
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Products
              </motion.span>
            </h1>
          </motion.div>

          {/* Subheading */}
          <motion.p variants={itemVariants} className="text-2xl text-slate-400 font-light max-w-3xl mx-auto leading-relaxed">
            Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary font-bold">Trust</span> in Every Byte
          </motion.p>
        </motion.div>

        {/* Products Section */}
        <div className="space-y-32 max-w-7xl mx-auto">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredProduct(product.id)}
              onMouseLeave={() => setHoveredProduct(null)}
              className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Product Info Section */}
              <motion.div
                className="lg:w-1/2 space-y-6"
                initial={{ opacity: 0, x: index % 2 !== 0 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                {/* Product Header Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-4 group"
                >
                  <div className={`relative p-4 rounded-2xl bg-gradient-to-br ${product.color} text-white shadow-lg group-hover:scale-110 group-hover:shadow-2xl transition-all duration-300`}>
                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                    <div className="relative z-10">{product.icon}</div>
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-4xl md:text-5xl font-black text-white group-hover:text-primary transition-colors">
                      {product.name}
                    </h2>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 }}
                      className={`h-1 bg-gradient-to-r ${product.color} rounded-full`}
                    />
                  </div>
                </motion.div>

                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 mb-6"
                >
                  <Zap size={14} className="text-white" />
                  <span className="text-sm font-bold text-white">
                    {product.badge}
                  </span>
                </motion.div>

                {/* Subtitle */}
                <motion.h3
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className={`text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${product.color}`}
                >
                  {product.subtitle}
                </motion.h3>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35 }}
                  className="text-lg text-slate-400 leading-relaxed font-light"
                >
                  {product.desc}
                </motion.p>

                {/* Features List */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="flex flex-wrap gap-3 pt-4"
                >
                  {product.features.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + idx * 0.05 }}
                      className={`px-4 py-2 rounded-lg bg-gradient-to-r ${product.color} bg-opacity-10 border border-opacity-30 border-current text-sm font-semibold text-slate-300 hover:text-white hover:bg-opacity-20 transition-all`}
                    >
                      {feature}
                    </motion.div>
                  ))}
                </motion.div>

                {/* CTA Button */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.45 }}
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`group relative px-8 py-4 font-bold text-lg rounded-xl overflow-hidden text-white bg-gradient-to-r ${product.color} hover:shadow-2xl transition-all`}
                  >
                    <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="relative z-10 flex items-center gap-3">
                      Initialize System
                      <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </span>
                  </motion.button>
                </motion.div>
              </motion.div>

              {/* Product Image Section */}
              <motion.div
                className="lg:w-1/2 w-full"
                initial={{ opacity: 0, x: index % 2 !== 0 ? -40 : 40, scale: 0.9 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="group relative rounded-3xl overflow-hidden border border-slate-700/50 shadow-2xl">
                  {/* Gradient border on hover */}
                  <motion.div
                    animate={{
                      opacity: hoveredProduct === product.id ? 0.5 : 0,
                    }}
                    className={`absolute inset-0 bg-gradient-to-r ${product.color} opacity-0 transition-opacity rounded-3xl z-50 pointer-events-none`}
                  />

                  {/* Main container */}
                  <div className="relative aspect-video bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl overflow-hidden">
                    {/* Image */}
                    <motion.img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover mix-blend-screen opacity-85 group-hover:opacity-100 transition-opacity duration-500 hue-rotate-[-160deg] contrast-125"
                      animate={{ 
                        scale: hoveredProduct === product.id ? 1.05 : 1
                      }}
                      transition={{ duration: 0.5 }}
                    /><motion.div
                      animate={{
                        opacity: hoveredProduct === product.id ? 0.3 : 0.05,
                      }}
                      className="absolute inset-0 bg-gradient-to-b from-primary/20 via-transparent to-transparent pointer-events-none"
                    />

                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-primary/50 rounded-tl-2xl group-hover:border-primary transition-colors" />
                    <div className="absolute top-0 right-0 w-12 h-12 border-t-2 border-r-2 border-primary/50 rounded-tr-2xl group-hover:border-primary transition-colors" />
                    <div className="absolute bottom-0 left-0 w-12 h-12 border-b-2 border-l-2 border-primary/50 rounded-bl-2xl group-hover:border-primary transition-colors" />
                    <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-primary/50 rounded-br-2xl group-hover:border-primary transition-colors" />

                    {/* Inner ring */}
                    <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl pointer-events-none" />

                    {/* Glow effect on hover */}
                    <motion.div
                      animate={{
                        opacity: hoveredProduct === product.id ? 1 : 0,
                      }}
                      className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-10 pointer-events-none`}
                    />
                  </div>

                  {/* Floating badge */}
                  <motion.div
                    animate={{
                      y: hoveredProduct === product.id ? -20 : 0,
                      opacity: hoveredProduct === product.id ? 1 : 0.7,
                    }}
                    className={`absolute -top-6 -right-6 px-5 py-2 bg-gradient-to-r ${product.color} text-white font-bold text-sm rounded-full z-40 shadow-lg`}
                  >
                    Live
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

      </div>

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

        /* Smooth transitions */
        * {
          transition: inherit;
        }

        /* Enhanced text rendering */
        h1, h2, h3 {
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
        }
      `}</style>
    </div>
  );
};

export default Products;