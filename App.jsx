// src/App.jsx
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./pages/About";
import Experience from "./pages/Experience";
import Contact from "./pages/Contact"; 
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="bg-gradient-to-r from-black via-gray-900 to-blue-900 text-white min-h-screen">
      <Navbar />
      <main className="flex flex-col">
        <Hero />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
