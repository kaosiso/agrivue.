function Hero() {
    return (
        <section className="relative z-10 flex min-h-fit items-center py-16 pt-28 sm:h-[90vh] sm:min-h-0 sm:py-0 sm:pt-0 lg:h-[100vh] xl:h-[100vh]">
            <div className="flex w-full flex-col gap-10 px-8 sm:px-12 lg:flex-row lg:items-center lg:justify-start lg:px-16 xl:px-24 xl:pt-24">
                <div className="max-w-xl">
                    <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber-400">
                        <span className="h-px w-6 bg-amber-400"></span>
                        Precision agriculture, from the air
                    </div>
                    <h1 className="font-serif text-4xl font-semibold leading-tight text-stone-100 sm:text-5xl lg:text-6xl">
                        Know your fields <em className="italic text-emerald-400">before</em> they tell you.
                    </h1>
                    <p className="mt-6 max-w-md text-lg leading-relaxed text-slate-300">
                        Drone and satellite imagery turned into stand counts, spray maps, and health alerts —
                        so every decision is made with the season still ahead of you, not behind you.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                        <a href="#pricing" className="rounded-full bg-emerald-500 px-6 py-3.5 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5 hover:bg-emerald-400">
                            Start free trial
                        </a>
                        <a href="#features" className="rounded-full border border-stone-100/30 px-6 py-3.5 text-sm font-semibold text-stone-100 transition-transform hover:-translate-y-0.5 hover:border-opacity-100">
                            See a live field →
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;