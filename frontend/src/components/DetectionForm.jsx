import { useState } from 'react'
import { Search, AlertCircle } from 'lucide-react'
import LoadingSpinner from './LoadingSpinner'

export default function DetectionForm({ onDetect, isLoading }) {
  const [userId, setUserId] = useState('')
  const [platform, setPlatform] = useState('twitter')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!userId.trim()) {
      setError('Please enter a user ID')
      return
    }

    try {
      await onDetect(userId, platform)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="space-y-4">
        {/* Platform Selection */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {['twitter', 'instagram', 'tiktok'].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPlatform(p)}
              className={`px-4 py-3 rounded-lg font-medium transition-all capitalize ${
                platform === p
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/50'
                  : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* User ID Input */}
        <div className="relative">
          <Search className="absolute left-4 top-4 text-slate-400 w-5 h-5" />
          <input
            type="text"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            placeholder="Enter user ID or username"
            className="w-full pl-12 pr-4 py-4 bg-slate-700/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 transition-all"
            disabled={isLoading}
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <LoadingSpinner />
              Analyzing...
            </>
          ) : (
            'Analyze Account'
          )}
        </button>
      </div>
    </form>
  )
}
