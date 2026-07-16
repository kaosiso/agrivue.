const PLANS = [
  {
    name: "Field Pro",
    scanTime: "COVERAGE ~500 ACRES / FLIGHT",
    copy: "Our most complete plan pairs AI Stand Counts, variable-rate Spraying Maps, and high-resolution Stitching & Boundaries across every field, all built to support long-term yield and input efficiency.",
    accent: "from-emerald-400 via-teal-400 to-lime-300",
  },
  {
    name: "Field Standard",
    scanTime: "COVERAGE ~250 ACRES / FLIGHT",
    copy: "A proactive crop assessment that pairs orthomosaic Stitching & Boundaries with weekly Plant Health Alerts to help you track multiple areas of the farm.",
    accent: "from-emerald-400 via-teal-400 to-lime-300",
  },
  {
    name: "Field Core",
    scanTime: "COVERAGE ~100 ACRES / FLIGHT",
    copy: "Our entry-level plan includes an AI Stand Count and boundary map for a single field, giving you a clean baseline to build your season around.",
    accent: "from-emerald-400 via-teal-400 to-lime-300",
  },
];

function PlanCard({ plan }) {
  return (
    <div className="relative flex flex-col overflow-hidden rounded-2xl border border-emerald-900/10 bg-white p-8 shadow-sm">
      <div
        className={`pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 rotate-12 bg-gradient-to-br ${plan.accent} opacity-20 blur-2xl`}
      ></div>
      <div
        className={`pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rotate-45 bg-gradient-to-br ${plan.accent} opacity-30`}
        style={{
          clipPath: "polygon(30% 100%, 100% 30%, 100% 100%)",
        }}
      ></div>

      <div className="relative">
        <p className="font-mono text-xs font-semibold tracking-widest text-emerald-600">
          {plan.scanTime}
        </p>
        <h3 className="mt-3 font-serif text-2xl font-bold text-emerald-950">
          {plan.name}
        </h3>
        <div className="mt-4 h-px w-full bg-emerald-900/10"></div>
        <p className="mt-5 max-w-[85%] text-sm leading-relaxed text-slate-600">
          {plan.copy}
        </p>

        <a href="#"
          className="mt-8 inline-block rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:bg-emerald-500"
        >
          Join now
        </a>
      </div>
    </div>
  );
}

function Plans() {
  return (
    <section className="bg-gradient-to-b from-emerald-50 to-white py-24">
      <div className="mx-auto max-w-7xl px-6 text-center">
        <div className="mb-5 flex items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-600">
          <span className="h-px w-6 bg-emerald-600"></span>
          Plans built around your season
          <span className="h-px w-6 bg-emerald-600"></span>
        </div>

        <h2 className="font-serif text-4xl font-semibold leading-tight text-emerald-950 sm:text-5xl">
          A smarter path to <em className="italic text-emerald-600">healthier</em>
          <br />
          fields starts here
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
          Our plans help you follow your farm over time, turning satellite
          and drone imagery into decisions you can act on, and making
          proactive scouting something you stick with all season long.
        </p>

        <div className="mt-14 grid grid-cols-1 gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>

        <a href="#"
          className="mt-12 inline-block rounded-full border border-emerald-600/30 px-8 py-3 text-sm font-semibold uppercase tracking-wide text-emerald-700 transition-transform hover:-translate-y-0.5 hover:border-opacity-100"
        >
          See pricing
        </a>
      </div>
    </section>
  );
}

export default Plans;