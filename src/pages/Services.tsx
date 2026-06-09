import { motion } from 'framer-motion';
import { BrainCircuit, Code, Eye, ShieldCheck, ArrowRight, Zap, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const Services = () => {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const services = [
    {
      icon: <BrainCircuit size={44} />,
      title: 'Artificial Intelligence & Machine Learning (AI/ML)',
      desc: 'Advanced frameworks in computer vision, NLP, and intelligent automation, enabling smarter decision-making and predictive insights.',
      color: 'from-blue-500 to-cyan-500',
      badge: 'INTELLIGENT',
      features: ['Computer Vision', 'NLP', 'Automation', 'Predictive Analytics'],
      index: 0,
    },
    {
      icon: <Code size={44} />,
      title: 'Secure & Scalable Development',
      desc: 'Cloud-native, resilient, and enterprise-grade systems, built to adapt seamlessly to evolving business needs.',
      color: 'from-purple-500 to-pink-500',
      badge: 'SCALABLE',
      features: ['Cloud-Native', 'Enterprise-Grade', 'Resilient', 'Full-Stack'],
      index: 1,
    },
    {
      icon: <Eye size={44} />,
      title: 'Narrative Intelligence & SOCMINT',
      desc: 'Detecting disinformation, influence patterns, and social media insights, strengthening awareness in complex information environments.',
      color: 'from-green-500 to-emerald-500',
      badge: 'INTELLIGENCE',
      features: ['Disinformation Detection', 'Social Insights', 'Pattern Analysis', 'Real-time Monitoring'],
      index: 2,
    },
    {
      icon: <ShieldCheck size={44} />,
      title: 'Cybersecurity – Red & Blue Teaming',
      desc: 'Comprehensive offensive and defensive security operations, ensuring resilience against evolving digital threats.',
      color: 'from-orange-500 to-red-500',
      badge: 'SECURITY',
      features: ['Red Teaming', 'Blue Teaming', 'Threat Detection', 'Compliance'],
      index: 3,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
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

      {/* Animated grid overlay */}
      <motion.div
        animate={{ opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(#f43f5e 1px, transparent 1px), linear-gradient(90deg, #f43f5e 1px, transparent 1px)',
          backgroundSize: '60px 60px',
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
            <span className="relative z-10">[ SYSTEM OPERATIONS ]</span>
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
                Services
              </motion.span>
            </h1>
          </motion.div>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed"
          >
            What We Do? Our core capabilities span{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary font-bold">
              AI/ML, Data Analytics, Development, Intelligence, and Cybersecurity
            </span>{' '}
            — delivering secure, scalable, and intelligence-driven solutions.
          </motion.p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              onMouseEnter={() => setHoveredService(index)}
              onMouseLeave={() => setHoveredService(null)}
              className="group relative h-full"
            >
              {/* Gradient border on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl p-[2px]`}
              >
                <div className="absolute inset-0 bg-slate-950 rounded-2xl" />
              </div>

              {/* Main card */}
              <div className="relative h-full bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl border border-slate-700/50 group-hover:border-transparent p-10 rounded-2xl shadow-xl group-hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col">
                {/* Top gradient line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${service.color} origin-left`}
                />

                {/* Corner glow */}
                <div
                  className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-2xl rounded-bl-full`}
                />

                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 mb-8"
                >
                  <Zap size={14} className="text-white" />
                  <span className="text-sm font-bold text-white tracking-wider">
                    {service.badge}
                  </span>
                </motion.div>

                {/* Icon */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className={`relative z-10 mb-6 w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${service.color} text-white shadow-lg group-hover:scale-125 group-hover:shadow-xl transition-all duration-300`}
                >
                  {service.icon}
                </motion.div>

                {/* Title */}
                <motion.h2
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25 + index * 0.1 }}
                  className="text-2xl font-black mb-4 relative z-10 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-primary transition-all"
                >
                  {service.title}
                </motion.h2>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="text-slate-400 leading-relaxed relative z-10 mb-6 font-light group-hover:text-slate-300 transition-colors flex-grow"
                >
                  {service.desc}
                </motion.p>

                {/* Features List */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35 + index * 0.1 }}
                  className="relative z-10 space-y-2 mb-6"
                >
                  {service.features.map((feature, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.35 + index * 0.1 + idx * 0.05 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle
                        size={16}
                        className={`text-transparent bg-clip-text bg-gradient-to-r ${service.color} flex-shrink-0`}
                      />
                      <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                        {feature}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* CTA Link */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="relative z-10"
                >
                  <motion.button
                    whileHover={{ x: 4 }}
                    className={`flex items-center gap-2 font-bold text-sm group/btn`}
                  >
                    <span className={`text-transparent bg-clip-text bg-gradient-to-r ${service.color}`}>
                      Learn More
                    </span>
                    <ArrowRight
                      size={16}
                      className={`text-transparent bg-clip-text bg-gradient-to-r ${service.color} group-hover/btn:translate-x-2 transition-transform`}
                    />
                  </motion.button>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Statistics Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-6xl mx-auto mb-24"
        >
          {[
            { label: 'Services', value: '4+' },
            { label: 'Expertise', value: '10+Y' },
            { label: 'Clients', value: '500+' },
            { label: 'Solutions', value: '1000+' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + idx * 0.1 }}
              className="group relative overflow-hidden rounded-2xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
              <div className="relative bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border border-slate-700/50 group-hover:border-primary/40 p-6 md:p-8 rounded-2xl text-center shadow-lg group-hover:shadow-xl transition-all">
                <p className="text-xs uppercase tracking-widest text-slate-500 font-bold mb-2">
                  {stat.label}
                </p>
                <p className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                  {stat.value}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <style>{`
        /* Smooth animations */
        * {
          transition: inherit;
        }

        /* Enhanced text rendering */
        h1, h2, h3 {
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
        }

        /* Scrollbar styling */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.5);
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #f43f5e, #a855f7);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #f43f5e, #a855f7);
          filter: brightness(1.2);
        }
      `}</style>
    </div>
  );
};

export default Services;