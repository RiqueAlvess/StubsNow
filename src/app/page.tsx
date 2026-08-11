import Link from "next/link";

const FEATURES = [
  {
    title: "Instant PDF",
    desc: "Your pay stub is generated the moment you submit — no waiting, no email required.",
  },
  {
    title: "No data stored",
    desc: "Nothing is saved to a database. Everything lives in your browser until you download.",
  },
  {
    title: "Two clean templates",
    desc: "Pick a minimal black & white layout or a branded layout with your company logo.",
  },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white">
      <header className="border-b border-border">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <span className="text-lg font-extrabold tracking-tight">
            Stubs<span className="text-accent">Now</span>
          </span>
          <Link
            href="/create"
            className="rounded-full bg-foreground px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Create Pay Stub
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center rounded-full bg-surface px-3 py-1 text-xs font-semibold text-muted">
              Internal tool · no sign-up · no database
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl">
              Generate pay stubs in minutes.
            </h1>
            <p className="mt-4 text-lg text-muted">
              Fill in company, employee and salary details, preview instantly, and
              download a ready-to-use PDF pay stub. Everything runs in this session —
              nothing is written to a database.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/create"
                className="rounded-full bg-accent px-7 py-4 text-base font-semibold text-white transition hover:opacity-90"
              >
                Create Pay Stub →
              </Link>
            </div>
          </div>

          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-2xl border border-border bg-white p-5">
                <h3 className="text-sm font-bold text-foreground">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-6">
        <div className="mx-auto max-w-5xl px-4 text-xs text-muted sm:px-6">
          For internal use only. Tax withholding amounts are estimates and are not
          filed with or reported to any tax authority.
        </div>
      </footer>
    </div>
  );
}
