
import Navbar from "./components/Navbar";
import AlertSection from "./components/AlertSection";
import ProductSection from "./components/ProductSection";
import PromoSection from "./components/PromoSection";
import FourthSection from "./components/FourthSection";
import FifthSection from "./components/FifthSection";
import SixthSection from "./components/SixthSection";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <AlertSection />
        <ProductSection />
        <PromoSection />
        <FourthSection />
        <FifthSection />
        <SixthSection />
      </main>

      <Footer />
    </>
  );
}

export default App;
