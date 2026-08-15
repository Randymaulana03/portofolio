import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Work from "./components/Work";
import About from "./components/About";
import Toolkit from "./components/Toolkit";
import Contact from "./components/Contact";

function App() {
    return (
        <>
            <Navbar />

            <main>
                <Hero />
                <Work />
                <About />
                <Toolkit />
                <Contact />
            </main>
        </>
    );
}

export default App;