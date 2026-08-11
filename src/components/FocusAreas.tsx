const focusAreas = [
  {
    title: 'Prayer',
    description:
      'Intercession that shifts atmospheres — corporate prayer nights and personal devotion that anchors every area of life.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 3v2.25M12 18.75V21M4.5 12H2.25M21.75 12H19.5M5.636 5.636L4.125 4.125M19.875 19.875l-1.411-1.411M5.636 18.364L4.125 19.875M19.875 4.125l-1.411 1.411M12 8.25a3.75 3.75 0 100 7.5 3.75 3.75 0 000-7.5z"
      />
    ),
  },
  {
    title: 'Worship',
    description:
      'Spirit-filled worship that ushers in the presence of God — lifting hearts, healing wounds, and releasing breakthrough.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"
      />
    ),
  },
  {
    title: 'Family Life',
    description:
      'Strong marriages, thriving children, and generational legacy built on biblical foundations and community support.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M18 18.72a9.09 9.09 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
      />
    ),
  },
  {
    title: 'Career Advancement',
    description:
      'Kingdom principles for the marketplace — integrity, excellence, and divine favor in every professional calling.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 21h16.5M4.5 9.75v10.5m3-6.75h.008v.008H7.5V3m3 6.75h.008v.008H10.5V3m3 6.75h.008v.008H13.5V3m3 6.75h.008v.008H16.5V3m3 6.75v10.5"
      />
    ),
  },
  {
    title: 'The Supernatural Life',
    description:
      'Miracles, healing, and prophetic encounters are not reserved for yesterday — they are the normal Christian life.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456z"
      />
    ),
  },
  {
    title: 'Kingdom Mindset',
    description:
      'Renewing the mind with Scripture and revelation — thinking, speaking, and acting like citizens of heaven on earth.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
      />
    ),
  },
]

export default function FocusAreas() {
  return (
    <section id="focus" className="bg-navy-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">
            Focus Areas
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white lg:text-5xl">
            Six pillars that shape how we live and lead.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/60 lg:text-lg">
            Every ministry at PeaFaith Global flows through these core focus areas,
            designed to equip you for every dimension of kingdom life.
          </p>
        </div>

        <ul className="mt-16 grid gap-px bg-white/5 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area) => (
            <li
              key={area.title}
              className="group bg-navy-950 p-8 transition-colors hover:bg-navy-900 lg:p-10"
            >
              <svg
                className="mb-5 h-8 w-8 stroke-gold-400"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                aria-hidden="true"
              >
                {area.icon}
              </svg>
              <h3 className="font-display text-2xl font-semibold text-white">
                {area.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/60 lg:text-base">
                {area.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
