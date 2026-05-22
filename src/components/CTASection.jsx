import { Link } from 'react-router-dom'
import { Activity, ArrowRight, Shield } from 'lucide-react'

export default function CTASection() {
  return (
    <section className="relative py-24 overflow-hidden" style={{ backgroundColor: '#0d0d18' }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(237,32,7,0.1) 0%, transparent 70%)',
        }}
      />
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 tag-red mb-6">
          <Shield className="w-3.5 h-3.5" />
          Ready to Deploy
        </div>
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display leading-tight mb-6">
          Save Lives with
          <br />
          <span className="gradient-text">Intelligent AI</span>
        </h2>
        <p className="text-gray-400 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          ResQAI is ready to transform emergency response operations. Experience autonomous disaster management powered by cutting-edge Generative and Agentic AI.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mb-14">
          <Link to="/dashboard" className="btn-primary flex items-center gap-2 text-base px-8 py-3.5">
            <Activity className="w-5 h-5" />
            Access Live Dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
          <a href="#architecture" onClick={(e) => { e.preventDefault(); document.querySelector('#architecture')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn-outline flex items-center gap-2 text-base px-8 py-3.5">
            Explore Architecture
          </a>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-8">
          {[
            { icon: '🛡️', label: '99.9% Uptime SLA' },
            { icon: '⚡', label: '< 30s Response Time' },
            { icon: '🌍', label: '50+ Languages' },
            { icon: '🤖', label: '6 AI Agents' },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-sm text-gray-400">
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
