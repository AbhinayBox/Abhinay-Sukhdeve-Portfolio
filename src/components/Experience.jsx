import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Briefcase, CheckCircle2 } from 'lucide-react'

const bullets = [
  'Developed a full-stack NGO donation management platform using MERN stack enabling users to sponsor children and track donations.',
  'Designed RESTful APIs for managing child profiles, donation records, and admin operations improving backend scalability.',
  'Implemented secure authentication using JWT tokens and bcrypt password hashing with OTP-based password recovery via Nodemailer.',
  'Built MongoDB database schemas for users, children, and orders collections with unique user validation logic.',
  'Integrated Cloudinary for image storage and optimization enabling efficient media management and faster content delivery.',
  'Implemented frontend optimizations including lazy loading and modular React components improving page load performance.',
  'Used Git, GitHub, and Postman for version control, API testing, debugging, and collaborated on deployment workflows.',
]

const techUsed = ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Bcrypt', 'Cloudinary', 'Nodemailer', 'Git']

export default function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="experience" ref={ref} className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs text-accent tracking-widest uppercase">03 / Experience</span>
          <h2 className="font-display font-black text-5xl sm:text-6xl mt-3 leading-tight">Work History</h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border hidden md:block" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:pl-12 relative"
          >
            <div className="absolute left-0 top-6 w-3 h-3 rounded-full bg-accent border-2 border-ink -translate-x-1/2 hidden md:block" />

            <div className="border border-border bg-surface/50 rounded-sm p-8 hover:border-accent/30 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 border border-border rounded-sm flex items-center justify-center bg-ink flex-shrink-0">
                    <Briefcase size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-white">Software Development Engineer Intern</h3>
                    <p className="font-body text-accent font-medium mt-0.5">Give Hope Foundation</p>
                    <p className="font-mono text-xs text-muted mt-1">Nagpur, India</p>
                  </div>
                </div>
                <div className="flex flex-col items-start sm:items-end gap-1">
                  <span className="font-mono text-xs text-white/60 bg-accent/10 border border-accent/20 px-3 py-1 rounded-full">
                    Jul 2025 – Dec 2025
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-6">
                {bullets.map((b, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.07 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 size={15} className="text-accent flex-shrink-0 mt-0.5" />
                    <span className="font-body text-sm text-muted/90 leading-relaxed">{b}</span>
                  </motion.li>
                ))}
              </ul>

              <div className="pt-5 border-t border-border">
                <p className="font-mono text-xs text-muted/60 tracking-widest uppercase mb-3">Technologies Used</p>
                <div className="flex flex-wrap gap-2">
                  {techUsed.map((t) => (
                    <span key={t} className="skill-badge font-mono text-xs px-2.5 py-1 rounded-sm text-white/70">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="md:pl-12 relative mt-8"
          >
            <div className="absolute left-0 top-6 w-3 h-3 rounded-full border-2 border-border -translate-x-1/2 hidden md:block" />
            <div className="border border-dashed border-border/50 rounded-sm p-6 text-center">
              <p className="font-mono text-xs text-muted/50 tracking-widest">YOUR COMPANY COULD BE HERE</p>
              <p className="font-body text-muted/40 text-sm mt-1">Open to full-time roles · Bangalore · Nagpur · Remote</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
