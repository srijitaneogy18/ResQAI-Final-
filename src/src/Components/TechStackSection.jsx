import { Layers } from 'lucide-react'

const techStack = [
  {
    layer: 'Frontend',
    technology: 'React.js',
    purpose: 'Interactive user dashboard & visualization',
    color: '#61dafb',
    icon: '⚛️',
  },
  {
    layer: 'Backend',
    technology: 'FastAPI',
    purpose: 'High-performance API and agent communication',
    color: '#009485',
    icon: '⚡',
  },
  {
    layer: 'AI Models',
    technology: 'Gemini API / OpenAI API',
    purpose: 'Generative AI reasoning and intelligent decision making',
    color: '#4285f4',
    icon: '🧠',
  },
  {
    layer: 'Database',
    technology: 'Firebase',
    purpose: 'Real-time cloud database & synchronization',
    color: '#ffca28',
    icon: '🔥',
  },
  {
    layer: 'APIs & Mapping',
    technology: 'Google Maps API',
    purpose: 'Live tracking, navigation & resource mapping',
    color: '#34a853',
    icon: '🗺️',
  },
  {
    layer: 'AI Orchestration',
    technology: 'LangChain',
    purpose: 'Multi-agent workflow coordination',
    color: '#1c7ed6',
    icon: '🔗',
  },
  {
    layer: 'Cloud Infrastructure',
    technology: 'Firebase / AWS',
    purpose: 'Scalable deployment & cloud processing',
    color: '#ff9900',
    icon: '☁️',
  },
  {
    layer: 'Real-Time Communication',
    technology: 'WebSockets',
    purpose: 'Instant alerts & live operational updates',
    color: '#8b5cf6',
    icon: '📡',
  },
]

const traeContributions = [
  {
    title: 'AI-Assisted Development',
    items: [
      'Accelerated backend and frontend code generation',
      'Simplified API integration workflows',
      'Reduced manual development effort',
    ],
    color: '#ef4444',
    icon: '🤖',
  },
  {
    title: 'Intelligent Workflow Automation',
    items: [
      'Designed multi-agent communication pipelines',
      'Improved orchestration logic between AI agents',
      'Optimized operational workflow structures',
    ],
    color: '#f97316',
    icon: '⚙️',
  },
  {
    title: 'Rapid Prototyping & Debugging',
    items: [
      'Enabled faster feature iteration and testing',
      'Assisted in debugging APIs and backend services',
      'Improved development productivity and efficiency',
    ],
    color: '#22c55e',
    icon: '🚀',
  },
  {
    title: 'Scalable Architecture Support',
    items: [
      'Generated modular and scalable system components',
      'Enhanced maintainability of AI-driven workflows',
      'Accelerated cloud-ready infrastructure',
    ],
    color: '#8b5cf6',
    icon: '🏗️',
  },
]

export default function TechStackSection() {
  return (
    <section id="technology" className="relative py-24 overflow-hidden" style={{ backgroundColor: '#0a0a0f' }}>
      <div
        className="absolute inset-0 pointer-events-none grid-bg opacity-30"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 tag-green mb-5">
            <Layers className="w-3.5 h-3.5" />
            Technology Stack
          </div>
          <h2 className="section-title mb-4">
            Built with
            <br />
            <span className="gradient-text-blue">Enterprise-Grade Tech</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            ResQAI leverages best-in-class technologies across every layer — from real-time communication to AI orchestration.
          </p>
        </div>

        {/* Tech table */}
        <div className="rounded-2xl overflow-hidden mb-16" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
          {/* Table header */}
          <div
            className="grid grid-cols-3 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-500"
            style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
          >
            <span>Layer</span>
            <span>Technology</span>
            <span>Purpose</span>
          </div>
          {/* Table rows */}
          {techStack.map((item, i) => (
            <div
              key={i}
              className="grid grid-cols-3 px-6 py-4 items-center group hover:bg-white/[0.02] transition-colors"
              style={{ borderBottom: i < techStack.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}
            >
              <div className="text-gray-400 text-sm">{item.layer}</div>
              <div className="flex items-center gap-2.5">
                <span className="text-base">{item.icon}</span>
                <span className="text-white font-medium text-sm">{item.technology}</span>
              </div>
              <div className="text-gray-400 text-sm">{item.purpose}</div>
            </div>
          ))}
        </div>

        {/* Trae.ai section */}
        <div className="mb-8">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-4" style={{ background: 'linear-gradient(135deg, rgba(237,32,7,0.15), rgba(139,92,246,0.15))', border: '1px solid rgba(237,32,7,0.2)', color: '#ff6b56' }}>
              🛠️ Role of Trae.ai
            </div>
            <h3 className="text-2xl md:text-3xl font-bold font-display text-white mb-3">
              AI-Accelerated Development
            </h3>
            <p className="text-gray-400 text-sm max-w-xl mx-auto">
              Trae.ai played a critical role in accelerating the ResQAI development lifecycle through faster engineering, intelligent workflow generation, and AI-assisted system design.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {traeContributions.map((item, i) => (
              <div
                key={i}
                className="card-glow p-5"
              >
                <div className="text-2xl mb-3">{item.icon}</div>
                <h4 className="text-white font-semibold text-sm mb-3">{item.title}</h4>
                <ul className="space-y-2">
                  {item.items.map((point, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs text-gray-400">
                      <span className="flex-shrink-0 w-1 h-1 rounded-full mt-1.5" style={{ backgroundColor: item.color }}></span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
