import Navbar from './components/Navbar/Navbar';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import Projects from './sections/Projects/Projects';
import Experience from './sections/Experience/Experience';
import Education from './sections/Education/Education';
import Skills from './sections/Skills/Skills';
import Contact from './sections/Contact/Contact';

export default function App() {
    return (
        <>
            <Navbar />

            <main>
                <Hero />
                <About />
                <Projects />
                <Experience />
                <Education />
                <Skills />
                <Contact />
            </main>
        </>
    );
}
