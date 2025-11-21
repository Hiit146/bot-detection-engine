import { AlertTriangle, CheckCircle, AlertCircle } from 'lucide-react'

export default function ResultCard({ result }) {
  if (!result) return null

  const getBotIndicator = () => {
    if (result.confidence > 0.8) {
      return {
        icon: AlertTriangle,
        color: 'text-red-400',
        bg: 'bg-red-500/10',
        border: 'border-red-500/30',
        label: 'Likely Bot',
      }
    } else if (result.confidence > 0.6) {
      return {
        icon: AlertCircle,
        color: 'text-yellow-400',
        bg: 'bg-yellow-500/10',
        border: 'border-yellow-500/30',
        label: 'Suspicious',
      }
    } else {
      return {
        icon: CheckCircle,
        color: 'text-green-400',
        bg: 'bg-green-500/10',
        border: 'border-green-500/30',
        label: 'Legitimate',
      }
    }
  }

  const indicator = getBotIndicator()
  const Icon = indicator.icon

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Main Result */}
      <div className={`p-6 rounded-lg border ${indicator.bg} ${indicator.border}`}>
        <div className="flex items-center gap-4">
          <Icon className={`w-12 h-12 ${indicator.color}`} />
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-white">{indicator.label}</h3>
            <p className="text-slate-300">User ID: {result.user_id}</p>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
          <p className="text-slate-400 text-sm">Confidence Score</p>
          <p className="text-3xl font-bold text-cyan-400">{(result.confidence * 100).toFixed(1)}%</p>
        </div>
        <div className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
          <p className="text-slate-400 text-sm">Risk Score</p>
          <p className="text-3xl font-bold text-orange-400">{result.risk_score.toFixed(1)}</p>
        </div>
        <div className="p-4 bg-slate-700/50 rounded-lg border border-slate-600">
          <p className="text-slate-400 text-sm">Classification</p>
          <p className="text-3xl font-bold text-white">{result.is_bot ? 'BOT' : 'HUMAN'}</p>
        </div>
      </div>

      {/* Recommendation */}
      <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
        <p className="text-slate-300">
          <span className="font-semibold text-blue-400">Recommendation:</span> {result.recommendation}
        </p>
      </div>

      {/* Features Breakdown */}
      <div className="p-4 bg-slate-700/30 rounded-lg border border-slate-600">
        <h4 className="font-semibold text-white mb-4">Feature Analysis</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
          {Object.entries(result.features).slice(0, 8).map(([key, value]) => (
            <div key={key} className="flex justify-between items-center py-2 px-3 bg-slate-700/50 rounded">
              <span className="text-slate-400 capitalize">{key.replace(/_/g, ' ')}:</span>
              <span className="text-cyan-400 font-semibold">
                {typeof value === 'number' ? value.toFixed(2) : value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Timestamp */}
      <p className="text-xs text-slate-500 text-center">
        Analyzed at: {new Date(result.timestamp).toLocaleString()}
      </p>
    </div>
  )
}