import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Mail, MapPin, Phone, Github, Linkedin, Twitter, Copy, Check, Facebook, MessageCircle, Send, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const WEB3FORMS_ACCESS_KEY = 'b36c7be5-8ddd-4f33-95bc-a0b254cf2eae';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'eng.hammadalaa@gmail.com',
    href: 'mailto:eng.hammadalaa@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+20 1122340835',
    href: 'tel:+201122340835',
  },
];

const socialLinks = [
  { icon: Github, href: 'https://github.com/hammadalla', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/hammad-alaa-elden/', label: 'LinkedIn' },
  { icon: Facebook, href: 'https://www.facebook.com/hammadalaa.hammad', label: 'Facebook' },
  { icon: MessageCircle, href: 'https://wa.me/201122340835', label: 'WhatsApp' },
];

const ContactSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Portfolio contact from ${formData.name}`,
          from_name: 'Hammad Alaa Portfolio',
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Message sent! I'll get back to you soon.");
        setFormData({ name: '', email: '', message: '' });
      } else {
        toast.error('Something went wrong. Please try again or email me directly.');
      }
    } catch {
      toast.error('Network error. Please try again or email me directly.');
    } finally {
      setIsSending(false);
    }
  };

  const handleCopy = async (value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedValue(value);
    toast.success('Copied to clipboard!');
    setTimeout(() => setCopiedValue(null), 2000);
  };

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-secondary/5 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-mesh-gradient opacity-30 pointer-events-none" />

      <div className="section-container relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            Get in Touch
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="gradient-text-static">Let's Work Together</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how I can help bring your ideas to life.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {/* Contact Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-2 gap-6 mb-12"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="group relative p-6 rounded-2xl glass-card border border-border/50 hover:border-primary/50 transition-all duration-300 text-center"
                whileHover={{ y: -5 }}
              >
                {/* Glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div className="relative">
                  <div className="inline-flex p-4 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 text-primary mb-4 group-hover:from-primary group-hover:to-secondary group-hover:text-primary-foreground transition-all duration-300">
                    <info.icon size={24} />
                  </div>

                  <p className="text-sm text-muted-foreground mb-1">{info.label}</p>

                  {info.href ? (
                    <a
                      href={info.href}
                      className="font-medium text-foreground hover:text-primary transition-colors block mb-3"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="font-medium text-foreground mb-3">{info.value}</p>
                  )}

                  <motion.button
                    onClick={() => handleCopy(info.value)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-muted/50 text-muted-foreground hover:bg-primary/20 hover:text-primary transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {copiedValue === info.value ? (
                      <>
                        <Check size={12} />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy size={12} />
                        Copy
                      </>
                    )}
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="relative p-8 rounded-2xl glass-card border border-border/50 mb-12"
          >
            <h4 className="font-display text-lg font-semibold mb-6 text-center">
              Send me a message
            </h4>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all duration-300"
                />
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Your email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all duration-300"
                />
              </div>
              <textarea
                name="message"
                required
                rows={5}
                placeholder="Your message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all duration-300 resize-none"
              />
              <div className="text-center">
                <motion.button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold text-lg hover:opacity-90 transition-all duration-300 disabled:opacity-60"
                  whileHover={{ scale: isSending ? 1 : 1.05 }}
                  whileTap={{ scale: isSending ? 1 : 0.95 }}
                >
                  {isSending ? (
                    <>
                      <Loader2 size={20} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="text-center"
          >
            <h4 className="font-display text-lg font-semibold mb-6">
              Connect with me
            </h4>
            <div className="flex justify-center gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative p-4 rounded-xl glass-card border border-border/50 hover:border-primary/50 text-muted-foreground hover:text-primary transition-all duration-300"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  aria-label={social.label}
                >
                  {/* Glow effect */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 neon-glow transition-opacity duration-300 pointer-events-none" />
                  <social.icon size={24} className="relative z-10" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Call to Action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-16 text-center"
          >
            <p className="text-muted-foreground mb-6">
              Prefer email? Send me a message directly.
            </p>
            <motion.a
              href="mailto:eng.hammadalaa@gmail.com"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold text-lg hover:opacity-90 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Mail size={20} />
              Send an Email
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
