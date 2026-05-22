import { AlertOctagon, Clock, Users, BarChart2, MessageSquare, Brain } from 'lucide-react'

const problems = [
  {
    icon: Clock,
    title: 'Delayed Prioritization',
    desc: 'Critical rescue requests fail to reach responders in time, causing preventable casualties during the first critical hour.',
    color: '#ef4444',
  },
  {
    icon: Users,
    title: 'Poor Team Coordination',
    desc: 'Rescue teams and authorities operate in silos with fragmented communication channels and duplicated efforts.',
    color: '#f97316',
  },
  {
    icon: BarChart2,
    title: 'Inefficient Resource Allocation',
    desc: 'Medical aid, food, and emergency resources are deployed reactively without optimization or predictive intelligence.',
    color: '#eab308',
  },
  {
    icon: Brain,
    title: 'No Real-Time Analysis',
    desc: 'Lack of situational awareness and predictive insights prevents authorities from anticipating disaster escalation.',
    color: '#a78bfa',
  },
  {
    icon: MessageSquare,
    title: 'Communication Barriers',
    desc: 'Language differences and misinformation spread during crises, hampering victim assistance and public safety.',
    color: '#60a5fa',
  },
  {
    icon: AlertOctagon,
    title: 'Manual Decision-Making',
    desc: 'Overwhelmed operators rely on manual workflows during peak crisis moments when intelligent automation is critical.',
    color: '#34d399',
  },
]

export default function ProblemSection() {
  return (
    <section id="problem" className="relative py-24 overflow-hidden" style={{ backgroundColor: '#0a0a0f' }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 100%, rgba(220,38,38,0.05) 0%, transparent 70%)',
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 tag-red mb-5">
            <AlertOctagon className="w-3.5 h-3.5" />
            The Problem
          </div>
          <h2 className="section-title mb-4">
            Traditional Systems
            <br />
            <span className="gradient-text">Fail in Crisis</span>
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            Every second counts during a disaster. Manual coordination and fragmented systems cost lives.
          </p>
        </div>

        {/* Problem highlight banner */}
        <div
          className="rounded-2xl p-6 mb-14 flex flex-col md:flex-row items-center gap-6"
          style={{ background: 'linear-gradient(135deg, rgba(220,38,38,0.1), rgba(234,88,12,0.06))', border: '1px solid rgba(220,38,38,0.2)' }}
        >
          <div className="flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: 'rgba(220,38,38,0.15)' }}>
            <AlertOctagon className="w-7 h-7 text-red-400" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <p className="text-white font-semibold text-lg mb-1">Critical Gap in Disaster Management</p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Natural disasters such as floods, earthquakes, cyclones, and wildfires overwhelm existing emergency response systems.
              Delays in rescue coordination, inefficient resource allocation, and fragmented communication reduce effectiveness and increase risk to human lives.
            </p>
          </div>
          <div className="flex-shrink-0 grid grid-cols-3 gap-3 text-center">
            {[
              { val: '72%', sub: 'delayed responses' },
              { val: '3x', sub: 'resource waste' },
              { val: '40%', sub: 'avoidable casualties' },
            ].map((s) => (
              <div key={s.sub} className="px-3 py-2 rounded-lg" style={{ background: 'rgba(0,0,0,0.3)' }}>
                <div className="text-xl font-bold text-red-400">{s.val}</div>
                <div className="text-xs text-gray-500 mt-0.5">{s.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Problem Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {problems.map((p, i) => (
            <div
              key={i}
              className="card-glow p-6 group"
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 transition-all duration-300"
                style={{ background: `${p.color}18`, border: `1px solid ${p.color}30` }}
              >
                <p.icon className="w-5 h-5" style={{ color: p.color }} />
              </div>
              <h3 className="text-white font-semibold mb-2 text-base">{p.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
