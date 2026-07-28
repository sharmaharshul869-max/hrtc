import "./App.css";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import PopularRoutes from "./components/PopularRoutes";
import Fleet from "./components/Fleet";
import Tourism from "./components/Tourism";
import FareCalculator from "./components/FareCalculator";
import LiveTracking from "./components/LiveTracking";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}
      <Navbar />

      {/* ================= HERO ================= */}
      <Hero />

      {/* ================= ABOUT ================= */}
      <section id="about">
        <About />
      </section>

      {/* ================= SERVICES ================= */}
      <section id="services">
        <Services />
      </section>

      {/* ================= POPULAR ROUTES ================= */}
      <section id="routes">
        <PopularRoutes />
      </section>

      {/* ================= FLEET ================= */}
      <section id="fleet">
        <Fleet />
      </section>

      {/* ================= TOURISM ================= */}
      <section id="tourism">
        <Tourism />
      </section>

      {/* ================= FARE CALCULATOR ================= */}
      <section id="fare">
        <FareCalculator />
      </section>

      {/* ================= LIVE TRACKING ================= */}
      <section id="tracking">
        <LiveTracking />
      </section>

      {/* ================= GALLERY ================= */}
      <section id="gallery">
        <Gallery />
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section id="reviews">
        <Testimonials />
      </section>

      {/* ================= FAQ ================= */}
      <section id="faq">
        <FAQ />
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact">
        <Contact />
      </section>

      {/* ================= FOOTER ================= */}
      <Footer />

    </div>
  );
}

export default App;