export default function Footer() {
  return (
    <footer className="border-t border-border py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="font-display font-bold text-lg">
          <span className="gradient-text">AS</span>
          <span className="text-muted font-mono text-sm ml-1">.dev</span>
        </div>
        <p className="font-mono text-xs text-muted/50 text-center">
          Built with React + Vite + Tailwind CSS · {new Date().getFullYear()}
        </p>
        <p className="font-mono text-xs text-muted/50">
          Abhinay Sukhdeve
        </p>
      </div>
    </footer>
  )
}
