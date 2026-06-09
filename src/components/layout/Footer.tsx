import { Mail, Phone, MapPin, Clock, MessageSquare, ArrowUp } from 'lucide-react';
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    'Web Development',
    'UI/UX Design',
    'Frontend Development',
    'Backend Development',
    'API Integration',
    'Responsive Design',
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Our Story', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Products', path: '/products' },
    { name: 'Contact', path: '/contact' },
  ];

  const socialLinks = [
    { icon: <FaGithub size={20} />, href: 'https://github.com/kinshukkush', label: 'GitHub', color: '#ffffff' },
    { icon: <FaLinkedin size={20} />, href: 'https://www.linkedin.com/company/cyberjoar', label: 'LinkedIn', color: '#0077B5' },
    { icon: <FaInstagram size={20} />, href: 'https://www.instagram.com/cyberjoarai/', label: 'Instagram', color: '#E1306C' },
    { icon: <Mail size={20} />, href: 'mailto:info@cyberjoar.com', label: 'Email', color: '#00f0ff' },
  ];

  const contactInfo = [
    { icon: <Mail size={18} />, label: 'Email', value: 'info@cyberjoar.com', href: 'mailto:info@cyberjoar.com' },
    { icon: <Phone size={18} />, label: 'Phone', value: '+91 95409 23402', href: 'tel:+919540923402' },
    { icon: <MapPin size={18} />, label: 'Location', value: 'Vatika Business Centre, Gurgaon, Haryana' },
    { icon: <Clock size={18} />, label: 'Availability', value: 'Mon-Fri, 11 AM - 7 PM IST' },
  ];

  return (
    <footer className="relative pt-20 pb-10 overflow-hidden bg-background border-t border-secondary/50">
      {/* Top Decoration */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00f0ff40] to-transparent" />

      {/* Ghost text background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 select-none text-slate-100">
        <span className="text-[15vw] font-black tracking-tighter" style={{ fontFamily: "'Raleway', sans-serif" }}>CYBERJOAR</span>
      </div>

      <div className="container-custom relative z-10">
        {/* CTA Section */}
        <div className="mb-20 text-center flex justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block p-8 rounded-3xl border border-secondary bg-secondary/30 backdrop-blur-xl max-w-4xl w-full"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-slate-100">Let's Work Together</h2>
            <p className="text-slate-300 mb-8 text-lg">Have a project in mind? I'd love to hear about it!</p>
            <Link to="/contact" className="btn-primary px-10 py-4 text-lg gap-2">
              <MessageSquare size={20} />
              Contact Us
            </Link>
          </motion.div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* About Column */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-slate-100">CyberJoar AI</h3>
            <p className="text-slate-300 leading-relaxed">
              A defense-grade technology company specializing in AI-powered cybersecurity and information warfare solutions.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#00f0ff10] flex items-center justify-center text-[#00f0ff]">
                🛡️
              </div>
              <p className="text-sm italic text-slate-400">Intelligence into Advantage</p>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-lg font-bold text-slate-100 mb-6 uppercase tracking-widest text-xs">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 group-hover:w-2 h-[1px] bg-primary transition-all duration-300" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-lg font-bold text-slate-100 mb-6 uppercase tracking-widest text-xs">Services</h4>
            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service} className="text-slate-400 hover:text-primary transition-colors flex items-center gap-2 cursor-default group">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary group-hover:bg-primary transition-all" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-lg font-bold text-slate-100 mb-6 uppercase tracking-widest text-xs">Get in Touch</h4>
            <ul className="space-y-6">
              {contactInfo.map((info, i) => (
                <li key={i} className="flex gap-4">
                  <div className="mt-1 text-primary opacity-60">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 mb-1">{info.label}</p>
                    {info.href ? (
                      <a href={info.href} className="text-slate-100 hover:text-primary transition-colors block font-medium">
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-slate-100 font-medium">{info.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-secondary flex flex-col md:flex-row items-center justify-between gap-8 relative">
          
          {/* Scroll to Top Button */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary/80 transition-all shadow-[0_0_15px_rgba(244,63,94,0.3)] hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(244,63,94,0.5)] z-20 group"
            aria-label="Scroll to top"
          >
            <ArrowUp size={24} className="group-hover:animate-bounce" />
          </button>

          <div className="text-slate-400 text-sm text-center md:text-left">
            <p>© {currentYear} <span className="text-slate-100 font-bold">CyberJoar AI</span>. All rights reserved.</p>
            <p className="mt-1">Developed by Kinshuk Saxena</p>
          </div>

          {/* Socials */}
          <div className="flex flex-col items-center md:items-end gap-3">
            <p className="text-xs uppercase tracking-widest text-slate-400">Follow us:</p>
            <div className="flex gap-4">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-secondary border border-secondary/50 flex items-center justify-center text-slate-400 hover:text-slate-100 hover:border-slate-100/40 transition-all group relative"
                  aria-label={link.label}
                >
                  {link.icon}
                  <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-secondary text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                    {link.label}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
