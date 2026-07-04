function App() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Header / Logo Area */}
      <div className="mb-8 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-emerald-400 mb-2">
          CINEMATA
        </h1>
        <p className="text-slate-400 text-lg">
          Your Ultimate Movie Portfolio Project
        </p>
      </div>

      {/* Status Card */}
      <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl p-6 max-w-md w-full text-center shadow-xl">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-white mb-2">Setup Berhasil!</h2>
        <p className="text-slate-300 text-sm mb-4">
          Vite + React + Tailwind CSS v3 sudah siap digunakan.
        </p>
        <div className="flex gap-2 justify-center">
          <span className="px-3 py-1 bg-slate-700 rounded-full text-xs text-slate-300">Vite</span>
          <span className="px-3 py-1 bg-slate-700 rounded-full text-xs text-slate-300">React</span>
          <span className="px-3 py-1 bg-slate-700 rounded-full text-xs text-slate-300">Tailwind</span>
        </div>
      </div>

      {/* Footer Info */}
      <p className="mt-8 text-slate-500 text-xs">
        Next Step: Slicing UI from Figma & Integrating TMDB API
      </p>
    </div>
  )
}

export default App