import { Home, Search, ShoppingBag, User } from 'lucide-react'

const TONES = ['bg-rose-100', 'bg-sky-100', 'bg-amber-100', 'bg-emerald-100']

/** Fake shopping app shown behind the survey popup. */
export default function MockAppScreen() {
  return (
    <div
      className="flex h-full flex-col bg-slate-50 pt-10 text-slate-700"
      aria-hidden="true"
    >
      <div className="px-4 pb-3">
        <p className="text-xs text-slate-400">Welcome back</p>
        <p className="text-lg font-bold">Shopfront</p>
      </div>
      <div className="mx-4 mb-3 flex items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs text-slate-400 shadow-sm">
        <Search size={14} />
        Search products
      </div>
      <div className="grid flex-1 grid-cols-2 gap-3 overflow-hidden px-4">
        {TONES.map((t, i) => (
          <div key={t} className="rounded-xl bg-white p-2 shadow-sm">
            <div className={`h-20 rounded-lg ${t}`} />
            <div className="mt-2 h-2 w-3/4 rounded bg-slate-200" />
            <div className="mt-1.5 h-2 w-1/2 rounded bg-slate-100" />
            <span className="sr-only">{i}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex justify-around border-t border-slate-200 bg-white py-3 text-slate-400">
        <Home size={18} />
        <Search size={18} />
        <ShoppingBag size={18} />
        <User size={18} />
      </div>
    </div>
  )
}
