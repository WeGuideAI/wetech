import { useEffect, useState } from 'react'
import { ArrowRight, CheckCircle2, Cpu, Sparkles } from 'lucide-react'

const LAUNCH_DATE = new Date('2026-12-01T00:00:00')

function getTimeRemaining() {
  const now = new Date()
  const diff = LAUNCH_DATE.getTime() - now.getTime()

  if (diff <= 0) {
    return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return {
    total: diff,
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  }
}

function CountdownCard({ value, label }) {
  const formatted = String(value).padStart(2, '0')

  return (
    <div className="group relative flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-6 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/40 hover:bg-white/[0.05] sm:px-8 sm:py-8">
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-cyan-500/10 via-transparent to-indigo-500/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span className="font-mono-num relative bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl">
        {formatted}
      </span>
      <span className="relative mt-2 text-xs font-medium uppercase tracking-[0.2em] text-slate-400 sm:text-sm">
        {label}
      </span>
    </div>
  )
}

export default function App() {
  const [timeLeft, setTimeLeft] = useState(getTimeRemaining)
  const [email, setEmail] = useState('')
  const [notified, setNotified] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeRemaining())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const handleNotify = (e) => {
    e.preventDefault()
    setNotified(true)
    setEmail('')
  }

  const isLaunched = timeLeft.total <= 0

  return (
    <div className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#030712] text-slate-100">
      {/* Ambient futuristic background */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/15 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-40 right-1/4 h-[420px] w-[560px] rounded-full bg-indigo-600/15 blur-[140px]" />

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.2)]">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <span className="font-display text-lg font-bold tracking-tight text-white">
              We Tech
            </span>
            <p className="text-[11px] font-medium uppercase tracking-widest text-slate-400">
              St. Dominic
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-md sm:flex">
          <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
          <span>Student Entrepreneurship Initiative</span>
        </div>
      </header>

      {/* Main Hero + Countdown */}
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-12 text-center">
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-300 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
          </span>
          Launching December 1, 2026
        </div>

        <h1 className="font-display bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent sm:text-6xl md:text-7xl">
          The Future of Student{' '}
          <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            Entrepreneurship
          </span>
        </h1>

        <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
          <strong className="font-semibold text-slate-200">We Tech</strong> is
          an entrepreneurship venture born at{' '}
          <strong className="font-semibold text-slate-200">St. Dominic</strong>.
          We&apos;re building something bold for the next generation of student
          innovators.
        </p>

        {/* Countdown */}
        {isLaunched ? (
          <div className="mt-12 rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-8 py-6 backdrop-blur-xl">
            <p className="font-display text-2xl font-bold text-cyan-300 sm:text-3xl">
              We Are Live!
            </p>
            <p className="mt-1 text-sm text-slate-300">
              Welcome to We Tech — December 1, 2026.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid w-full max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            <CountdownCard value={timeLeft.days} label="Days" />
            <CountdownCard value={timeLeft.hours} label="Hours" />
            <CountdownCard value={timeLeft.minutes} label="Minutes" />
            <CountdownCard value={timeLeft.seconds} label="Seconds" />
          </div>
        )}

        {/* Dummy Notify Me Form */}
        <div className="mt-12 w-full max-w-md">
          {notified ? (
            <div className="flex items-center justify-center gap-2.5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-5 py-3.5 text-sm font-medium text-emerald-300 backdrop-blur-md">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>You&apos;re on the list! See you on December 1.</span>
            </div>
          ) : (
            <form
              onSubmit={handleNotify}
              className="flex flex-col gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-2 backdrop-blur-xl sm:flex-row"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for launch updates"
                className="w-full bg-transparent px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(34,211,238,0.25)] transition-all hover:brightness-110 active:scale-[0.98]"
              >
                <span>Notify Me</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mx-auto w-full max-w-6xl px-6 py-6 text-center text-xs text-slate-500">
        © 2026 We Tech · St. Dominic School Entrepreneurship
      </footer>
    </div>
  )
}
