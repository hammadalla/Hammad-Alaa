import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  duration: string;
  description: string;
}

const experiences: Experience[] = [
  {
    id: 1,
    role: 'Frontend Developer',
    company: 'Mont Wolf Company',
    location: 'First gathering , Egypt',
    duration: '2025 - Present',
    description: 'Built responsive UI for the Gawazy project using React.js. Converted Figma designs into pixel-perfect, production-ready interfaces. Developed reusable components and integrated REST APIs. Improved performance and overall user experience.',
  },
  {
    id: 2,
    role: 'Frontend Developer , Web Designer',
    company: 'Idea World web Company.',
    location: 'Haram, Egypt',
    duration: '2022 - 2024',
    description: 'Developed and optimized responsive websites, improving page load performance and user engagement. Worked on 10+ projects in collaboration with designers and back-end developers. Improved UI performance and maintainability through refactoring and asset optimization.',
  },
  {
    id: 3,
    role: 'Front-End Development Instructor',
    company: 'Al-Hareefa Platform , Digital Egypt Pioneers Initiative',
    location: 'Online',
    duration: '2024 - 2025',
    description: 'Front-End Development Instructor at Al-Hareefa Platform, part of the Digital Egypt Pioneers Initiative under the patronage of the Ministry of Communications and Information Technology. I teach students web development skills and assist them in starting their careers as freelance front-end developers',
  },
];

const ExperienceSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="experience" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="section-container relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium text-sm uppercase tracking-wider mb-4">
            Career Path
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="gradient-text-static">Experience</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A journey through my professional career and the companies I've contributed to
          </p>
        </motion.div>

        {/* Timeline Container */}
        <div className="relative max-w-5xl mx-auto">
          {/* Desktop Center Line */}
          <motion.div 
            className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full hidden md:block"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={inView ? { scaleY: 1, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ transformOrigin: 'top' }}
          >
            {/* Glowing line */}
            <div className="w-full h-full bg-gradient-to-b from-primary via-primary/80 to-primary/20 rounded-full" />
            <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-primary via-primary/80 to-primary/20 rounded-full blur-sm" />
          </motion.div>

          {/* Mobile Left Line */}
          <motion.div 
            className="absolute left-4 sm:left-6 w-0.5 h-full md:hidden"
            initial={{ scaleY: 0, opacity: 0 }}
            animate={inView ? { scaleY: 1, opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.2 }}
            style={{ transformOrigin: 'top' }}
          >
            <div className="w-full h-full bg-gradient-to-b from-primary via-primary/80 to-primary/20 rounded-full" />
            <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-primary via-primary/80 to-primary/20 rounded-full blur-sm" />
          </motion.div>

          {/* Experience Items */}
          <div className="space-y-8 md:space-y-12">
            {experiences.map((exp, index) => {
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={exp.id}
                  initial={{ opacity: 0, y: 50 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                  className="relative"
                >
                  {/* Desktop Layout */}
                  <div className={`hidden md:flex items-center gap-8 ${isEven ? 'flex-row' : 'flex-row-reverse'}`}>
                    {/* Content Card */}
                    <div className={`w-[calc(50%-2rem)] ${isEven ? 'text-right' : 'text-left'}`}>
                      <motion.div
                        className="group relative p-6 lg:p-8 rounded-2xl bg-card/40 backdrop-blur-xl border border-border/50 hover:border-primary/50 transition-all duration-500"
                        whileHover={{ y: -5, scale: 1.02 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      >
                        {/* Glassmorphism glow */}
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        
                        {/* Outer glow on hover */}
                        <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-primary/20 to-primary/10 opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 -z-10" />

                        <div className="relative">
                          {/* Date */}
                          <div className={`flex items-center gap-2 mb-3 ${isEven ? 'justify-end' : 'justify-start'}`}>
                            <Calendar size={14} className="text-primary" />
                            <span className="text-sm font-semibold text-primary tracking-wide">{exp.duration}</span>
                          </div>

                          {/* Role */}
                          <h3 className="font-display text-xl lg:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                            {exp.role}
                          </h3>

                          {/* Company & Location */}
                          <div className={`flex flex-wrap items-center gap-3 mb-4 text-xs ${isEven ? 'justify-end' : 'justify-start'}`}>
                            <div className="flex items-center gap-1.5">
                              <Briefcase size={14} className="text-muted-foreground" />
                              <span className="text-muted-foreground font-medium text-xs">{exp.company}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <MapPin size={14} className="text-muted-foreground" />
                              <span className="text-muted-foreground text-xs">{exp.location}</span>
                            </div>
                          </div>

                          {/* Description */}
                          <p className="text-muted-foreground text-sm lg:text-base leading-relaxed">
                            {exp.description}
                          </p>
                        </div>
                      </motion.div>
                    </div>

                    {/* Timeline Node - Desktop */}
                    <div className="relative flex items-center justify-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={inView ? { scale: 1 } : {}}
                        transition={{ duration: 0.4, delay: 0.4 + index * 0.15, type: "spring" }}
                        className="relative z-10"
                      >
                        {/* Outer glow ring */}
                        <div className="absolute inset-0 w-5 h-5 rounded-full bg-primary/30 animate-ping" style={{ animationDuration: '2s' }} />
                        {/* Middle glow */}
                        <div className="absolute -inset-1 rounded-full bg-primary/20 blur-sm" />
                        {/* Core dot */}
                        <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary to-primary/80 border-2 border-background shadow-lg shadow-primary/50" />
                      </motion.div>
                    </div>

                    {/* Spacer */}
                    <div className="w-[calc(50%-2rem)]" />
                  </div>

                  {/* Mobile Layout */}
                  <div className="md:hidden flex gap-4 sm:gap-6 pl-4 sm:pl-6">
                    {/* Timeline Node - Mobile */}
                    <div className="relative flex-shrink-0">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={inView ? { scale: 1 } : {}}
                        transition={{ duration: 0.4, delay: 0.4 + index * 0.15, type: "spring" }}
                        className="relative z-10"
                      >
                        <div className="absolute inset-0 w-4 h-4 rounded-full bg-primary/30 animate-ping" style={{ animationDuration: '2s' }} />
                        <div className="absolute -inset-0.5 rounded-full bg-primary/20 blur-sm" />
                        <div className="w-4 h-4 rounded-full bg-gradient-to-br from-primary to-primary/80 border-2 border-background shadow-lg shadow-primary/50" />
                      </motion.div>
                    </div>

                    {/* Content Card - Mobile */}
                    <motion.div
                      className="group relative flex-1 p-5 sm:p-6 rounded-2xl bg-card/40 backdrop-blur-xl border border-border/50 active:border-primary/50 transition-all duration-300"
                      whileTap={{ scale: 0.98 }}
                    >
                      {/* Glassmorphism glow */}
                      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/10 via-transparent to-primary/5 opacity-0 group-active:opacity-100 transition-opacity duration-300" />

                      <div className="relative">
                        {/* Date */}
                        <div className="flex items-center gap-2 mb-3">
                          <Calendar size={14} className="text-primary" />
                          <span className="text-sm font-semibold text-primary tracking-wide">{exp.duration}</span>
                        </div>

                        {/* Role */}
                        <h3 className="font-display text-lg sm:text-xl font-bold text-foreground mb-2">
                          {exp.role}
                        </h3>

                        {/* Company & Location */}
                        <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3 text-sm">
                          <div className="flex items-center gap-1.5">
                            <Briefcase size={14} className="text-muted-foreground" />
                            <span className="text-muted-foreground font-medium">{exp.company}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin size={14} className="text-muted-foreground" />
                            <span className="text-muted-foreground">{exp.location}</span>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {exp.description}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Timeline End Dot */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 1 }}
            className="absolute bottom-0 left-4 sm:left-6 md:left-1/2 md:-translate-x-1/2 w-3 h-3 rounded-full bg-primary/50 blur-sm"
          />
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
