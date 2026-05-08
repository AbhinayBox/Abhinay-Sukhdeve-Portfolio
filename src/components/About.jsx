import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Briefcase, Code } from 'lucide-react'

const facts = [
  { icon: GraduationCap, label: 'Education', value: 'B.Tech CSE — IIIT Nagpur (2021–2025)' },
  { icon: MapPin, label: 'Location', value: 'Gondia, India · Open to Bangalore & Nagpur' },
  { icon: Briefcase, label: 'Experience', value: 'SDE Intern · Give Hope Foundation' },
  { icon: Code, label: 'Interests', value: 'Full Stack · Cloud · AI Integration · DSA' },
]

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true })

  return (
    <section id="about" ref={ref} className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs text-accent tracking-widest uppercase">01 / About</span>
          <h2 className="font-display font-black text-5xl sm:text-6xl mt-3 leading-tight">
            Who I Am
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <p className="font-body text-lg text-muted/90 leading-relaxed mb-6">
              I'm a <span className="text-white font-medium">Computer Science graduate</span> from IIIT Nagpur 
              with a deep passion for building products that actually ship. From spinning up REST APIs to 
              orchestrating real-time WebSocket systems — I love the full picture.
            </p>
            <p className="font-body text-lg text-muted/90 leading-relaxed mb-6">
              During my internship at{' '}
              <span className="text-accent font-medium">Give Hope Foundation</span>, I built 
              a full-stack NGO donation management platform end-to-end — 
              handling everything from JWT auth to Cloudinary media pipelines.
            </p>
            <p className="font-body text-lg text-muted/90 leading-relaxed">
              Off the screen, I grind competitive programming (300+ problems), 
              explore system design patterns, and experiment with AI integrations 
              in side projects.
            </p>

            {/* Coursework pills */}
            <div className="mt-8">
              <p className="font-mono text-xs text-muted tracking-widest uppercase mb-3">Relevant Coursework</p>
              <div className="flex flex-wrap gap-2">
                {['DSA', 'OS', 'DBMS', 'OOP', 'Computer Networks', 'AI'].map((c) => (
                  <span key={c} className="font-mono text-xs px-3 py-1 border border-border text-muted/70 rounded-sm">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: info cards */}
          <div className="grid gap-4">
            {facts.map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex items-start gap-4 p-5 border border-border bg-surface/50 rounded-sm hover:border-accent/30 transition-colors group"
              >
                <div className="w-10 h-10 flex items-center justify-center border border-border rounded-sm bg-ink group-hover:border-accent/40 transition-colors flex-shrink-0">
                  <Icon size={18} className="text-accent" />
                </div>
                <div>
                  <p className="font-mono text-xs text-muted/60 uppercase tracking-wider mb-1">{label}</p>
                  <p className="font-body text-sm text-white/90">{value}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
