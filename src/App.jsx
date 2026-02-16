import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import About from "./components/About";
import Contact from "./components/Contact";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

import ServicesPage from "./pages/ServicesPage";
import PricingPage from "./pages/PricingPage";
import ScrollToSection from './components/ScrollToSection'

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <HowItWorks />
      <CTA />
      <About />
      <Contact />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
    <ScrollToSection />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/pricing" element={<PricingPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
