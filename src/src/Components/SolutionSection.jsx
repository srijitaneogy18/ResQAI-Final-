import { Lightbulb, Radar, Target, Package, Globe, TrendingUp, Users } from 'lucide-react'

const features = [
  {
    icon: Radar,
    title: 'Multi-Source Detection',
    desc: 'Detects disaster signals from emergency reports, social media, IoT sensors, and emergency calls simultaneously.',
    tag: 'Detection',
    color: '#ef4444',
  },
  {
    icon: Target,
    title: 'AI-Driven Prioritization',
    desc: 'Classifies and ranks rescue requests by severity, risk level, and population impact using Generative AI models.',
    tag: 'Prioritization',
    color: '#f97316',
  },
  {
    icon: Package,
    title: 'Smart Resource Allocation',
    desc: 'Autonomously deploys ambulances, rescue teams, food, and medical aid based on location and real-time availability.',
    tag: 'Resources',
    color: '#eab308',
  },
  {
    icon: Globe,
    title: 'Multilingual Communication',
    desc: 'Generates emergency alerts and safety instructions in 50+ languages for victims, responders, and authorities.',
    tag: 'Communication',
    color: '#22c55e',
  },
  {
    icon: TrendingUp,
    title: 'Predictive Risk Analysis',
    desc: 'Forecasts disaster escalation zones and recommends preventive actions using AI pattern recognition.',
    tag: 'Prediction',
    color: '#8b5cf6',
  },
  {
    icon: Users,
    title: 'Real-Time Coordination',
    desc: 'Synchronizes workflows across agencies, tracks progress, and provides live operational dashboards.',
    tag: 'Coordination',
    color: '#06b6d4',
  },
]

export default function SolutionSection() {
  return (
    <section id="solution" className="relative py-24" style={{ backgroundColor: '#0d0d18' }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(139,92,246,0.06) 0%, transparent 60%)',
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 tag-purple mb-5">
            <Lightbulb className="w-3.5 h-3.5" />
            The Solution
          </div>
          <h2 className="section-title mb-4">
            Introducing{' '}
            <span className="gradient-text">ResQAI</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            A Multi-Agent AI Ecosystem for Autonomous Disaster Management — combining Generative AI and Agentic AI for real-time emergency coordination.
          </p>
        </div>

        {/* Large feature banner */}
        <div
          className="rounded-2xl p-8 mb-14 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, rgba(237,32,7,0.08) 0%, rgba(139,92,246,0.06) 100%)', border: '1px solid rgba(237,32,7,0.15)' }}
        >
          <div className="relative z-10 grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold font-display gradient-text mb-2">6</div>
              <div className="text-sm text-gray-400">Autonomous AI Agents</div>
              <div className="text-xs text-gray-600 mt-1">Working collaboratively</div>
            </div>
            <div>
              <div className="text-4xl font-bold font-display gradient-text mb-2">Real-Time</div>
              <div className="text-sm text-gray-400">Decision Making</div>
              <div className="text-xs text-gray-600 mt-1">Sub-second response</div>
            </div>
            <div>
              <div className="text-4xl font-bold font-display gradient-text mb-2">50+</div>
              <div className="text-sm text-gray-400">Languages Supported</div>
              <div className="text-xs text-gray-600 mt-1">Multilingual alerts</div>
            </div>
          </div>
          <p className="relative z-10 text-center text-gray-400 text-sm mt-8 max-w-3xl mx-auto">
            ResQAI continuously collects and processes data from emergency reports, public communication channels, sensors, and rescue authorities to provide rapid and intelligent disaster response support.
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="card-glow p-6 group relative overflow-hidden"
            >
              {/* Subtle BG glow */}
              <div
                className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle, ${f.color}12 0%, transparent 70%)`, transform: 'translate(30%, -30%)' }}
              />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: `${f.color}18`, border: `1px solid ${f.color}30` }}
                  >
                    <f.icon className="w-5 h-5" style={{ color: f.color }} />
                  </div>
                  <span
                    className="text-xs font-medium px-2.5 py-1 rounded-full"
                    style={{ background: `${f.color}15`, color: f.color, border: `1px solid ${f.color}25` }}
                  >
                    {f.tag}
                  </span>
                </div>
                <h3 className="text-white font-semibold mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
