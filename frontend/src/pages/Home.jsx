import { useState } from 'react'
import DetectionForm from '../components/DetectionForm'
import ResultCard from '../components/ResultCard'
import { detectionService } from '../services/api'

export default function Home() {
  const [result, setResult] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleDetect = async (userId, platform) => {
    setIsLoading(true)
    try {
      const data = await detectionService.detectBot(userId, platform)
      setResult(data)
    } catch (error) {
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen py-8 sm:py-12 lg:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mb-4">
            Bot Detection Engine
          </h1>
          <p className="text-lg text-slate-300">
            Advanced ML-based detection system for identifying fake accounts and bots across social media platforms
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form Section */}
          <div className="p-8 bg-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-xl">
            <h2 className="text-2xl font-bold text-white mb-6">Quick Check</h2>
            <DetectionForm onDetect={handleDetect} isLoading={isLoading} />
          </div>

          {/* Result Section */}
          <div className="p-8 bg-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-xl">
            <h2 className="text-2xl font-bold text-white mb-6">Analysis Results</h2>
            {result ? (
              <ResultCard result={result} />
            ) : (
              <div className="h-full flex items-center justify-center text-center">
                <div>
                  <p className="text-slate-400 text-lg mb-4">No analysis yet</p>
                  <p className="text-slate-500 text-sm">Enter a user ID and click analyze to get started</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}