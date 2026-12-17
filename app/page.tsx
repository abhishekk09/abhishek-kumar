import About from "./_components/About";
import Contact from "./_components/Contact";
import Experience from "./_components/Experience";
import Footer from "./_components/Footer";
import Hero from "./_components/Hero";
import Impact from "./_components/Impact";
import Nav from "./_components/Nav";
import Skills from "./_components/Skills";

export default function Page() {
  return (
    <>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-ink-950"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Impact />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
