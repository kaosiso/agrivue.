"use client"
import { useState, useEffect } from "react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { label: "Platform ▾", href: "#features" },
    { label: "Plans ▾", href: "#pricing" },
    { label: "Resources ▾", href: "#" },
    { label: "About us ▾", href: "#" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled
        ? "border-b border-stone-100/10 bg-slate-950/80 backdrop-blur"
        : "border-b border-transparent bg-transparent"
        }`}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-6 sm:py-5 lg:px-8">
        <a href="#" className="flex items-center gap-2 font-serif text-lg font-bold text-emerald-500 sm:text-xl lg:text-2xl xl:text-3xl">
          agrivue
        </a>

        <div className="flex items-center gap-4 sm:gap-6 lg:gap-9">
          <nav className="hidden items-center gap-2 lg:flex lg:gap-4 xl:gap-9">
            {navLinks.map((link) => (
              <a key={link.label}
                href={link.href}
                className="rounded-full px-3 py-2 text-base font-medium text-white transition-colors hover:bg-white hover:text-black xl:px-4 xl:text-lg"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3 sm:gap-5">
            <a href="#" className="hidden rounded-full px-4 py-2 text-base font-medium text-white transition-colors hover:bg-white hover:text-black sm:block lg:text-lg">
              Login
            </a>

            <a href="#"
              className="hidden rounded-full bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-transform hover:-translate-y-0.5 hover:bg-emerald-400 sm:block sm:px-6 sm:py-3 sm:text-base lg:text-lg"
            >
              Start free trial
            </a>
            <button
              className="flex flex-col gap-1.5 lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
            >
              <span
                className={`h-0.5 w-6 bg-stone-100 transition-transform ${isOpen ? "translate-y-2 rotate-45" : ""
                  }`}
              ></span>
              <span
                className={`h-0.5 w-6 bg-stone-100 transition-opacity ${isOpen ? "opacity-0" : "opacity-100"
                  }`}
              ></span>
              <span
                className={`h-0.5 w-6 bg-stone-100 transition-transform ${isOpen ? "-translate-y-2 -rotate-45" : ""
                  }`}
              ></span>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="absolute inset-x-0 top-full z-20 border-b border-stone-100/10 bg-slate-950 px-5 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a key={link.label}
                href={link.href}
                className="rounded-lg px-4 py-3 text-base font-medium text-white transition-colors hover:bg-white hover:text-black"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <a
              href="#"
              className="mt-2 rounded-lg px-4 py-3 text-base font-medium text-white transition-colors hover:bg-white hover:text-black sm:hidden"
              onClick={() => setIsOpen(false)}
            >
              Login
            </a>

            <a href="#"
              className="mt-2 rounded-full bg-emerald-500 px-6 py-3 text-center text-base font-semibold text-slate-950 transition-transform hover:-translate-y-0.5 hover:bg-emerald-400 sm:hidden"
              onClick={() => setIsOpen(false)}
            >
              Start free trial
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;