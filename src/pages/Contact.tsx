import { motion } from 'framer-motion';
import { MapPin, Mail, Phone, Send, ArrowRight, CheckCircle } from 'lucide-react';
import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const contactInfo = [
    {
      icon: <MapPin size={24} />,
      title: "Our Location",
      details: "Vatika Business Centre, Gurgaon, Haryana 122002, IN",
      href: "https://maps.google.com/?q=Vatika+Business+Centre,+Gurgaon",
      color: "from-blue-500 to-cyan-500",
      badge: "HQ",
    },
    {
      icon: <Mail size={24} />,
      title: "Email Us",
      details: "info@cyberjoar.com",
      href: "mailto:info@cyberjoar.com",
      color: "from-purple-500 to-pink-500",
      badge: "24/7",
    },
    {
      icon: <Phone size={24} />,
      title: "Call Us",
      details: "+91 95409 23402",
      href: "tel:+919540923402",
      color: "from-green-500 to-emerald-500",
      badge: "LIVE",
    },
  ];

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
        duration: 0.7,
        ease: [0.23, 0.86, 0.39, 0.96],
      },
    },
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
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
          className="absolute bottom-20 left-40 w-80 h-80 bg-secondary/15 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 12, repeat: Infinity }}
          className="absolute top-1/2 right-1/4 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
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
          className="text-center mb-20"
        >
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-3 px-5 py-3 rounded-full border border-primary/40 text-primary text-xs tracking-widest font-bold mb-8 bg-gradient-to-r from-primary/10 to-secondary/10 hover:border-primary/80 transition-all group overflow-hidden relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/20 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity" />
            <motion.span
              animate={{ scale: [1, 1.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="relative w-2 h-2 bg-primary rounded-full"
            />
            <span className="relative z-10">[ SECURE COMM CHANNEL ]</span>
          </motion.div>

          {/* Heading */}
          <motion.div variants={itemVariants} className="mb-6">
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight">
              <span className="text-slate-100">Get in</span>
              <br />
              <motion.span
                className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary"
                animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Touch
              </motion.span>
            </h1>
          </motion.div>

          {/* Subheading */}
          <motion.p
            variants={itemVariants}
            className="text-xl text-slate-400 max-w-3xl mx-auto font-light leading-relaxed"
          >
            Have a question or want to learn more about our AI-driven security solutions?
            <br />
            <span className="text-slate-500">Reach out to us and our team will get back to you shortly.</span>
          </motion.p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
          {/* Contact Info Section */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="space-y-6"
          >
            <motion.h2
              variants={itemVariants}
              className="text-3xl md:text-4xl font-black text-white mb-8"
            >
              Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Information</span>
            </motion.h2>

            {/* Contact Cards */}
            <motion.div variants={containerVariants} className="space-y-5">
              {contactInfo.map((info, idx) => (
                <motion.a
                  key={idx}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  variants={itemVariants}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="group relative overflow-hidden"
                >
                  {/* Gradient border on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${info.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl p-[2px]`}>
                    <div className="absolute inset-0 bg-slate-950 rounded-2xl" />
                  </div>

                  <div className="relative bg-gradient-to-br from-slate-900/80 to-slate-800/80 backdrop-blur-xl border border-slate-700/50 group-hover:border-transparent p-7 rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300 overflow-hidden">
                    {/* Corner glow */}
                    <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${info.color} opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-2xl rounded-bl-full`} />

                    {/* Badge */}
                    <div className="absolute top-4 right-4 px-3 py-1 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/40 rounded-full text-xs font-bold text-primary group-hover:from-primary/40 group-hover:to-secondary/40 transition-all">
                      {info.badge}
                    </div>

                    <div className="relative z-10 flex items-start gap-5">
                      {/* Icon Container */}
                      <div className={`flex-shrink-0 p-4 rounded-xl bg-gradient-to-br ${info.color} text-white shadow-lg group-hover:scale-110 group-hover:shadow-xl transition-all duration-300`}>
                        {info.icon}
                      </div>

                      {/* Text Content */}
                      <div className="flex-grow">
                        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-primary transition-all">
                          {info.title}
                        </h3>
                        <p className="text-slate-400 font-medium group-hover:text-slate-300 transition-colors break-all">
                          {info.details}
                        </p>
                        <div className="flex items-center gap-2 text-primary text-sm font-bold mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <span>Open in app</span>
                          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.a>
              ))}
            </motion.div>

            {/* Map Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="rounded-2xl overflow-hidden border border-primary/30 shadow-2xl shadow-primary/10 h-[300px] w-full mt-8 group"
            >
              <div className="relative w-full h-full overflow-hidden">
                <motion.div
                  initial={{ scale: 1.1, filter: 'brightness(0.8)' }}
                  whileInView={{ scale: 1, filter: 'brightness(1)' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="w-full h-full"
                >
                  <iframe
                    src="https://maps.google.com/maps?q=Vatika%20Business%20Centre,%20Gurgaon,%20Haryana&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{
                      border: 0,
                      filter: 'invert(90%) hue-rotate(180deg) contrast(1.1) saturate(0.8)',
                    }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Company Location Map"
                    className="group-hover:scale-110 transition-transform duration-700"
                  />
                </motion.div>

                {/* Map overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form Section */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            <motion.form
              onSubmit={handleSubmit}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="group relative"
            >
              {/* Form background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl blur-xl" />

              <div className="relative bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-xl border border-slate-700/50 group-hover:border-primary/40 p-8 md:p-10 rounded-3xl shadow-xl group-hover:shadow-2xl group-hover:shadow-primary/20 transition-all duration-300 overflow-hidden">
                {/* Animated border gradient */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-primary/50 via-transparent to-secondary/50 opacity-0 group-hover:opacity-20 transition-opacity" />

                {/* Top accent line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 }}
                  className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent origin-left"
                />

                <div className="relative z-10">
                  {/* Form Header */}
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 }}
                    className="mb-8"
                  >
                    <h2 className="text-3xl md:text-4xl font-black text-white mb-2 flex items-center gap-3">
                      <motion.span
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="w-3 h-3 bg-gradient-to-r from-primary to-secondary rounded-full shadow-lg shadow-primary/50"
                      />
                      {submitted ? 'Message Sent!' : 'Transmit Message'}
                    </h2>
                    <p className="text-slate-400 font-light">
                      {submitted ? 'Thank you for reaching out. We\'ll be in touch soon.' : 'Fill in the details below and we\'ll get back to you.'}
                    </p>
                  </motion.div>

                  {/* Form Fields */}
                  <div className="space-y-6">
                    {/* Name Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                    >
                      <label className="block text-sm font-bold text-slate-300 mb-3 uppercase tracking-wide">
                        Full Name
                      </label>
                      <div className="relative group/input">
                        <input
                          type="text"
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          onFocus={() => setFocusedField('name')}
                          onBlur={() => setFocusedField(null)}
                          className="w-full bg-slate-950/50 border border-slate-700/50 group-hover/input:border-primary/30 focus:border-primary rounded-xl px-5 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all duration-300"
                        />
                        <motion.div
                          animate={{ scaleX: focusedField === 'name' ? 1 : 0 }}
                          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent origin-left"
                        />
                      </div>
                    </motion.div>

                    {/* Email Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.55 }}
                    >
                      <label className="block text-sm font-bold text-slate-300 mb-3 uppercase tracking-wide">
                        Email Address
                      </label>
                      <div className="relative group/input">
                        <input
                          type="email"
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          className="w-full bg-slate-950/50 border border-slate-700/50 group-hover/input:border-primary/30 focus:border-primary rounded-xl px-5 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all duration-300"
                        />
                        <motion.div
                          animate={{ scaleX: focusedField === 'email' ? 1 : 0 }}
                          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent origin-left"
                        />
                      </div>
                    </motion.div>

                    {/* Message Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 }}
                    >
                      <label className="block text-sm font-bold text-slate-300 mb-3 uppercase tracking-wide">
                        Message
                      </label>
                      <div className="relative group/input">
                        <textarea
                          rows={4}
                          placeholder="Enter your message here..."
                          value={formData.message}
                          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                          onFocus={() => setFocusedField('message')}
                          onBlur={() => setFocusedField(null)}
                          className="w-full bg-slate-950/50 border border-slate-700/50 group-hover/input:border-primary/30 focus:border-primary rounded-xl px-5 py-3.5 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all duration-300 resize-none"
                        />
                        <motion.div
                          animate={{ scaleX: focusedField === 'message' ? 1 : 0 }}
                          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent origin-left"
                        />
                      </div>
                    </motion.div>

                    {/* Submit Button */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.65 }}
                      className="pt-2"
                    >
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full relative overflow-hidden group/btn"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-100 group-hover/btn:opacity-90 transition-opacity" />
                        <div className="relative bg-gradient-to-r from-primary to-secondary px-8 py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-3 hover:shadow-2xl hover:shadow-primary/40 transition-all">
                          {submitted ? (
                            <>
                              <CheckCircle size={22} />
                              <span>Message Sent Successfully!</span>
                            </>
                          ) : (
                            <>
                              <Send size={22} />
                              <span>Send Message</span>
                            </>
                          )}
                        </div>
                      </motion.button>
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.form>
          </motion.div>
        </div>
      </div>

      <style>{`
        /* Smooth animations */
        * {
          transition: inherit;
        }

        /* Enhanced input focus state */
        input:focus,
        textarea:focus {
          box-shadow: 0 0 20px rgba(244, 63, 94, 0.2);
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

export default Contact;