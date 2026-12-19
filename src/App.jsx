import { useState } from "react";
import Header from "./components/Header.jsx";
import HeroSection from "./components/HeroSection.jsx";
import LatestProducts from "./components/LatestProducts.jsx";
import FeaturesSection from "./components/Features.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  const [cartCount, setCartCount] = useState(0);

  return (
    <>
      <a className="skip-link" href="#main">
        رفتن به محتوای اصلی
      </a>
      <Header cartCount={cartCount} />
      <main id="main">
        <HeroSection />
        <LatestProducts onAddToCart={() => setCartCount((count) => count + 1)} />
        <FeaturesSection />
      </main>
      <Footer />
    </>
  );
}

export default App;
