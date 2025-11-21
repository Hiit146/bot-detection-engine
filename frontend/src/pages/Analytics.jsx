export default function Analytics() {
  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="p-8 bg-slate-800/50 rounded-2xl border border-slate-700/50 backdrop-blur-xl">
          <h1 className="text-3xl font-bold text-white mb-4">Analytics & Insights</h1>
          <p className="text-slate-400 mb-8">Coming soon - Track detection history and system performance metrics</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Total Detections', value: '0' },
              { label: 'Bots Found', value: '0' },
              { label: 'Accuracy Rate', value: '0%' },
            ].map((stat, i) => (
              <div key={i} className="p-6 bg-slate-700/50 rounded-lg border border-slate-600">
                <p className="text-slate-400 text-sm mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-cyan-400">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
