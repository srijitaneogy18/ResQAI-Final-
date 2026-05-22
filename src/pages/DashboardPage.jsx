import { useState, useEffect, useRef } from 'react'
import { Activity, AlertTriangle, Users, Package, Radio, TrendingUp, Clock, MapPin, CheckCircle2, AlertOctagon, Wifi, RefreshCw, Bell } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'

// ─── Simulated live data ────────────────────────────────────────────────────

const genIncidentNum = () => Math.floor(Math.random() * 40 + 80)
const genResponseTime = () => (Math.random() * 15 + 18).toFixed(1)
const genActiveTeams = () => Math.floor(Math.random() * 8 + 14)
const genResourceUsage = () => Math.floor(Math.random() * 20 + 65)

const INCIDENT_TYPES = ['Flood', 'Earthquake', 'Cyclone', 'Wildfire', 'Landslide']
const LOCATIONS = ['Kerala Zone 4', 'Chennai District 7', 'Odisha Coast', 'Assam Valley', 'Maharashtra Hills', 'Gujarat Zone 2', 'Tamil Nadu', 'Rajasthan Desert']
const SEVERITY = [
  { label: 'CRITICAL', color: '#ef4444' },
  { label: 'HIGH', color: '#f97316' },
  { label: 'MEDIUM', color: '#eab308' },
  { label: 'LOW', color: '#22c55e' },
]

function randomSeverity() {
  const weights = [0.15, 0.3, 0.35, 0.2]
  const r = Math.random()
  let acc = 0
  for (let i = 0; i < weights.length; i++) {
    acc += weights[i]
    if (r < acc) return SEVERITY[i]
  }
  return SEVERITY[3]
}

function genIncident(id) {
  const sev = randomSeverity()
  return {
    id,
    type: INCIDENT_TYPES[Math.floor(Math.random() * INCIDENT_TYPES.length)],
    location: LOCATIONS[Math.floor(Math.random() * LOCATIONS.length)],
    severity: sev.label,
    color: sev.color,
    time: `${Math.floor(Math.random() * 59)}m ago`,
    status: Math.random() > 0.5 ? 'Active' : 'Resolved',
    affected: Math.floor(Math.random() * 4500 + 200),
  }
}

const initialIncidents = Array.from({ length: 8 }, (_, i) => genIncident(i + 1))

const CHART_LABELS = ['00:00', '02:00', '04:00', '06:00', '08:00', '10:00', '12:00']
const genChartData = () =>
  CHART_LABELS.map((t) => ({
    time: t,
    incidents: Math.floor(Math.random() * 30 + 20),
    resolved: Math.floor(Math.random() * 25 + 10),
    response: parseFloat((Math.random() * 10 + 18).toFixed(1)),
  }))

const resourceData = [
  { name: 'Ambulances', deployed: 32, available: 14, color: '#ef4444' },
  { name: 'Rescue Teams', deployed: 18, available: 7, color: '#f97316' },
  { name: 'Medical Kits', deployed: 245, available: 88, color: '#eab308' },
  { name: 'Food Packs', deployed: 1200, available: 430, color: '#22c55e' },
]

const agentStatusList = [
  { name: 'Detection Agent', task: 'Scanning 14 data streams', status: 'Active', color: '#ef4444' },
  { name: 'Prioritization Agent', task: 'Processing 6 new requests', status: 'Active', color: '#f97316' },
  { name: 'Resource Agent', task: 'Optimizing 3 deployments', status: 'Active', color: '#eab308' },
  { name: 'Communication Agent', task: 'Broadcasting in 8 languages', status: 'Active', color: '#22c55e' },
  { name: 'Prediction Agent', task: 'Analyzing 4 risk zones', status: 'Active', color: '#8b5cf6' },
  { name: 'Coordination Agent', task: 'Syncing 12 teams', status: 'Active', color: '#06b6d4' },
]

const PIE_DATA = [
  { name: 'Flood', value: 35, color: '#3b82f6' },
  { name: 'Earthquake', value: 22, color: '#f97316' },
  { name: 'Cyclone', value: 18, color: '#8b5cf6' },
  { name: 'Wildfire', value: 15, color: '#ef4444' },
  { name: 'Landslide', value: 10, color: '#22c55e' },
]

const ALERT_MESSAGES = [
  'Flood surge detected in Kerala Zone 4 — 3 rescue teams deployed',
  'Earthquake aftershock warning issued for Maharashtra Hills',
  'Medical supplies dispatched to Chennai District 7',
  'Cyclone alert: coastal evacuation initiated in Odisha',
  'Wildfire containment teams activated in Rajasthan',
  'Prediction Agent flags high risk in Assam Valley',
  'Resource reallocation: 5 ambulances redirected to Gujarat Zone 2',
]

// ─── Components ──────────────────────────────────────────────────────────────

function StatCard({ icon: Icon, label, value, sub, color, trend }) {
  return (
    <div className="card-glow p-5">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        {trend && (
          <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'rgba(34,197,94,0.1)', color: '#4ade80' }}>
            {trend}
          </span>
        )}
      </div>
      <div className="text-2xl font-bold font-display text-white">{value}</div>
      <div className="text-sm text-gray-400 mt-0.5">{label}</div>
      {sub && <div className="text-xs text-gray-600 mt-0.5">{sub}</div>}
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg p-3 text-xs" style={{ background: '#161625', border: '1px solid rgba(255,255,255,0.1)' }}>
        <p className="text-gray-400 mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }}>{p.name}: <span className="text-white font-semibold">{p.value}</span></p>
        ))}
      </div>
    )
  }
  return null
}

export default function DashboardPage() {
  const [incidents, setIncidents] = useState(initialIncidents)
  const [stats, setStats] = useState({
    incidents: genIncidentNum(),
    responseTime: genResponseTime(),
    teams: genActiveTeams(),
    resources: genResourceUsage(),
  })
  const [chartData, setChartData] = useState(genChartData())
  const [alertMsg, setAlertMsg] = useState(ALERT_MESSAGES[0])
  const [alertVisible, setAlertVisible] = useState(true)
  const [lastUpdated, setLastUpdated] = useState(new Date())
  const [agentPulse, setAgentPulse] = useState(0)
  const alertIdx = useRef(0)

  // Cycle through live alerts
  useEffect(() => {
    const id = setInterval(() => {
      setAlertVisible(false)
      setTimeout(() => {
        alertIdx.current = (alertIdx.current + 1) % ALERT_MESSAGES.length
        setAlertMsg(ALERT_MESSAGES[alertIdx.current])
        setAlertVisible(true)
      }, 400)
    }, 4000)
    return () => clearInterval(id)
  }, [])

  // Update stats periodically
  useEffect(() => {
    const id = setInterval(() => {
      setStats({
        incidents: genIncidentNum(),
        responseTime: genResponseTime(),
        teams: genActiveTeams(),
        resources: genResourceUsage(),
      })
      setLastUpdated(new Date())
      // Add a new incident occasionally
      if (Math.random() > 0.6) {
        setIncidents((prev) => {
          const newInc = genIncident(Date.now())
          return [newInc, ...prev.slice(0, 9)]
        })
      }
      setAgentPulse((p) => p + 1)
    }, 5000)
    return () => clearInterval(id)
  }, [])

  // Update chart data
  useEffect(() => {
    const id = setInterval(() => {
      setChartData(genChartData())
    }, 10000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="pt-16 min-h-screen" style={{ backgroundColor: '#0a0a0f' }}>
      {/* Dashboard header */}
      <div
        className="sticky top-16 z-40 px-4 py-3"
        style={{ backgroundColor: 'rgba(10,10,15,0.97)', borderBottom: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(12px)' }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse"></span>
              <span className="font-semibold text-white text-sm">ResQAI Control Center</span>
            </div>
            <span className="hidden md:block text-xs text-gray-500 px-2 py-0.5 rounded" style={{ background: 'rgba(255,255,255,0.05)' }}>
              LIVE OPERATIONS
            </span>
          </div>

          {/* Live alert ticker */}
          <div
            className="hidden md:flex flex-1 mx-8 items-center gap-3 px-4 py-2 rounded-lg overflow-hidden"
            style={{ background: 'rgba(237,32,7,0.06)', border: '1px solid rgba(237,32,7,0.15)' }}
          >
            <Bell className="w-3.5 h-3.5 text-primary-400 flex-shrink-0 animate-pulse" />
            <p
              className="text-xs text-gray-300 truncate transition-opacity duration-300"
              style={{ opacity: alertVisible ? 1 : 0 }}
            >
              {alertMsg}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-xs text-gray-500">
              <RefreshCw className="w-3 h-3" />
              {lastUpdated.toLocaleTimeString()}
            </div>
            <div className="flex items-center gap-1.5 text-xs" style={{ color: '#4ade80' }}>
              <Wifi className="w-3 h-3" />
              <span className="hidden sm:inline">Connected</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Stat cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard icon={AlertTriangle} label="Active Incidents" value={stats.incidents} sub="Last 24h" color="#ef4444" trend="+3 new" />
          <StatCard icon={Clock} label="Avg Response Time" value={`${stats.responseTime}s`} sub="Detection to deploy" color="#f97316" />
          <StatCard icon={Users} label="Rescue Teams" value={stats.teams} sub="Currently active" color="#22c55e" trend="On field" />
          <StatCard icon={Package} label="Resource Usage" value={`${stats.resources}%`} sub="Capacity utilized" color="#8b5cf6" />
        </div>

        {/* Main content grid */}
        <div className="grid lg:grid-cols-3 gap-5 mb-5">
          {/* Chart — incidents over time */}
          <div className="lg:col-span-2 card-dark p-5">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-semibold text-white">Incident Activity (24h)</h3>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{ background: '#ef4444' }}></span>Incidents</span>
                <span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{ background: '#22c55e' }}></span>Resolved</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorInc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorRes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#374151" tick={{ fill: '#6b7280', fontSize: 10 }} />
                <YAxis stroke="#374151" tick={{ fill: '#6b7280', fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="incidents" name="Incidents" stroke="#ef4444" strokeWidth={2} fill="url(#colorInc)" />
                <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#22c55e" strokeWidth={2} fill="url(#colorRes)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Disaster type pie */}
          <div className="card-dark p-5">
            <h3 className="text-sm font-semibold text-white mb-5">Disaster Types</h3>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={PIE_DATA} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                  {PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v, n) => [`${v}%`, n]} contentStyle={{ background: '#161625', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-1.5 mt-3">
              {PIE_DATA.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5 text-xs text-gray-400">
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }}></span>
                  {d.name} <span className="text-gray-600">{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Second row */}
        <div className="grid lg:grid-cols-3 gap-5 mb-5">
          {/* Live Incident Table */}
          <div className="lg:col-span-2 card-dark p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white">Live Incident Feed</h3>
              <span className="flex items-center gap-1.5 text-xs text-primary-400">
                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse"></span>
                Real-time
              </span>
            </div>
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {incidents.map((inc) => (
                <div
                  key={inc.id}
                  className="flex items-center gap-3 p-3 rounded-lg transition-colors"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}
                >
                  <span
                    className="flex-shrink-0 text-xs font-bold px-2 py-0.5 rounded"
                    style={{ background: `${inc.color}20`, color: inc.color }}
                  >
                    {inc.severity}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-medium text-white">{inc.type}</span>
                      <span className="text-gray-600 text-xs">—</span>
                      <span className="text-xs text-gray-400 truncate">{inc.location}</span>
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-gray-600">
                        <MapPin className="w-2.5 h-2.5 inline mr-0.5" />
                        {inc.affected.toLocaleString()} affected
                      </span>
                      <span className="text-xs text-gray-600">{inc.time}</span>
                    </div>
                  </div>
                  <span
                    className="flex-shrink-0 text-xs px-2 py-0.5 rounded-full"
                    style={{
                      background: inc.status === 'Active' ? 'rgba(239,68,68,0.12)' : 'rgba(34,197,94,0.12)',
                      color: inc.status === 'Active' ? '#f87171' : '#4ade80',
                    }}
                  >
                    {inc.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Agent Status */}
          <div className="card-dark p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white">AI Agent Status</h3>
              <span className="text-xs text-green-400">{agentStatusList.length} Active</span>
            </div>
            <div className="space-y-3">
              {agentStatusList.map((agent) => (
                <div
                  key={agent.name}
                  className="p-3 rounded-lg"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.04)' }}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-white">{agent.name}</span>
                    <span className="flex items-center gap-1 text-xs text-green-400">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                      {agent.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{agent.task}</p>
                  <div className="mt-2 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${60 + Math.random() * 35}%`,
                        background: `linear-gradient(90deg, ${agent.color}80, ${agent.color})`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Resource bar chart */}
        <div className="card-dark p-5">
          <h3 className="text-sm font-semibold text-white mb-5">Resource Deployment Status</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {resourceData.map((r) => (
              <div key={r.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400">{r.name}</span>
                  <span className="text-xs text-white font-semibold">{r.deployed}</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${(r.deployed / (r.deployed + r.available)) * 100}%`,
                      background: `linear-gradient(90deg, ${r.color}80, ${r.color})`,
                    }}
                  />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-gray-600">Deployed: {r.deployed}</span>
                  <span className="text-xs text-gray-600">Available: {r.available}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Response time bar chart */}
          <div className="mt-8">
            <h4 className="text-xs text-gray-400 mb-4 uppercase tracking-wider">Response Time Trend (seconds)</h4>
            <ResponsiveContainer width="100%" height={120}>
              <BarChart data={chartData} barSize={18}>
                <XAxis dataKey="time" stroke="#374151" tick={{ fill: '#6b7280', fontSize: 10 }} />
                <YAxis stroke="#374151" tick={{ fill: '#6b7280', fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="response" name="Response (s)" fill="#ef4444" opacity={0.8} radius={[3, 3, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
