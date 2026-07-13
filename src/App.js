import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Brands from "./components/Brands";
import About from "./components/About";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Team from "./components/Team";
import Testimonials from "./components/Testimonials";
import Blogs from "./components/Blogs";
import Footer from "./components/Footer";

function App(){
  return (
    <div>
      <Navbar />
      <Hero />
      <Brands />
      <About />
      <Services/>
      <Contact />
      <Team />
      <Testimonials />
      <Blogs />
      <Footer />
    </div>
  );
}

export default App;