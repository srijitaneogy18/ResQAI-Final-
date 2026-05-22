import { Link } from 'react-router-dom'
import { AlertTriangle, Mail, Globe, GitFork, X } from 'lucide-react'

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#0a0a0f', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-primary-600/20 border border-primary-500/40">
                <AlertTriangle className="w-5 h-5 text-primary-400" />
              </div>
              <span className="text-xl font-bold font-display text-white">ResQ<span className="text-primary-400">AI</span></span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              A Multi-Agent AI Ecosystem for Autonomous Disaster Management. Powered by Generative & Agentic AI for real-time emergency response coordination.
            </p>
            <div className="flex gap-3 mt-6">
              <a href="#" className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                <GitFork className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                <X className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-colors" style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-2.5">
              {['Features', 'Architecture', 'Workflow', 'Technology Stack', 'Live Dashboard'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Agents */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">AI Agents</h4>
            <ul className="space-y-2.5">
              {['Detection Agent', 'Prioritization Agent', 'Resource Agent', 'Communication Agent', 'Prediction Agent', 'Coordination Agent'].map(item => (
                <li key={item}>
                  <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <p className="text-xs text-gray-500">
            © 2026 ResQAI. All rights reserved. Built with Generative & Agentic AI.
          </p>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
