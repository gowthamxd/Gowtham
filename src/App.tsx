import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductGrid, { featuredProducts, bestsellers } from "./components/ProductGrid";
import Features from "./components/Features";
import Lifestyle from "./components/Lifestyle";
import Offer from "./components/Offer";
import SocialProof from "./components/SocialProof";
import FinalCta from "./components/FinalCta";
import Footer from "./components/Footer";

export default function App() {

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-black text-white">

      {/* NAVBAR */}
      <Navbar scrollToSection={scrollToSection} />

      <main>

        {/* HERO */}
        <Hero />

        {/* FEATURED JERSEYS */}
        <div id="jerseys">
          <ProductGrid
            title="Featured Jerseys"
            products={featuredProducts}
            showCta={true}
          />
        </div>

        {/* FEATURES */}
        <Features />

        {/* LIFESTYLE */}
        <Lifestyle />

        {/* BESTSELLERS */}
        <div id="collection">
          <ProductGrid
            title="Bestsellers"
            products={bestsellers}
          />
        </div>

        {/* OFFER */}
        <Offer />

        {/* SOCIAL */}
        <SocialProof />

        {/* FINAL CTA */}
        <FinalCta />

        {/* ABOUT */}
        <section id="about" style={{ padding: "100px", textAlign: "center" }}>
          <h2>ABOUT</h2>
          <p>
            SWFT is built for athletes who live for performance.
            Premium football jerseys designed for comfort, style, and confidence.
          </p>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ padding: "100px", textAlign: "center" }}>
          <h2>CONTACT</h2>
          <p>Email: swftbrand@gmail.com</p>
        </section>

      </main>

      {/* FOOTER */}
      <Footer />

    </div>
  );
}