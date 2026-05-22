import { Cpu, Radio, Target, Package, Globe, TrendingUp, Users, ArrowRight, Scan } from 'lucide-react'

const inputSources = [
  { label: 'Disaster Reports', icon: '📋' },
  { label: 'IoT Sensors', icon: '📡' },
  { label: 'Social Media', icon: '📱' },
  { label: 'Emergency Calls', icon: '☎️' },
]

const agents = [
  {
    id: 'detection',
    name: 'Detection Agent',
    Icon: Scan,
    color: '#ef4444',
    tasks: [
      'Collects and validates incoming disaster data',
      'Identifies affected regions and incident categories',
    ],
  },
  {
    id: 'prioritization',
    name: 'Prioritization Agent',
    Icon: Target,
    color: '#f97316',
    tasks: [
      'Evaluates emergency severity using AI analysis',
      'Prioritizes rescue requests based on urgency and risk level',
    ],
  },
  {
    id: 'resource',
    name: 'Resource Allocation Agent',
    Icon: Package,
    color: '#eab308',
    tasks: [
      'Assigns ambulances, rescue teams, food, and medical support',
      'Optimizes resource deployment based on location and availability',
    ],
  },
  {
    id: 'communication',
    name: 'Communication Agent',
    Icon: Globe,
    color: '#22c55e',
    tasks: [
      'Generates multilingual emergency alerts and updates',
      'Communicates with victims, responders, and authorities in real time',
    ],
  },
  {
    id: 'prediction',
    name: 'Prediction Agent',
    Icon: TrendingUp,
    color: '#8b5cf6',
    tasks: [
      'Forecasts disaster escalation and high-risk zones',
      'Provides preventive recommendations using predictive AI analysis',
    ],
  },
  {
    id: 'coordination',
    name: 'Coordination Agent',
    Icon: Users,
    color: '#06b6d4',
    tasks: [
      'Synchronizes workflows between rescue agencies and teams',
      'Monitors rescue progress and operational efficiency in real time',
    ],
  },
]

export default function ArchitectureSection() {
  return (
    <section id="architecture" className="relative py-24 overflow-hidden" style={{ backgroundColor: '#0a0a0f' }}>
      <div className="absolute inset-0 pointer-events-none grid-bg opacity-40" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 tag-blue mb-5">
            <Cpu className="w-3.5 h-3.5" />
            Multi-Agent Architecture
          </div>
          <h2 className="section-title mb-4">
            How AI Agents
            <br />
            <span className="gradient-text-blue">Collaborate</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            ResQAI's multi-agent architecture enables autonomous, scalable, and intelligent disaster response coordination with minimal manual intervention.
          </p>
        </div>

        {/* Input Sources */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          <p className="w-full text-center text-xs text-gray-500 uppercase tracking-widest mb-1">Input Sources</p>
          {inputSources.map((s) => (
            <div
              key={s.label}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium"
              style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', color: '#93c5fd' }}
            >
              <span>{s.icon}</span>
              {s.label}
            </div>
          ))}
        </div>

        {/* Arrow down */}
        <div className="flex justify-center mb-8">
          <div className="flex flex-col items-center gap-1">
            <div className="w-px h-10" style={{ background: 'linear-gradient(to bottom, rgba(59,130,246,0.5), rgba(237,32,7,0.5))' }} />
            <div className="text-primary-500 text-lg">▼</div>
          </div>
        </div>

        {/* Agent grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          {agents.map((agent) => (
            <div key={agent.id} className="card-glow p-5 group">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: `${agent.color}18`, border: `1px solid ${agent.color}35` }}
                >
                  <agent.Icon className="w-5 h-5" style={{ color: agent.color }} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-sm">{agent.name}</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                    <span className="text-xs text-green-400">Active</span>
                  </div>
                </div>
              </div>
              <ul className="space-y-2">
                {agent.tasks.map((t, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-400">
                    <ArrowRight className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color: agent.color }} />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div
          className="text-center py-5 px-6 rounded-xl"
          style={{ background: 'rgba(237,32,7,0.06)', border: '1px solid rgba(237,32,7,0.15)' }}
        >
          <p className="text-sm text-gray-300">
            <span className="text-primary-400 font-semibold">Multi-Agent Collaboration:</span>{' '}
            All six agents operate concurrently, sharing data and decisions through LangChain orchestration — enabling autonomous, scalable disaster response with minimal manual intervention.
          </p>
        </div>
      </div>
    </section>
  )
}
