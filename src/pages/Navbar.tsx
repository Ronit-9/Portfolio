import { useLayoutEffect, useRef, useState } from 'react'
import type { Route } from '../hooks/useRoute'

type NavbarProps = {
  activePage: string
  theme: 'light' | 'dark'
  onNavigate: (page: Route) => void
  onThemeToggle: () => void
}

const pages = ['home', 'work', 'skills', 'about', 'cv', 'contact'] as const

function Navbar({ activePage, theme, onNavigate, onThemeToggle }: NavbarProps) {
  const navRef = useRef<HTMLElement>(null)
  const [indicator, setIndicator] = useState({ left: 0, width: 0 })

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const nav = navRef.current
      const activeLink = nav?.querySelector<HTMLAnchorElement>('.active')
      if (!nav || !activeLink) return

      setIndicator({ left: activeLink.offsetLeft, width: activeLink.offsetWidth })
    }

    updateIndicator()
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [activePage])

  return (
    <header className="sticky top-0 z-20 flex h-21.5 items-center justify-between px-[clamp(18px,2vw,30px)] backdrop-blur-[18px] saturate-[135%] bg-(--header) border border-white/25 border-b-(--line) rounded-b-[18px] shadow-[0_12px_30px_rgba(28,28,26,.08),inset_0_1px_0_rgba(255,255,255,.35)] max-md:h-auto max-md:min-h-18 max-md:flex-wrap max-md:gap-y-1 max-md:px-2.5 max-md:py-2">
      <a className="text-[25px] font-bold tracking-[-1.5px] no-underline max-md:text-[22px]" href="#home" aria-label="Ronit Khadka home">
        RK<span className="text-(--coral)">.</span>
      </a>
      <nav className="relative flex gap-7.5 pb-2.25 max-md:order-3 max-md:w-full max-md:justify-between max-md:gap-1 max-md:px-1 max-md:pb-1" aria-label="Main navigation" ref={navRef}>
        {pages.map((page) => (
          <a
            className={`font-['DM_Mono'] text-[11px] uppercase tracking-[.03em] no-underline transition-colors ${activePage === page ? 'active text-(--ink)' : 'text-(--muted) hover:text-(--ink)'} max-md:text-[8px]`}
            href={`#${page}`}
            key={page}
            onClick={() => onNavigate(page)}
          >
            {page}
          </a>
        ))}
        <span
          aria-hidden="true"
          className="nav-indicator animate-nav-wave absolute -bottom-0.5 h-1.25 origin-center rounded-[50%] bg-(--coral) transition-[left,width] duration-550"
          style={{ left: indicator.left, width: indicator.width }}
        />
      </nav>
      <button
        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-(--line) bg-transparent text-base text-(--ink) transition hover:rotate-[12deg] hover:border-(--acid) hover:bg-(--acid) max-md:h-7.5 max-md:w-7.5"
        onClick={onThemeToggle}
        title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
        type="button"
      >
        <span aria-hidden="true">{theme === 'light' ? '◐' : '☼'}</span>
      </button>
    </header>
  )
}

export default Navbar