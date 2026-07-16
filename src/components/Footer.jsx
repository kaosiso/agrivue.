import { Phone, Mail, ArrowRight } from "lucide-react";

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 2.2.27 2.9.55.7.28 1.3.65 1.9 1.25.6.6.97 1.2 1.25 1.9.28.7.5 1.7.55 2.9.07 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.27 2.2-.55 2.9-.28.7-.65 1.3-1.25 1.9a5.3 5.3 0 0 1-1.9 1.25c-.7.28-1.7.5-2.9.55-1.3.07-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-2.2-.27-2.9-.55a5.3 5.3 0 0 1-1.9-1.25 5.3 5.3 0 0 1-1.25-1.9c-.28-.7-.5-1.7-.55-2.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.27-2.2.55-2.9.28-.7.65-1.3 1.25-1.9A5.3 5.3 0 0 1 6 1.05c.7-.28 1.7-.5 2.9-.55C10.2 0.43 10.6 0.43 12 0.43zm0 1.98c-3.15 0-3.5 0-4.75.07-1.02.05-1.57.22-1.94.36-.49.19-.84.42-1.2.79-.37.36-.6.71-.79 1.2-.14.37-.31.92-.36 1.94-.06 1.25-.07 1.6-.07 4.75s0 3.5.07 4.75c.05 1.02.22 1.57.36 1.94.19.49.42.84.79 1.2.36.37.71.6 1.2.79.37.14.92.31 1.94.36 1.25.06 1.6.07 4.75.07s3.5 0 4.75-.07c1.02-.05 1.57-.22 1.94-.36.49-.19.84-.42 1.2-.79.37-.36.6-.71.79-1.2.14-.37.31-.92.36-1.94.06-1.25.07-1.6.07-4.75s0-3.5-.07-4.75c-.05-1.02-.22-1.57-.36-1.94a3.3 3.3 0 0 0-.79-1.2 3.3 3.3 0 0 0-1.2-.79c-.37-.14-.92-.31-1.94-.36-1.25-.06-1.6-.07-4.75-.07zm0 3.4a4.4 4.4 0 1 1 0 8.8 4.4 4.4 0 0 1 0-8.8zm0 7.26a2.86 2.86 0 1 0 0-5.72 2.86 2.86 0 0 0 0 5.72zm5.6-7.44a1.03 1.03 0 1 1-2.06 0 1.03 1.03 0 0 1 2.06 0z" />
    </svg>
  );
}

function LinkedinIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.95v5.66H9.35V9h3.41v1.56h.05c.48-.9 1.63-1.85 3.36-1.85 3.59 0 4.25 2.36 4.25 5.43v6.31zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

function TwitterIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.9 2.5h3.1l-6.77 7.74L23.2 21.5h-6.23l-4.88-6.38-5.58 6.38H3.4l7.24-8.28L2.8 2.5h6.38l4.4 5.83 5.32-5.83zm-1.09 17.1h1.72L7.28 4.3H5.43l12.38 15.3z" />
    </svg>
  );
}

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21.5v-8.4h2.82l.42-3.27h-3.24V7.75c0-.95.26-1.6 1.63-1.6h1.74V3.24C16.56 3.16 15.55 3.07 14.37 3.07c-2.46 0-4.15 1.5-4.15 4.26v2.5H7.4v3.27h2.82v8.4h3.28z" />
    </svg>
  );
}

const EXPLORE_LINKS = [
  "Why Agrivue",
  "Stories",
  "Research",
  "Blog",
  "Locations",
  "Crop types",
  "FAQ",
];

const RESOURCE_LINKS = [
  "Providers",
  "Cooperatives",
  "Partnerships",
  "Crop health",
  "Season planning",
  "Share field data",
  "Schedule a flight",
];

const ABOUT_LINKS = ["About", "Newsroom", "Careers", "Contact", "Login"];

const SOCIALS = [InstagramIcon, LinkedinIcon, TwitterIcon, FacebookIcon];

function Footer() {
  return (
    <footer className="bg-slate-950">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <a href="#" className="font-serif text-2xl font-bold text-emerald-500">
          agrivue
        </a>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[2.5fr_1.2fr]">
          {/* Left: link columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Explore
              </p>
              <ul className="mt-4 space-y-3">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm font-medium text-stone-100 transition-colors hover:text-emerald-400">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Resources
              </p>
              <ul className="mt-4 space-y-3">
                {RESOURCE_LINKS.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm font-medium text-stone-100 transition-colors hover:text-emerald-400">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                About Agrivue
              </p>
              <ul className="mt-4 space-y-3">
                {ABOUT_LINKS.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm font-medium text-stone-100 transition-colors hover:text-emerald-400">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                Contact us
              </p>
              <ul className="mt-4 space-y-3">
                <li>
                  <a href="tel:+18337736886" className="flex items-center gap-2 text-sm font-medium text-stone-100 transition-colors hover:text-emerald-400">
                    <Phone className="h-4 w-4 shrink-0 text-emerald-500" />
                    +1 833 AGRI VUE
                  </a>
                </li>
                <li>
                  <a href="mailto:hello@agrivue.com" className="flex items-center gap-2 text-sm font-medium text-stone-100 transition-colors hover:text-emerald-400">
                    <Mail className="h-4 w-4 shrink-0 text-emerald-500" />
                    hello@agrivue.com
                  </a>
                </li>
              </ul>

              <div className="mt-6 flex items-center gap-3">
                {SOCIALS.map((Icon, i) => (
                  <a key={i} href="#" className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-slate-950 transition-transform hover:-translate-y-0.5">
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: newsletter card */}
          <div className="overflow-hidden rounded-2xl bg-emerald-600">
            <div className="p-8">
              <h3 className="font-serif text-xl font-bold leading-snug text-white sm:text-2xl lg:text-xl xl:text-2xl">
                Our field insights straight to your inbox
              </h3>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  placeholder="First name *"
                  className="w-full rounded-lg border border-white/20 bg-emerald-700/40 px-4 py-3 text-sm text-white placeholder:text-emerald-100/70 focus:outline-none focus:ring-2 focus:ring-white/40 sm:w-1/2"
                />
                <input
                  type="text"
                  placeholder="Last name *"
                  className="w-full rounded-lg border border-white/20 bg-emerald-700/40 px-4 py-3 text-sm text-white placeholder:text-emerald-100/70 focus:outline-none focus:ring-2 focus:ring-white/40 sm:w-1/2"
                />
              </div>

              <div className="mt-3 flex items-center gap-2 rounded-lg border border-white/20 bg-emerald-700/40 pr-2">
                <input
                  type="email"
                  placeholder="Your email *"
                  className="w-full rounded-lg bg-transparent px-4 py-3 text-sm text-white placeholder:text-emerald-100/70 focus:outline-none"
                />
                <button
                  aria-label="Subscribe"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-emerald-700 transition-transform hover:-translate-y-0.5"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>Copyright © 2026 - All rights reserved by Agrivue, Inc.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#" className="font-medium text-stone-300 transition-colors hover:text-emerald-400">
              Privacy notice
            </a>
            <a href="#" className="font-medium text-stone-300 transition-colors hover:text-emerald-400">
              Terms and conditions
            </a>
            <a href="#" className="font-medium text-stone-300 transition-colors hover:text-emerald-400">
              Cookie notice
            </a>
            <span className="text-slate-500">Financing partners where available</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;