import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Shop from "./components/Shop";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-pearl text-black min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Shop />
      <Footer />
    </div>
  );
}

export default App;