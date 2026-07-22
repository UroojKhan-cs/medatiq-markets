// src/pages/Home.jsx

import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/Hero";
import SectionBackground from "../components/common/SectionBackground";

function Home() {
  return (
    <>
      {/* Navbar */}

      <Navbar />

      {/* Hero Section with Background Blobs */}

      <SectionBackground>
        <Hero />
      </SectionBackground>

      {/* About Section */}

      {/* 
      <SectionBackground>
        <About />
      </SectionBackground>
      */}

      {/* Services Section */}

      {/* 
      <SectionBackground>
        <Services />
      </SectionBackground>
      */}

      {/* Blogs Section */}

      {/* 
      <SectionBackground>
        <Blogs />
      </SectionBackground>
      */}

      {/* Contact Section */}

      {/* 
      <SectionBackground>
        <Contact />
      </SectionBackground>
      */}
    </>
  );
}

export default Home;