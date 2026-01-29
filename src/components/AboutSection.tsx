import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Palette, Zap, Users, Coffee, Award } from 'lucide-react';
import about from '@/assets/Whisk_5d3550d63c038c7b85e49856e315dcd1dr.png';

const stats = [
  { icon: Code2, label: 'Projects Completed', value: '20+' },
  { icon: Users, label: 'Happy Clients', value: '20+' },
  { icon: Award, label: 'Years Experience', value: '2+' },
];

const AboutSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="about" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />

      <div className="section-container relative z-10">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {/* Section Header */}
          <motion.div variants={itemVariants} className="text-center mb-16">
            <span className="text-primary font-medium text-sm uppercase tracking-wider">
              About Me
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
              <span className="gradient-text-static">Who I Am</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Passionate developer with a love for creating exceptional digital experiences
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left - Image/Visual */}
            <motion.div variants={itemVariants} className="relative">
              <div className="relative aspect-square max-w-md mx-auto">
                {/* Decorative elements */}
                <motion.div
                  className="absolute -top-4 -left-4 w-24 h-24 border-2 border-primary/30 rounded-2xl"
                  animate={{ rotate: [0, 5, 0] }}
                  transition={{ duration: 6, repeat: Infinity }}
                />
                <motion.div
                  className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-secondary/30 rounded-full"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />

                {/* Main Image Container */}
                <div className="relative w-full h-full rounded-3xl overflow-hidden glass-card p-2">
                  <div className="w-full h-full rounded-2xl bg-gradient-to-br from-primary/20 via-card to-secondary/20 flex items-center justify-center">
                    <div className="text-center p-8">
                      <motion.div
                        className="w-40 h-100 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center"
                        whileHover={{ scale: 1.9, rotate: 360, transition: { duration: 0.4 } }}
                      >
                        {/* <span className="text-5xl font-display font-bold text-white-foreground">
                          HA
                        </span> */}

                        <img src={about} className='rounded-full' alt="" />

                      </motion.div>
                      <p className="text-muted-foreground">
                        Front-End Developer
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating badges */}
                <motion.div
                  className="absolute top-8 -right-4 px-4 py-2 rounded-full glass-card border border-primary/30 text-sm font-medium"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  <Palette className="inline w-4 h-4 mr-2 text-primary" />
                  UI/UX
                </motion.div>
                <motion.div
                  className="absolute bottom-8 -left-4 px-4 py-2 rounded-full glass-card border border-secondary/30 text-sm font-medium"
                  animate={{ y: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <Zap className="inline w-4 h-4 mr-2 text-secondary" />
                  Performance
                </motion.div>
              </div>
            </motion.div>

            {/* Right - Content */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="font-display text-2xl md:text-3xl font-bold">
                Building the future of the web,{' '}
                <span className="gradient-text-static">one pixel at a time</span>
              </h3>

              <div className="space-y-1 text-muted-foreground text-sm leading-relaxed">
                <p>
                  I’m a Front-End Developer with hands-on experience working as a freelancer and as part of in-house teams at two companies. I focus on building clean, visually consistent user interfaces and turning designs into responsive, production-ready web experiences.
                </p>
                <p>
                  My work is mainly UI-driven — I care about layout accuracy, smooth interactions, and making sure every component behaves well across different screen sizes. I enjoy working with React and modern CSS to create interfaces that feel simple, fast, and intuitive.
                </p>
                <p>
                  Having worked with designers and back-end developers, I understand the importance of writing maintainable code and delivering interfaces that are easy to integrate and scale.
                </p>
              </div>

              {/* Quick Facts */}
              <div className="grid grid-cols-3 gap-4 pt-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    className="glass-card rounded-xl p-3 text-center group hover:border-primary/30 transition-all duration-300"
                    whileHover={{ scale: 1.02, y: -5 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <stat.icon className="w-6 h-6 mx-auto mb-2 text-primary group-hover:scale-110 transition-transform" />
                    <div className="text-2xl font-bold font-display gradient-text-static">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
