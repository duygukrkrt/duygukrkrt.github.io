import { MotionConfig } from "motion/react";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import { useDil } from "./hooks/useDil";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Projects from "./sections/projects/Projects";
import Journey from "./sections/Journey";
import Contact from "./sections/Contact";

export default function App() {
  const [dil, setDil] = useDil();
  return (
    <MotionConfig reducedMotion="user">
      <CursorGlow />
      <Navbar dil={dil} setDil={setDil} />
      <main className="leading-relaxed">
        <Hero dil={dil} />
        <About dil={dil} />
        <Skills dil={dil} />
        <Projects dil={dil} />
        <Journey dil={dil} />
        <Contact dil={dil} />
      </main>
    </MotionConfig>
  );
}
