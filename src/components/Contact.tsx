export default function Contact() {
  return (
    <section id="contact" className="bg-navy-950 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-gold-400">
              Contact
            </p>
            <h2 className="mt-4 font-display text-4xl font-semibold leading-tight text-white lg:text-5xl">
              Reach out. We are here for you.
            </h2>
            <p className="mt-6 text-base leading-relaxed text-white/60 lg:text-lg">
              Have a prayer request, question about our ministries, or want to
              connect with a pastor? Send us a message and our team will respond
              promptly.
            </p>

            <dl className="mt-10 space-y-4 text-sm">
              <div>
                <dt className="font-medium uppercase tracking-wider text-gold-400">
                  Email
                </dt>
                <dd className="mt-1">
                  <a
                    href="mailto:hello@peafaithglobal.org"
                    className="text-white/70 transition hover:text-gold-400"
                  >
                    hello@peafaithglobal.org
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-medium uppercase tracking-wider text-gold-400">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a
                    href="tel:+16145550100"
                    className="text-white/70 transition hover:text-gold-400"
                  >
                    (614) 555-0100
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault()
            }}
          >
            <div>
              <label htmlFor="name" className="sr-only">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Your name"
                className="w-full border-b border-white/15 bg-transparent px-0 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-gold-400"
              />
            </div>
            <div>
              <label htmlFor="email" className="sr-only">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="Email address"
                className="w-full border-b border-white/15 bg-transparent px-0 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-gold-400"
              />
            </div>
            <div>
              <label htmlFor="message" className="sr-only">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="How can we help?"
                className="w-full resize-none border-b border-white/15 bg-transparent px-0 py-3 text-white placeholder:text-white/30 outline-none transition focus:border-gold-400"
              />
            </div>
            <button
              type="submit"
              className="mt-2 rounded-sm bg-gold-500 px-8 py-3.5 text-sm font-semibold tracking-wide text-navy-950 transition hover:bg-gold-400"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
