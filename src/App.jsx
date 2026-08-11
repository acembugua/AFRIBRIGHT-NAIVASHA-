import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import ProblemSection from "./components/ProblemSection/ProblemSection";
import SolutionSection from "./components/SolutionSection/SolutionSection";
import Services from "./components/Services/Services";
import ProductOrdering from "./components/ProductOrdering/ProductOrdering";
import HowItWorks from "./components/HowItWorks/HowItWorks";
import WhyAfribright from "./components/WhyAfribright/WhyAfribright";
import Coverage from "./components/Coverage/Coverage";
import About from "./components/About/About";
import Testimonials from "./components/Testimonials/Testimonials";
import FAQ from "./components/FAQ/FAQ";
import Contact from "./components/Contact/Contact";
import FinalCTA from "./components/FinalCTA/FinalCTA";
import Footer from "./components/Footer/Footer";
import Loader from "./components/ui/Loader/Loader";

function App() {
  return (
    <div className="min-h-screen bg-navy-950">
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <section id="problem" className="grid lg:grid-cols-2">
          <ProblemSection />
          <SolutionSection />
        </section>
        <Services />
        <ProductOrdering />
        <HowItWorks />
        <WhyAfribright />
        <Coverage />
        <About />
        <Testimonials />
        <FAQ />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
