import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Github, Linkedin, ExternalLink, ArrowDown, Code2 } from 'lucide-react'

const floatingItems = [
  { label: 'React.js', x: '8%', y: '20%', delay: 0 },
  { label: 'Node.js', x: '85%', y: '15%', delay: 0.5 },
  { label: 'MongoDB', x: '90%', y: '65%', delay: 1 },
  { label: 'Express', x: '5%', y: '70%', delay: 1.5 },
  { label: 'Socket.io', x: '78%', y: '40%', delay: 0.8 },
  { label: 'AWS', x: '12%', y: '45%', delay: 1.2 },
]

const stagger = {
  container: {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } }
  },
  item: {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] } }
  }
}

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden">
      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 60%, rgba(255,77,0,0.08) 0%, transparent 70%)'
        }}
      />

      {/* Floating tech badges */}
      {floatingItems.map((item, i) => (
        <motion.div
          key={item.label}
          className="absolute hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs text-muted border border-border bg-surface/60 backdrop-blur-sm"
          style={{ left: item.x, top: item.y }}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: [0, 0.7, 0.7, 0.7],
            scale: 1,
            y: [0, -8, 0],
          }}
          transition={{
            opacity: { duration: 0.5, delay: item.delay + 1 },
            scale: { duration: 0.5, delay: item.delay + 1 },
            y: { duration: 4 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: item.delay }
          }}
        >
          <Code2 size={10} className="text-accent" />
          {item.label}
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div variants={stagger.container} initial="hidden" animate="show">

          {/* Tag */}
          <motion.div variants={stagger.item} className="inline-flex items-center gap-2 mb-8">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-xs text-muted tracking-widest uppercase">
              Available for Opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={stagger.item}
            className="font-display font-black text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none tracking-tighter mb-4"
          >
            <span className="text-white">Abhinay</span>
            <br />
            <span className="gradient-text glow">Sukhdeve</span>
          </motion.h1>

          {/* Animated role */}
          <motion.div variants={stagger.item} className="font-display text-xl sm:text-2xl text-muted mb-6 tracking-wide">
            <TypeAnimation
              sequence={[
                'MERN Stack Developer',
                2000,
                'Backend Developer',
                2000,
                'Full Stack Engineer',
                2000,
                'Open Source Builder',
                2000,
              ]}
              repeat={Infinity}
              wrapper="span"
            />
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={stagger.item}
            className="font-body text-base sm:text-lg text-muted/80 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            B.Tech CS grad from IIIT Nagpur. I build fast, scalable web applications —
            from real-time chat systems to NGO platforms — using modern JavaScript ecosystems.
            300+ DSA problems solved and counting.
          </motion.p>

          {/* Stats */}
          <motion.div variants={stagger.item} className="flex items-center justify-center gap-8 sm:gap-16 mb-10">
            {[
              { num: '300+', label: 'DSA Problems' },
              { num: '30+', label: 'Contests' },
              { num: '3+', label: 'Projects' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display font-bold text-2xl sm:text-3xl gradient-text">{s.num}</div>
                <div className="font-mono text-xs text-muted mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>

          {/* CTAs */}
          <motion.div variants={stagger.item} className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary px-7 py-3 text-sm rounded-sm"
            >
              View Projects →
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-outline px-7 py-3 text-sm rounded-sm"
            >
              Get in Touch
            </button>
          </motion.div>

          {/* Social links */}
          <motion.div variants={stagger.item} className="flex items-center justify-center gap-6">
            {[
              { icon: Github, href: 'https://github.com/AbhinayBox', label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com/in/abhinay-sukhdeve-346183239', label: 'LinkedIn' },
              { icon: ExternalLink, href: 'https://leetcode.com/u/box_123', label: 'LeetCode' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-muted hover:text-accent transition-colors group font-mono text-xs"
              >
                <Icon size={16} className="group-hover:scale-110 transition-transform" />
                {label}
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="font-mono text-xs text-muted/50 tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} className="text-accent" />
        </motion.div>
      </motion.div>
    </section>
  )
}
