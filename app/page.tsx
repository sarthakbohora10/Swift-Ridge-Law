import Navbar from "@/Components/Navbar";
import Hero from "@/Components/Hero";
import About from "@/Components/About";
import PracticeAreas from "@/Components/PracticeAreas";
import Strengths from "@/Components/Strengths";
import Approach from "@/Components/Approach";
import Contact from "@/Components/Contact";
import Footer from "@/Components/Footer";
import Preloader from "@/Components/Preloader";

export default function Home() {
  return (
    <main>
      <Preloader />
      <Navbar />
      <Hero />
      <About />
      <PracticeAreas />
      <Strengths />
      <Approach />
      <Contact />
      <Footer />
    </main>
  );
}
