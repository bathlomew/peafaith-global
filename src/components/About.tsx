export default function About() {
  return (
    <section id="about" className="relative bg-navy-900 py-24 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center lg:gap-24 lg:px-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">
            About Us
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white lg:text-5xl">
            Faith that moves mountains — and neighborhoods.
          </h2>
        </div>

        <div className="space-y-6 text-base leading-relaxed text-white/70 lg:text-lg">
          <p>
            PeaFaith Global is a vibrant church in the heart of Columbus, Ohio,
            committed to equipping believers to live fully in the power of God.
            We believe every person carries a divine purpose — in the home, the
            marketplace, and the nations.
          </p>
          <p>
            From intimate prayer gatherings to dynamic worship experiences, we
            create space for the Holy Spirit to move freely. Whether you are
            building a family, advancing your career, or stepping into the
            supernatural life, you belong here.
          </p>
          <p className="font-medium text-gold-400">
            Come as you are. Leave transformed.
          </p>
        </div>
      </div>
    </section>
  )
}
