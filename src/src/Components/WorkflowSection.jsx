import { GitBranch } from 'lucide-react'

const steps = [
  {
    num: '01',
    title: 'Disaster Detection',
    agent: 'Input Layer',
    desc: 'Disaster reports are received through citizens, emergency calls, sensors, APIs, and social media sources.',
    color: '#ef4444',
    icon: '🛰️',
  },
  {
    num: '02',
    title: 'Incident Validation',
    agent: 'Detection Agent',
    desc: 'The Detection Agent verifies incoming information and analyzes the type and severity of the disaster.',
    color: '#f97316',
    icon: '🔍',
  },
  {
    num: '03',
    title: 'Emergency Prioritization',
    agent: 'Prioritization Agent',
    desc: 'The Prioritization Agent classifies rescue requests based on urgency, risk level, and affected population.',
    color: '#eab308',
    icon: '⚡',
  },
  {
    num: '04',
    title: 'Resource Allocation',
    agent: 'Resource Allocation Agent',
    desc: 'The Resource Allocation Agent identifies and deploys nearby rescue teams, ambulances, medical aid, and essential resources.',
    color: '#22c55e',
    icon: '📦',
  },
  {
    num: '05',
    title: 'Emergency Communication',
    agent: 'Communication Agent',
    desc: 'The Communication Agent generates multilingual alerts, safety instructions, and live updates for victims and authorities.',
    color: '#06b6d4',
    icon: '📡',
  },
  {
    num: '06',
    title: 'Rescue Coordination',
    agent: 'Coordination Agent',
    desc: 'The Coordination Agent synchronizes workflows between agencies and tracks real-time rescue operations.',
    color: '#8b5cf6',
    icon: '🤝',
  },
  {
    num: '07',
    title: 'Predictive Risk Analysis',
    agent: 'Prediction Agent',
    desc: 'The Prediction Agent forecasts potential disaster escalation zones and recommends preventive actions.',
    color: '#ec4899',
    icon: '🔮',
  },
]

export default function WorkflowSection() {
  return (
    <section id="workflow" className="relative py-24" style={{ backgroundColor: '#0d0d18' }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(139,92,246,0.05) 0%, transparent 70%)',
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 tag-purple mb-5">
            <GitBranch className="w-3.5 h-3.5" />
            System Workflow
          </div>
          <h2 className="section-title mb-4">
            End-to-End
            <br />
            <span className="gradient-text">Operational Workflow</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            ResQAI follows an intelligent multi-step process where autonomous AI agents continuously analyze, prioritize, and coordinate emergency operations.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line (desktop) */}
          <div
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(237,32,7,0.3) 10%, rgba(237,32,7,0.3) 90%, transparent)' }}
          />

          <div className="space-y-8 lg:space-y-0">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0
              return (
                <div key={i} className={`relative lg:grid lg:grid-cols-2 lg:gap-16 lg:mb-10 ${isLeft ? '' : 'lg:direction-rtl'}`}>
                  {/* Center dot (desktop) */}
                  <div
                    className="hidden lg:flex absolute left-1/2 top-6 -translate-x-1/2 w-5 h-5 rounded-full items-center justify-center z-10"
                    style={{ background: step.color, boxShadow: `0 0 12px ${step.color}70` }}
                  >
                    <div className="w-2 h-2 rounded-full bg-white/50" />
                  </div>

                  {/* Content placement */}
                  {isLeft ? (
                    <>
                      <div className="lg:text-right lg:pr-16">
                        <StepCard step={step} />
                      </div>
                      <div className="hidden lg:block" />
                    </>
                  ) : (
                    <>
                      <div className="hidden lg:block" />
                      <div className="lg:pl-16">
                        <StepCard step={step} />
                      </div>
                    </>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Bottom banner */}
        <div
          className="mt-16 rounded-2xl p-8 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(237,32,7,0.08), rgba(139,92,246,0.06))', border: '1px solid rgba(237,32,7,0.15)' }}
        >
          <div className="text-4xl mb-3">⚡</div>
          <h3 className="text-xl font-bold text-white mb-2">A faster, smarter, more coordinated disaster response</h3>
          <p className="text-gray-400 text-sm max-w-xl mx-auto">
            Powered by Generative and Agentic AI, ResQAI completes this entire workflow in under 30 seconds — from disaster detection to coordinated rescue deployment.
          </p>
        </div>
      </div>
    </section>
  )
}

function StepCard({ step }) {
  return (
    <div
      className="card-glow p-5 group mb-4 lg:mb-0"
    >
      <div className="flex items-start gap-4">
        <div
          className="flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-lg"
          style={{ background: `${step.color}18`, border: `1px solid ${step.color}30` }}
        >
          {step.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-mono font-bold" style={{ color: step.color }}>STEP {step.num}</span>
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: `${step.color}15`, color: step.color, border: `1px solid ${step.color}25` }}
            >
              {step.agent}
            </span>
          </div>
          <h4 className="text-white font-semibold mb-1.5">{step.title}</h4>
          <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
        </div>
      </div>
    </div>
  )
}
