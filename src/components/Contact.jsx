import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Mail, Github, Linkedin, ExternalLink, MapPin, Copy, Check } from 'lucide-react'
import { useState } from 'react'

const contacts = [
  { icon: Mail, label: 'Email', value: 'sukhdeveabhinay@gmail.com', href: 'mailto:sukhdeveabhinay@gmail.com' },
  { icon: Github, label: 'GitHub', value: 'github.com/AbhinayBox', href: 'https://github.com/AbhinayBox' },
  { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/abhinay-sukhdeve', href: 'https://linkedin.com/in/abhinay-sukhdeve-346183239' },
  { icon: ExternalLink, label: 'LeetCode', value: 'leetcode.com/u/box_123', href: 'https://leetcode.com/u/box_123' },
]

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('sukhdeveabhinay@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" ref={ref} className="relative py-32 px-6 bg-surface/20">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs text-accent tracking-widest uppercase">06 / Contact</span>
          <h2 className="font-display font-black text-5xl sm:text-6xl mt-3 leading-tight">Let's Talk</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="font-body text-lg text-muted/90 leading-relaxed mb-6">
              I'm actively looking for <span className="text-white font-medium">MERN Stack, Backend, and Frontend</span> roles.
              Whether you have a full-time opportunity or just want to connect — my inbox is always open.
            </p>
            <p className="font-body text-muted/80 leading-relaxed mb-8">
              Available for roles in <span className="text-accent">Bangalore</span> and{' '}
              <span className="text-accent">Nagpur</span>, and open to remote-friendly teams.
            </p>
            <div className="flex items-center gap-2 text-muted/60 font-mono text-xs mb-4">
              <MapPin size={12} className="text-accent" />
              Gondia, India · Relocatable
            </div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="font-mono text-xs text-green-400">Available for opportunities</span>
            </div>
            <button onClick={copyEmail} className="btn-primary px-6 py-3 text-sm rounded-sm flex items-center gap-2">
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'Copied!' : 'Copy Email Address'}
            </button>
          </motion.div>

          <div className="space-y-4">
            {contacts.map(({ icon: Icon, label, value, href }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex items-center gap-4 p-5 border border-border bg-ink/60 rounded-sm hover:border-accent/40 hover:bg-surface/50 transition-all group"
              >
                <div className="w-10 h-10 border border-border bg-surface rounded-sm flex items-center justify-center group-hover:border-accent/40 transition-colors flex-shrink-0">
                  <Icon size={18} className="text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-mono text-xs text-muted/60 uppercase tracking-wider mb-0.5">{label}</p>
                  <p className="font-body text-sm text-white/90 truncate">{value}</p>
                </div>
                <ExternalLink size={14} className="text-muted/40 group-hover:text-accent transition-colors flex-shrink-0" />
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
