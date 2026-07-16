const FEATURES = [
  {
    title: "AI Stand Counts",
    copy: "Get precise germination rates, average plant density, and total plant counts to optimize replanting decisions, assess sowing and planting quality, and predict yield potential.",
    img: "https://images.pexels.com/photos/3152731/pexels-photo-3152731.jpeg",
  },
  {
    title: "Spraying maps",
    copy: "Save up to 75% on herbicides and fertilizers with AI-generated variable rate application maps, maximizing input efficiency while reducing costs.",
    img: "https://images.pexels.com/photos/34182367/pexels-photo-34182367.jpeg",
  },
  {
    title: "Plant health alerts",
    copy: "Stay ahead of potential issues with weekly health reports and alerts generated from satellite imagery, empowering faster and more effective field scouting.",
    img: "https://images.pexels.com/photos/10326992/pexels-photo-10326992.jpeg",
  },
  {
    title: "Stitching & Boundaries",
    copy: "Generate high-resolution RGB and Multispectral orthomosaic maps. Define field boundaries and mark obstacles with precision using measurement tools.",
    img: "https://images.pexels.com/photos/12612073/pexels-photo-12612073.jpeg",
  },
];

function FeatureCard({ f }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-100 border-opacity-10 bg-white shadow-sm">
      <div
        className="mb-6 aspect-[4/3] w-full bg-cover bg-center lg:mb-8"
        style={{ backgroundImage: `url(${f.img})` }}
      ></div>
      <div className="flex flex-1 flex-col px-4 pb-4 lg:px-6 lg:pb-6 xl:px-7 xl:pb-7">
        <h3 className="mb-3 text-center font-serif text-xl font-medium- text-slate-700 sm:text-2xl lg:mb-4 lg:text-2xl xl:text-3xl">
          {f.title}
        </h3>
        <p className="mb-6 flex-1 text-center text-sm leading-relaxed text-slate-500 lg:mb-8 lg:text-base xl:text-lg">
          {f.copy}
        </p>

        <a
          href="#"
          className="mx-auto rounded-full bg-emerald-600 px-8 py-3 text-sm font-bold uppercase tracking-wide text-white lg:px-10 lg:py-3.5 lg:text-base"
        >
          Free trial
        </a>
      </div>
    </div>
  );
}

function Features() {
  return (
    <section id="features" className="bg-stone-50 py-20 sm:py-28">
      <div className="mx-auto px-6 sm:px-8 lg:px-10 xl:px-16 2xl:px-24">
        <h2 className="mb-14 text-center font-serif text-3xl font-medium text-slate-700 sm:text-4xl lg:mb-20 lg:text-5xl xl:text-6xl">
          Smarter Farming Starts Here
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 xl:gap-10">
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} f={f} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;