import Navbar from "@/Components/Navbar";
import Hero from "@/Components/Hero";
import About from "@/Components/About";
import PracticeAreas from "@/Components/PracticeAreas";
import Strengths from "@/Components/Strengths";
import Approach from "@/Components/Approach";
import Contact from "@/Components/Contact";
import Footer from "@/Components/Footer";

export default function Home() {
  return (
    <main>
      <div className="relative">
        <Navbar/>
        <Hero />
      </div>

      {/* Mobile only: 196px sidebar + About clipped to 472px */}
      <div className="flex flex-row md:hidden overflow-hidden" style={{ height: 472 }}>

        <div className="flex-1 min-w-0 overflow-hidden" >
          <About />
        </div>
      </div>

      {/* Tablet: sidebar 40% + content 60%, no sticky */}
      <div className="hidden md:flex lg:hidden flex-row px-5 items-stretch">

          <About />

      </div>

      {/* Desktop: sticky sidebar 400px + scrollable right content */}
      <div className="hidden lg:flex min-h-screen">
  
        <div className="flex-1 min-w-0">
          <About />
          <PracticeAreas />
          <Strengths />
          <Approach />
        </div>
      </div>

      {/* Mobile + Tablet: sections below sidebar block */}
      <div className="lg:hidden px-5 md:px-8">
        <PracticeAreas />
        <Strengths />
        <Approach />
      </div>

      <Contact/>
      <Footer/>
    </main>
  );
}
