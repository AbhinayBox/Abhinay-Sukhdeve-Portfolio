import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { ExternalLink, Github, MessageSquare, FileText, Heart } from 'lucide-react'

const projects = [
  {
    icon: MessageSquare,
    title: 'OpenChat',
    subtitle: 'Real-Time Chat Application',
    description:
      'A real-time chat platform with WebSocket-based communication for low-latency messaging and live updates. Features AI-assisted message generation using the Gemini API for intelligent reply suggestions.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'Gemini API'],
    highlights: ['WebSocket real-time messaging', 'Gemini AI integration', 'Live chat updates'],
    github: 'https://github.com/AbhinayBox',
    featured: true,
  },
  {
    icon: FileText,
    title: 'Full Stack Blog Platform',
    subtitle: 'MERN Blogging Engine',
    description:
      'A full-featured blogging platform with JWT auth, role-based access control, and REST APIs for CRUD operations. Includes AI-powered content assistance for blog generation and automated summaries.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'AI Integration'],
    highlights: ['JWT + RBAC auth', 'AI content assistant', 'Full CRUD operations'],
    github: 'https://github.com/AbhinayBox',
    featured: false,
  },
  {
    icon: Heart,
    title: 'NGO Donation Platform',
    subtitle: 'Child Sponsorship System',
    description:
      'Full-stack platform supporting child sponsorship and donation workflows with a secure admin dashboard. Built with structured MongoDB schemas and Cloudinary-powered image management.',
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'JWT'],
    highlights: ['Secure admin dashboard', 'Cloudinary media pipeline', 'Sponsorship workflows'],
    github: 'https://github.com/AbhinayBox',
    featured: false,
  },
]

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true })

  return (
    <section id="projects" ref={ref} className="relative py-32 px-6 bg-surface/20">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs text-accent tracking-widest uppercase">04 / Projects</span>
          <h2 className="font-display font-black text-5xl sm:text-6xl mt-3 leading-tight">What I've Built</h2>
        </motion.div>

        <div className="grid gap-8">
          {projects.map((project, i) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`project-card rounded-sm overflow-hidden ${
                  project.featured ? 'lg:grid lg:grid-cols-5' : ''
                }`}
              >
                {project.featured && (
                  <div className="lg:col-span-2 bg-accent/5 border-r border-border p-8 flex flex-col justify-between">
                    <div>
                      <div className="w-14 h-14 border border-accent/30 bg-accent/10 rounded-sm flex items-center justify-center mb-6">
                        <Icon size={28} className="text-accent" />
                      </div>
                      <span className="font-mono text-xs text-accent tracking-widest uppercase">Featured Project</span>
                      <h3 className="font-display font-black text-3xl text-white mt-2">{project.title}</h3>
                      <p className="font-body text-muted text-sm mt-1">{project.subtitle}</p>
                    </div>
                    <div className="mt-8">
                      <div className="flex gap-3">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline px-4 py-2 text-xs rounded-sm flex items-center gap-2"
                        >
                          <Github size={14} /> Code
                        </a>
                      </div>
                    </div>
                  </div>
                )}

                <div className={`p-8 ${project.featured ? 'lg:col-span-3' : ''}`}>
                  {!project.featured && (
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 border border-border bg-ink rounded-sm flex items-center justify-center">
                          <Icon size={18} className="text-accent" />
                        </div>
                        <div>
                          <h3 className="font-display font-bold text-xl text-white">{project.title}</h3>
                          <p className="font-mono text-xs text-muted">{project.subtitle}</p>
                        </div>
                      </div>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted hover:text-accent transition-colors"
                      >
                        <Github size={18} />
                      </a>
                    </div>
                  )}

                  <p className="font-body text-muted/90 text-sm leading-relaxed mb-6">{project.description}</p>

                  {/* Highlights */}
                  <div className="space-y-2 mb-6">
                    {project.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-accent" />
                        <span className="font-body text-xs text-muted/80">{h}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span key={t} className="font-mono text-xs px-2 py-0.5 border border-border text-muted/60 rounded-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/AbhinayBox"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 btn-outline px-6 py-3 text-sm rounded-sm"
          >
            <Github size={16} />
            View All Projects on GitHub
            <ExternalLink size={12} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
