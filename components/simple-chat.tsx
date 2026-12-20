'use client'

import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'

function DarkVectorBackdrop() {
  return (
    <svg className="vector-art vector-art-dark" viewBox="0 0 740 270" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="dark-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#29466f" stopOpacity=".68" />
          <stop offset="1" stopColor="#111d3b" stopOpacity=".88" />
        </linearGradient>
        <linearGradient id="dark-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d9f3ff" />
          <stop offset=".38" stopColor="#5d9fff" />
          <stop offset=".72" stopColor="#8edbff" />
          <stop offset="1" stopColor="#e4f7ff" />
        </linearGradient>
        <filter id="blue-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
      </defs>
      <rect width="740" height="270" fill="#080f25" />
      <g fill="none" stroke="#438dff" strokeWidth="5" opacity=".55" filter="url(#blue-glow)">
        <rect x="37" y="21" width="104" height="104" rx="19" />
        <rect x="155" y="21" width="208" height="69" rx="12" />
        <circle cx="433" cy="74" r="53" />
        <rect x="507" y="21" width="111" height="114" rx="0" />
        <rect x="631" y="21" width="93" height="114" rx="11" />
        <rect x="37" y="135" width="104" height="137" rx="20" />
        <rect x="160" y="101" width="186" height="171" rx="53" />
        <rect x="361" y="143" width="205" height="47" rx="0" />
        <rect x="356" y="199" width="208" height="69" rx="34" />
        <ellipse cx="649" cy="211" rx="71" ry="59" />
      </g>
      <g fill="url(#dark-glass)" stroke="url(#dark-edge)" strokeWidth="1.15">
        <rect x="37" y="21" width="104" height="104" rx="19" />
        <rect x="155" y="21" width="208" height="69" rx="12" />
        <circle cx="433" cy="74" r="53" />
        <rect x="507" y="21" width="111" height="114" />
        <rect x="631" y="21" width="93" height="114" rx="11" />
        <rect x="37" y="135" width="104" height="137" rx="20" />
        <rect x="160" y="101" width="186" height="171" rx="53" />
        <rect x="361" y="143" width="205" height="47" />
        <rect x="356" y="199" width="208" height="69" rx="34" />
        <ellipse cx="649" cy="211" rx="71" ry="59" />
      </g>
    </svg>
  )
}

function LightVectorBackdrop() {
  return (
    <svg className="vector-art vector-art-light" viewBox="0 0 740 330" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="light-panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8995a9" stopOpacity=".72" />
          <stop offset="1" stopColor="#78869c" stopOpacity=".5" />
        </linearGradient>
        <linearGradient id="light-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8fbff" />
          <stop offset=".5" stopColor="#dbe5f1" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      <rect width="740" height="330" fill="#59677f" />
      <g fill="url(#light-panel)" stroke="url(#light-edge)" strokeWidth="1.15">
        <rect x="30" y="35" width="76" height="76" rx="9" />
        <rect x="123" y="35" width="41" height="76" rx="8" />
        <rect x="180" y="35" width="39" height="76" rx="8" />
        <rect x="233" y="35" width="41" height="76" rx="8" />
        <rect x="291" y="35" width="41" height="76" rx="8" />
        <rect x="353" y="35" width="84" height="41" rx="10" />
        <rect x="366" y="84" width="68" height="38" rx="10" />
        <rect x="452" y="35" width="101" height="194" rx="13" />
        <rect x="30" y="131" width="116" height="41" rx="12" />
        <rect x="163" y="135" width="108" height="13" rx="5" />
        <rect x="292" y="135" width="46" height="13" rx="6" />
        <rect x="348" y="135" width="86" height="13" rx="6" />
        <rect x="163" y="156" width="40" height="14" rx="5" />
        <rect x="208" y="156" width="63" height="14" rx="6" />
        <rect x="284" y="156" width="150" height="14" rx="7" />
        <rect x="30" y="184" width="72" height="39" rx="11" />
        <rect x="121" y="184" width="77" height="43" rx="12" />
        <rect x="224" y="181" width="54" height="15" rx="7" />
        <rect x="292" y="181" width="43" height="15" rx="7" />
        <rect x="344" y="181" width="31" height="15" rx="7" />
        <rect x="383" y="181" width="25" height="15" rx="7" />
        <circle cx="427" cy="189" r="6" />
        <rect x="224" y="207" width="64" height="15" rx="7" />
        <rect x="299" y="207" width="39" height="15" rx="7" />
        <rect x="345" y="207" width="31" height="15" rx="7" />
        <rect x="384" y="207" width="24" height="15" rx="7" />
        <rect x="30" y="244" width="58" height="72" rx="10" />
        <rect x="109" y="244" width="129" height="72" rx="10" />
        <rect x="263" y="244" width="109" height="34" rx="9" />
        <rect x="263" y="289" width="109" height="27" rx="13" />
        <rect x="405" y="244" width="41" height="41" rx="12" />
        <circle cx="479" cy="265" r="21" />
        <rect x="511" y="244" width="43" height="41" rx="9" />
        <rect x="405" y="300" width="149" height="15" rx="8" />
      </g>
    </svg>
  )
}

export function SimpleChat() {
  const { resolvedTheme, setTheme } = useTheme()
  const isDark = resolvedTheme === 'dark'

  return (
    <main className="home-page-shell flex min-h-dvh flex-col">
      <DarkVectorBackdrop />
      <LightVectorBackdrop />

      <header className="flex items-center justify-end px-5 py-4 sm:px-8">
        <button
          type="button"
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          className="vector-theme-toggle flex h-10 w-10 items-center justify-center rounded-full transition"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </header>

      <section className="mx-auto flex w-full max-w-4xl flex-1 items-center px-4 pb-20 sm:px-8">
        <div className="home-prompt-card w-full">
          <textarea
            aria-label="Message"
            placeholder=""
            rows={3}
            className="block max-h-48 min-h-24 w-full resize-none bg-transparent px-5 py-4 text-sm text-slate-900 outline-none dark:text-slate-100"
          />
        </div>
      </section>
    </main>
  )
}
