const serviceTimes = [
  { day: 'Sunday', time: '10:00 AM', label: 'Worship & Word' },
  { day: 'Wednesday', time: '7:00 PM', label: 'Midweek Prayer' },
  { day: 'Thursday', time: '7:00 PM', label: 'Bible Study & Fellowship' },
]

const address = '990 E 16th Ave, Columbus, OH 43211'
const mapEmbedUrl =
  'https://maps.google.com/maps?q=990+E+16th+Ave,+Columbus,+OH+43211&output=embed'

export default function Visit() {
  return (
    <section id="visit" className="bg-navy-900 py-24 lg:py-32">
      <div className="absolute inset-x-0 h-px bg-linear-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">
            Visit Us
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white lg:text-5xl">
            We would love to meet you.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/60 lg:text-lg">
            Join us at our Columbus campus. There is no dress code, no perfect
            background required — just come ready to encounter God.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
              Service Times
            </h3>
            <ul className="mt-6 space-y-6">
              {serviceTimes.map((service) => (
                <li
                  key={service.day}
                  className="border-l-2 border-gold-500/40 pl-5"
                >
                  <p className="font-display text-xl font-semibold text-white">
                    {service.day}
                  </p>
                  <p className="mt-1 text-gold-400">{service.time}</p>
                  <p className="mt-1 text-sm text-white/50">{service.label}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-400">
                Location
              </h3>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                {address}
              </p>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-gold-400 transition hover:text-gold-500"
              >
                Get directions →
              </a>
            </div>
          </div>

          <div className="overflow-hidden lg:col-span-3">
            <iframe
              title="PeaFaith Global location on Google Maps"
              src={mapEmbedUrl}
              className="h-80 w-full grayscale-[30%] contrast-[1.1] lg:h-full lg:min-h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}
