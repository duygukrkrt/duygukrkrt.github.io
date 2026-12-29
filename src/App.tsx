import Navbar from "./components/Navbar";
import { useDil } from "./hooks/useDil";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";
import About from "./sections/About";
import Contact from "./sections/Contact";

export default function App() {
  const [dil, setDil] = useDil();
  return (
    <>
      <Navbar dil={dil} setDil={setDil} />
      <main>
        <Hero dil={dil} />
        <Projects dil={dil} />
        <Skills dil={dil} />
        <About dil={dil} />
      </main>
      <Contact dil={dil} />
    </>
  );
}
