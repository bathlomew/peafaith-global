const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Focus Areas', href: '#focus' },
  { label: 'Visit', href: '#visit' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-navy-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#" className="group flex items-baseline gap-2">
          <span className="font-display text-2xl font-semibold tracking-wide text-gold-400 transition-colors group-hover:text-gold-500 lg:text-3xl">
            PeaFaith
          </span>
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-white/50 lg:text-sm">
            Global
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium tracking-wide text-white/70 transition-colors hover:text-gold-400"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#visit"
            className="rounded-sm bg-gold-500 px-5 py-2 text-sm font-semibold tracking-wide text-navy-950 transition hover:bg-gold-400"
          >
            Plan Your Visit
          </a>
        </nav>

        <a
          href="#visit"
          className="rounded-sm bg-gold-500 px-4 py-2 text-xs font-semibold tracking-wide text-navy-950 md:hidden"
        >
          Visit
        </a>
      </div>
    </header>
  )
}
