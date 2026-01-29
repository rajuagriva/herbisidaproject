
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/sections/Hero';
import { WhyUs } from './components/sections/WhyUs';
import { ProductList } from './components/sections/ProductList';
import { Testimonials } from './components/sections/Testimonials';
import { CTA } from './components/sections/CTA';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar />
      <main>
        <Hero />
        <WhyUs />
        <ProductList />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
