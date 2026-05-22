import { Link } from 'react-router-dom'
import { Activity, ChevronRight, Zap, Shield, Radio } from 'lucide-react'

const statItems = [
  { value: '< 30s', label: 'Avg. Response Time' },
  { value: '6', label: 'AI Agents Active' },
  { value: '99.9%', label: 'System Uptime' },
  { value: '50+', label: 'Languages Supported' },
]

const liveFeeds = [
  { type: 'CRITICAL', color: '#ef4444', text: 'Flood detected — Kerala Zone 4', time: '0:12' },
  { type: 'HIGH', color: '#f97316', text: 'Rescue team dispatched — Chennai', time: '1:45' },
  { type: 'MEDIUM', color: '#eab308', text: 'Medical aid allocated — Odisha', time: '3:22' },
]

export default function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
      style={{
        background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(237,32,7,0.15) 0%, transparent 60%), #0a0a0f',
      }}
    >
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-60 pointer-events-none" />

      {/* Radial glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(237,32,7,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-8 border" style={{ background: 'rgba(237,32,7,0.1)', color: '#ff6b56', borderColor: 'rgba(237,32,7,0.25)' }}>
              <span className="w-1.5 h-1.5 bg-primary-400 rounded-full animate-pulse"></span>
              AI-Powered Disaster Response Platform
              <span className="text-gray-500 ml-1">v2.0</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-display leading-[1.08] tracking-tight mb-6">
              Autonomous
              <br />
              <span className="gradient-text">Disaster</span>
              <br />
              Response AI
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed mb-8 max-w-lg">
              ResQAI is a multi-agent AI ecosystem that autonomously detects, prioritizes, and coordinates emergency responses in real time — saving lives through intelligent automation.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Link to="/dashboard" className="btn-primary flex items-center gap-2">
                <Activity className="w-4 h-4" />
                View Live Dashboard
                <ChevronRight className="w-4 h-4" />
              </Link>
              <a
                href="#solution"
                onClick={(e) => {
                  e.preventDefault()
                  document.querySelector('#solution')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="btn-outline flex items-center gap-2"
              >
                Explore ResQAI
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {statItems.map((s) => (
                <div key={s.label} className="text-center p-3 rounded-lg" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="text-xl font-bold font-display text-white">{s.value}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — live feed / visual */}
          <div className="relative hidden lg:block">
            {/* Main card */}
            <div className="relative rounded-2xl overflow-hidden" style={{ background: 'rgba(22,22,37,0.9)', border: '1px solid rgba(255,255,255,0.08)' }}>
              {/* Header */}
              <div className="px-5 py-4 flex items-center justify-between" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></span>
                  <span className="text-sm font-semibold text-white">ResQAI Control Center</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                  LIVE
                </div>
              </div>

              {/* Radar visualization */}
              <div className="flex items-center justify-center py-8 relative">
                <div className="relative w-56 h-56">
                  {/* Concentric rings */}
                  {[56, 84, 112].map((r, i) => (
                    <div
                      key={i}
                      className="absolute rounded-full"
                      style={{
                        width: r * 2,
                        height: r * 2,
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%,-50%)',
                        border: `1px solid rgba(237,32,7,${0.1 + i * 0.08})`,
                      }}
                    />
                  ))}
                  {/* Sweep line */}
                  <div
                    className="absolute inset-0 animate-radar origin-center"
                    style={{
                      background: 'conic-gradient(from 0deg, transparent 340deg, rgba(237,32,7,0.3) 360deg)',
                      borderRadius: '50%',
                    }}
                  />
                  {/* Center dot */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-primary-500 rounded-full" style={{ boxShadow: '0 0 12px rgba(237,32,7,0.8)' }} />
                  {/* Blip dots */}
                  {[
                    { top: '25%', left: '60%', color: '#ef4444' },
                    { top: '55%', left: '30%', color: '#f97316' },
                    { top: '70%', left: '65%', color: '#eab308' },
                    { top: '35%', left: '40%', color: '#22c55e' },
                  ].map((dot, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 rounded-full"
                      style={{
                        top: dot.top,
                        left: dot.left,
                        backgroundColor: dot.color,
                        boxShadow: `0 0 8px ${dot.color}`,
                        animation: `pulse ${1 + i * 0.3}s ease-in-out infinite`,
                      }}
                    />
                  ))}
                  {/* Crosshairs */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-full h-px" style={{ background: 'rgba(237,32,7,0.1)' }} />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-full w-px" style={{ background: 'rgba(237,32,7,0.1)' }} />
                  </div>
                </div>
              </div>

              {/* Live incident feed */}
              <div className="px-5 pb-5 space-y-2">
                <p className="text-xs text-gray-500 uppercase tracking-widest mb-3">Live Incident Feed</p>
                {liveFeeds.map((feed, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-3 rounded-lg"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded"
                      style={{ backgroundColor: `${feed.color}20`, color: feed.color }}
                    >
                      {feed.type}
                    </span>
                    <span className="text-xs text-gray-300 flex-1">{feed.text}</span>
                    <span className="text-xs text-gray-600">{feed.time}m ago</span>
                  </div>
                ))}
              </div>

              {/* Agent status bar */}
              <div className="px-5 py-3 flex items-center justify-between" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: 'rgba(237,32,7,0.03)' }}>
                {['Detection', 'Priority', 'Resource', 'Comm', 'Predict', 'Coord'].map((a) => (
                  <div key={a} className="flex flex-col items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
                    <span className="text-xs text-gray-500" style={{ fontSize: '9px' }}>{a}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating badges */}
            <div className="absolute -top-4 -right-4 px-3 py-2 rounded-xl text-xs font-semibold animate-float" style={{ background: 'rgba(22,163,74,0.15)', border: '1px solid rgba(22,163,74,0.3)', color: '#4ade80' }}>
              <div className="flex items-center gap-1.5">
                <Zap className="w-3 h-3" />
                12 Rescues Active
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 px-3 py-2 rounded-xl text-xs font-semibold" style={{ background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)', color: '#60a5fa', animationDelay: '2s' }}>
              <div className="flex items-center gap-1.5">
                <Radio className="w-3 h-3" />
                6 Agents Online
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none" style={{ background: 'linear-gradient(transparent, #0a0a0f)' }} />
    </section>
  )
}
