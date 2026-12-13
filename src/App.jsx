import { ThemeProvider } from "@/context/ThemeContext";
import { Navbar } from "@/layout/Navbar";
import { Footer } from "@/layout/Footer";
import HeroLegacy from "@/section/Hero";
import HeroNew from "@/section/HeroNew";
import About from "@/section/About";
import Projects from "@/section/Projects";
import Experience from "@/section/Experience";
import Education from "@/section/Education";
import Certifications from "@/section/Certifications";
import Contact from "@/section/Contact";

// Ubah ke "legacy" jika ingin kembali menggunakan desain Hero lama
const ACTIVE_HERO = "new";

function App() {
  // Mendukung preview cepat lewat URL: ?hero=legacy atau ?hero=new
  const queryHero =
    typeof window !== "undefined"
      ? new URLSearchParams(window.location.search).get("hero")
      : null;

  const currentHero = queryHero || ACTIVE_HERO;

  return (
    <ThemeProvider>
      <div className="min-h-screen overflow-x-hidden bg-background text-foreground flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-primary-foreground focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {currentHero === "legacy" ? <HeroLegacy /> : <HeroNew />}
          <About />
          <Projects />
          <Experience />
          <Education />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;