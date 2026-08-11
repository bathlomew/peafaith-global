export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-navy-950 py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center sm:flex-row sm:text-left lg:px-10">
        <div>
          <p className="font-display text-xl font-semibold text-gold-400">
            PeaFaith Global
          </p>
          <p className="mt-1 text-sm text-white/40">
            990 E 16th Ave, Columbus, OH 43211
          </p>
        </div>
        <p className="text-sm text-white/30">
          © {new Date().getFullYear()} PeaFaith Global. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
