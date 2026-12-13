import About from "@/components/About";
import Contact from "@/components/Contact";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hackathons from "@/components/Hackathons";
import Hero from "@/components/Hero";
import Interests from "@/components/Interests";
import MotionProvider from "@/components/MotionProvider";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function Home() {
  return (
    <MotionProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Hackathons />
        <Projects />
        <Skills />
        <Education />
        <Interests />
        <Contact />
      </main>
      <Footer />
    </MotionProvider>
  );
}
