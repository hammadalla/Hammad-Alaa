import { useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github, ChevronRight, Sparkles } from 'lucide-react';
import norica from '../assets/norica.png'
import iwgt from '../assets/iwgt.png'
import easyswimm from '../assets/easyswimm.png'
import froza from '../assets/froza.png'
import tqf from '../assets/tqf.png'
import lemon from '../assets/lemon.png'
import sp from '../assets/sp.png'
import gawazy from '../assets/gawazy.png'

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  category: string;
  type: string;
  github: string;
  demo: string;
  Live: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'NoricaFood',
    description: 'Import & export platform for fresh fruits with a modern UI',
    longDescription: 'Norica is a professional import and export website focused on fresh fruits. The project emphasizes clean UI, clear product presentation, and a responsive layout to deliver a smooth browsing experience across all devices.',
    image: norica,
    tags: ['Html', 'Bootstrap', 'CSS', 'js', 'Responsive UI'],
    category: 'frontend',
    type: 'web',
    github: 'https://github.com/hammadalla/Norica',
    demo: 'https://norica.goldenland-eg.com/',
    Live: true,
  },
  {
    id: 2,
    title: 'IWGT',
    description: 'IDEA WEB GLOBAL TECHNOLOGY L.L.C is a specialized company in website design, development',
    longDescription:
      'IDEA WEB GLOBAL TECHNOLOGY L.L.C is a specialized company in website design, development, and digital technology services based in Dubai, UAE. The company has been operating in this industry for over 10 years.',
    image: iwgt,
    tags: ['Html', 'Bootstrap', 'CSS', 'js', 'Responsive UI'],
    category: 'frontend',
    type: 'web',
    github: '',
    demo: 'https://iwgt.ae/',
    Live: true,
  },
  {
    id: 3,
    title: 'Easy Swimming',
    description: 'A modern, responsive website for a swimming academy, built with React and Vite',
    longDescription:
      'A modern, responsive website for a swimming academy, built with React and Vite. It features smooth animations, a clean layout, and clear sections for services, programs, testimonials, and contact. Designed to inform, engage, and convert visitors into clients',
    image: easyswimm,
    tags: ['React', 'Vite', 'CSS', 'Responsive UI', 'Animations'],
    category: 'frontend',
    type: 'web',
    github: 'https://github.com/hammadalla/Easy-Swimming-Academy',
    demo: 'https://easyswimuae.com/',
    Live: 'true',
  },
  {
    id: 4,
    title: 'FORZA FOOTBALL CLUB',
    description: 'Forza Football Academy is a responsive landing website built with React and Vite',
    longDescription:
      'Forza Football Academy is a responsive landing website built with React and Vite',
    image: froza,
    tags: ['React', 'Vite', 'CSS', 'Responsive UI', 'Animations'],
    category: 'frontend',
    type: 'web',
    github: 'https://github.com/hammadalla/Froza-Football-Academy',
    demo: 'https://forzafcuae.com/',
    Live: true,
  },
  {
    id: 5,
    title: 'The Quality Food',
    description: 'The Quality Food Company stands as one of the largest and most trusted names in processing, operating with state-of-the-art German machinery and authentic German recipes.',
    longDescription: 'The Quality Food Company stands as one of the largest and most trusted names in meat processing,operating with state-of-the-art German machinery and authentic German recipes. Their commitment to excellence is backed by highly trained food manufacturing experts and adherence to the strictest quality standards.',
    image: tqf,
    tags: ['Html', 'Bootstrap', 'CSS', 'js', 'Responsive UI'],
    category: 'frontend',
    type: 'web',
    github: 'https://github.com/hammadalla/Best-Beef',
    demo: 'http://www.thequalityfood.com/',
    Live: true,
  },
  {
    id: 6,
    title: 'Special Makers',
    description: ' Developed the frontend for Special Makers, a Dubai-based luxury interior design and fit-out company. ',
    longDescription:
      'Developed the frontend for Special Makers, a Dubai-based luxury interior design and fit-out company. ',
    image: sp,
    tags: ['Html', 'Bootstrap', 'CSS', 'js', 'Responsive UI'],
    category: 'frontend',
    type: 'web',
    github: '',
    demo: 'https://specialmakers.ae/',
    Live:true,
  },
  {
    id: 7,
    title: 'Lemon Byte',
    description: 'Lemon Byte is a dynamic digital marketing agency founded in 2018, specializing in transforming businesses through innovative marketing strategies and creative excellence.',
    longDescription:
      'Lemon Byte is a dynamic digital marketing agency founded in 2018, specializing in transforming businesses through innovative marketing strategies and creative excellence.',
    image: lemon,
    tags: ['Html', 'Bootstrap', 'CSS', 'js', 'Responsive UI'],
    category: 'frontend',
    type: 'web',
    github: 'https://github.com/hammadalla/Lemon-Byte-',
    demo: 'https://lemon-byte.vercel.app/',
    Live: false,
  },
  {
    id: 8,
    title: 'Gawazy',
    description: 'Front-end for the Gawazy wedding planning platform, built with React.js',
    longDescription:
      'Built the responsive UI of the Gawazy wedding planning platform using React.js and modern JavaScript. Converted Figma designs into pixel-perfect interfaces, developed reusable components, and integrated dynamic content via REST APIs.',
    image: gawazy,
    tags: ['React', 'JavaScript', 'REST APIs', 'Responsive UI'],
    category: 'frontend',
    type: 'web',
    github: 'https://github.com/hammadalla',
    demo: 'https://mount-wolf.com/apps/gawazy/',
    Live: true,
  },
];

const gradients = {
  'gradient-1': 'from-primary/40 via-secondary/30 to-accent/40',
  'gradient-2': 'from-secondary/40 via-primary/30 to-secondary/40',
  'gradient-3': 'from-accent/40 via-primary/30 to-secondary/40',
  'gradient-4': 'from-primary/40 to-accent/40',
  'gradient-5': 'from-secondary/40 to-primary/40',
  'gradient-6': 'from-accent/40 via-secondary/30 to-primary/40',
};

const ProjectsSection = () => {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="projects" className="py-24 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-secondary/5 to-transparent pointer-events-none" />

      <div className="section-container relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-primary text-sm uppercase tracking-wider">
            Portfolio
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold mt-4 mb-6">
            <span className="gradient-text-static">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A selection of UI-focused front-end projects
          </p>
        </motion.div>

        {/* Projects Grid */}
        <LayoutGroup>
          <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {projects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: {
                      type: 'spring',
                      stiffness: 300,
                      damping: 25,
                      delay: index * 0.05,
                    },
                  }}
                  className="group"
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <motion.div
                    className="relative h-full rounded-2xl overflow-hidden glass-card border border-transparent hover:border-primary/30 transition-all"
                    whileHover={{ y: -8 }}
                  >
                    {/* Image */}
                    <div
                      className={`relative h-48 bg-gradient-to-br ${gradients[project.image as keyof typeof gradients]} flex items-center justify-center`}>
                      <img
                        src={project.image} alt={project.title} className="w-full h-full object-cover object-top" />
                      {project.Live && (
                        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs flex items-center gap-1 text-white">
                          <Sparkles size={10} />
                          Live
                        </div>
                      )}

                      <motion.div
                        className="text-6xl opacity-60"
                        animate={{
                          scale:
                            hoveredProject === project.id ? 1.15 : 1,
                        }}
                      >
                      </motion.div>

                      {/* Hover Overlay */}
                      <motion.div
                        className="absolute inset-0 bg-background/85 backdrop-blur-md flex items-center justify-center gap-4"
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity:
                            hoveredProject === project.id ? 1 : 0,
                        }}
                      >
                        <a
                          href={project.github}
                          target="_blank"
                          className="p-3 rounded-full border hover:text-primary"
                        >
                          <Github size={20} />
                        </a>
                        <a
                          href={project.demo}
                          target="_blank"
                          className="p-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white"
                        >
                          <ExternalLink size={20} />
                        </a>
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">
                        {project.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-1 text-xs rounded-full bg-muted border"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* <div className="flex items-center text-primary text-sm font-medium">
                        View Details
                        <ChevronRight size={16} className="ml-1" />
                      </div> */}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="https://github.com/repos"
            target="_blank"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full glass-card border border-primary/30 hover:border-primary transition"
          >
            <Github size={20} />
            View All on GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
