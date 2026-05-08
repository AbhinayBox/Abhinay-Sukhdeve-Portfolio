import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

const skillGroups = [
  {
    category: 'Frontend',
    skills: ['React.js', 'Vite', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Material UI'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'REST APIs', 'gRPC APIs', 'JWT Auth', 'Microservices', 'Socket.io'],
  },
  {
    category: 'Databases',
    skills: ['MongoDB', 'MySQL', 'Redis', 'DynamoDB'],
  },
  {
    category: 'Cloud & DevOps',
    skills: ['AWS EC2', 'AWS S3', 'AWS Lambda', 'Nginx', 'Load Balancing', 'Git', 'GitHub'],
  },
  {
    category: 'Languages',
    skills: ['JavaScript', 'C++', 'Java', 'C', 'SQL'],
  },
  {
    category: 'Tools',
    skills: ['Postman', 'Bcrypt', 'Multer', 'Nodemailer', 'Cloudinary', 'JWT'],
  },
]

const systemDesign = [
  'API Rate Limiting', 'Redis Caching', 'Load Balancing',
  'Reverse Proxy', 'API Gateway', 'Microservices Architecture', 'gRPC Protocols',
]

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })

  return (
    <section id="skills" ref={ref} className="relative py-32 px-6 bg-surface/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-xs text-accent tracking-widest uppercase">02 / Skills</span>
          <h2 className="font-display font-black text-5xl sm:text-6xl mt-3 leading-tight">Tech Stack</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: gi * 0.08 }}
              className="p-6 border border-border bg-ink/60 rounded-sm hover:border-accent/30 transition-all"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <h3 className="font-display font-bold text-sm tracking-wider uppercase text-muted/80">{group.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="skill-badge font-mono text-xs px-2.5 py-1 rounded-sm text-white/80">{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="p-8 border border-accent/20 bg-accent/5 rounded-sm mb-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs text-accent tracking-widest uppercase mb-2">DSA & Competitive Programming</p>
              <p className="font-display font-bold text-3xl text-white">300+ Problems Solved</p>
              <p className="font-body text-muted text-sm mt-1">LeetCode · CodeChef · GeeksforGeeks · Codeforces · 30+ Contests</p>
            </div>
            <div className="flex gap-4">
              {[
                { platform: 'LC', name: 'LeetCode', bg: '#FFA11620', border: '#FFA11650' },
                { platform: 'CC', name: 'CodeChef', bg: '#5B463820', border: '#5B463850' },
                { platform: 'CF', name: 'Codeforces', bg: '#1F8ACB20', border: '#1F8ACB50' },
              ].map(({ platform, name, bg, border }) => (
                <div key={name} className="text-center">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-display font-black text-sm text-white mb-1"
                    style={{ background: bg, border: `1px solid ${border}` }}>
                    {platform}
                  </div>
                  <p className="font-mono text-xs text-muted">{name}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="p-6 border border-border bg-surface/40 rounded-sm"
        >
          <p className="font-mono text-xs text-muted tracking-widest uppercase mb-4">System Design Fundamentals</p>
          <div className="flex flex-wrap gap-2">
            {systemDesign.map((concept) => (
              <span key={concept} className="font-body text-sm px-3 py-1.5 border border-border text-muted/80 rounded-sm hover:border-accent/40 hover:text-white transition-colors">
                {concept}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
