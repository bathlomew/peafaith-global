export default function Hero() {
  return (
    <section className="relative min-h-svh overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1438232999611-99560599466?auto=format&fit=crop&w=2400&q=80"
        alt="Congregation gathered in worship"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-navy-950/95 via-navy-950/75 to-navy-950/40" />
      <div className="absolute inset-0 bg-linear-to-t from-navy-950 via-transparent to-navy-950/30" />

      <div className="relative mx-auto flex min-h-svh max-w-7xl flex-col justify-end px-6 pb-24 pt-32 lg:px-10 lg:pb-32">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">
          Columbus, Ohio
        </p>
        <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
          PeaFaith Global
        </h1>
        <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-white/75 lg:text-xl">
          A Spirit-led community where prayer, worship, and kingdom living transform
          families, careers, and generations.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#visit"
            className="inline-flex items-center justify-center rounded-sm bg-gold-500 px-8 py-3.5 text-sm font-semibold tracking-wide text-navy-950 transition hover:bg-gold-400"
          >
            Join Us Sunday
          </a>
          <a
            href="#about"
            className="inline-flex items-center justify-center rounded-sm border border-white/20 px-8 py-3.5 text-sm font-medium tracking-wide text-white transition hover:border-gold-400/50 hover:text-gold-400"
          >
            Our Story
          </a>
        </div>
      </div>
    </section>
  )
}
