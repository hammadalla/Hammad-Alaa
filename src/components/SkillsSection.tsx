import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiGit,
  SiGithub,
  SiFigma,
  SiVercel,
  SiVite,
  SiRedux,
  SiPhoton,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiJquery,
  SiAdobe,
  SiFramer,
} from 'react-icons/si';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface Skill {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
  colorClass: string;
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend',
    colorClass: 'from-primary to-primary/50',
    skills: [
      { name: 'React', icon: SiReact },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'Redux', icon: SiRedux },
      { name: 'Vite', icon: SiVite },
      { name: 'HTML 5', icon: SiHtml5 },
      { name: 'CSS', icon: SiCss3 },
      { name: 'Bootstrap', icon: SiBootstrap },
      { name: 'jQuery', icon: SiJquery },
      { name: 'Framer', icon: SiFramer },
    ],
  },
  {
    title: 'Tools',
    colorClass: 'from-accent to-accent/50',
    skills: [
      { name: 'Git', icon: SiGit },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Figma', icon: SiFigma },
      { name: 'Photoshop', icon: SiPhoton },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Adobe XD', icon: SiAdobe },
    ],
  },
];

const SkillsSection = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section id="skills" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-50 pointer-events-none" />

      <div className="section-container relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm uppercase tracking-wider">
            My Expertise
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="gradient-text-static">Skills & Technologies</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Technologies I work with to bring ideas to life
          </p>
        </motion.div>

        {/* Skill Categories */}
        <TooltipProvider delayDuration={100}>
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + categoryIndex * 0.1 }}
                className="rounded-full p-6 hover:border-primary/30 transition-all duration-300"
              >
                <h3 className="font-display text-xl font-bold mb-6 text-center">
                  <span className={`bg-gradient-to-r ${category.colorClass} bg-clip-text text-transparent`}>
                    {category.title}
                  </span>
                </h3>

                <div className="grid grid-cols-3 gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <Tooltip key={skill.name}>
                      <TooltipTrigger asChild>
                        <motion.div
                          initial={{ opacity: 0, scale: 0 }}
                          animate={inView ? { opacity: 1, scale: 1 } : {}}
                          transition={{
                            duration: 0.4,
                            delay: 0.4 + categoryIndex * 0.1 + skillIndex * 0.05,
                          }}
                          whileHover={{ scale: 1.2 }}
                          className="group flex items-center justify-center p-3 rounded-xl glass-card cursor-pointer hover:border-primary/50 hover:neon-glow transition-all duration-300"
                        >
                          <skill.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors duration-300" />
                        </motion.div>
                      </TooltipTrigger>
                      <TooltipContent
                        side="top"
                        className="bg-card border-border text-foreground"
                      >
                        <p className="font-medium">{skill.name}</p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </TooltipProvider>

        {/* Experience Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-full glass-card border border-border/50">
            <div className="flex -space-x-2">
              {['🏢', '🚀', '💼', '🎯'].map((emoji, i) => (
                <motion.div
                  key={i}
                  className="w-10 h-10 rounded-full bg-card border-2 border-background flex items-center justify-center text-lg"
                  initial={{ x: -20, opacity: 0 }}
                  animate={inView ? { x: 0, opacity: 1 } : {}}
                  transition={{ delay: 1 + i * 0.1 }}
                >
                  {emoji}
                </motion.div>
              ))}
            </div>
            <span className="text-muted-foreground">
              2+ years of professional experience
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
