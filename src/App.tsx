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
  return (
    <div className="min-h-screen bg-background selection:bg-accent selection:text-white">
      <Navbar />
      
      <main>
        <Hero />
        
        <div id="jerseys">
          <ProductGrid 
            title="Featured Jerseys" 
            products={featuredProducts} 
            showCta={true} 
          />
        </div>

        <Features />

        <Lifestyle />

        <div id="collection">
          <ProductGrid 
            title="Bestsellers" 
            products={bestsellers} 
          />
        </div>

        <Offer />

        <SocialProof />

        <FinalCta />
      </main>

      <Footer />
    </div>
  );
}
