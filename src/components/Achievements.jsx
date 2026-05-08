import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'
import { Trophy, Target, Code2, Star } from 'lucide-react'

const achievements = [
  { icon: Code2, number: '300+', label: 'DSA Problems Solved', sub: 'LeetCode · CodeChef · GFG · Codeforces', color: '#FF4D00' },
  { icon: Trophy, number: '30+', label: 'Coding Contests', sub: 'CodeChef & Codeforces rated contests', color: '#FF6B35' },
  { icon: Target, number: '3+', label: 'Production Projects', sub: 'Real-world full-stack applications', color: '#FF8C42' },
  { icon: Star, number: '6+', label: 'Months Internship', sub: 'SDE Intern at Give Hope Foundation', color: '#E8390E' },
]

const platforms = [
  { name: 'LeetCode', url: 'https://leetcode.com/u/box_123', handle: 'box_123' },
  { name: 'GitHub', url: 'https://github.com/AbhinayBox', handle: 'AbhinayBox' },
  { name: 'LinkedIn', url: 'https://linkedin.com/in/abhinay-sukhdeve-346183239', handle: 'abhinay-sukhdeve' },
]

export default function Achievements() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section id="achievements" ref={ref} className="relative py-32 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6 }} className="mb-16">
          <span className="font-mono text-xs text-accent tracking-widest uppercase">05 / Achievements</span>
          <h2 className="font-display font-black text-5xl sm:text-6xl mt-3 leading-tight">By the Numbers</h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {achievements.map((a, i) => (
            <motion.div key={a.label} initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }} className="border border-border bg-surface/40 rounded-sm p-6 text-center hover:border-accent/30 transition-all duration-300 group relative overflow-hidden">
              <div className="w-12 h-12 rounded-sm border border-border flex items-center justify-center mx-auto mb-4" style={{ background: `${a.color}10` }}>
                <a.icon size={22} style={{ color: a.color }} />
              </div>
              <div className="font-display font-black text-4xl mb-1" style={{ color: a.color }}>{a.number}</div>
              <div className="font-body font-medium text-white/90 text-sm mb-1">{a.label}</div>
              <div className="font-mono text-xs text-muted/50">{a.sub}</div>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.5 }} className="flex flex-wrap justify-center gap-4">
          {platforms.map((p) => (
            <a key={p.name} href={p.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-5 py-3 border border-border bg-surface/40 rounded-sm hover:border-accent/40 hover:bg-accent/5 transition-all duration-300 group">
              <div className="font-display font-semibold text-sm text-white group-hover:text-accent transition-colors">{p.name}</div>
              <div className="font-mono text-xs text-muted/60">@{p.handle}</div>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
