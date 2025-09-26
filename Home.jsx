import Hero from "../components/Hero";
import About from "./About";
import Projects from "./Experience";
import Contact from "./Contact";

export default function Home() {
  return (
    <div className="space-y-20">
      <Hero />
      <About />
      <Projects />
      <Contact />
    </div>
  );
}