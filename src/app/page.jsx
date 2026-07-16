// import FontImport from "@/components/FontImport";
import Navbar from "../components/Navbar"
import Hero from "../components/Hero";
import Features from "../components/Features";
import Plans from "@/components/Plans";
import Footer from "@/components/Footer";
const HERO_IMG =
  "https://images.pexels.com/photos/29294526/pexels-photo-29294526.jpeg";

export default function Home() {
  return (
    <div className="font-sans text-slate-900 antialiased">
      <Navbar />

      <div className="relative">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMG})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/40 to-transparent"></div>

        <div className="relative z-10">
          <Hero />
        </div>
      </div>

      <Features />
      <Plans />
      <Footer/>
    </div>
  );
}