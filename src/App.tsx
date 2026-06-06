
import Greeting from './components/Greeting'
import Counter from './components/Counter'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-10 px-6 py-16">

      {/* Greeting component — passing name as a string prop */}
      
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 w-full max-w-sm">
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">
          Code 01 — Functional Component
        </p>
        <Greeting name="John" />
      </div>

      {/* Counter component — manages its own state */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 w-full max-w-sm">
        <p className="text-xs text-gray-400 uppercase tracking-widest mb-3">
          Code 02 — Class Component
        </p>
        <Counter />
      </div>

    </div>
  )
}

export default App