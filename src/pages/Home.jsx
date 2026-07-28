// src/pages/Home.jsx

import Navbar from "../components/layout/Navbar";

import Hero from "../components/sections/Hero";
import TradingRankings from "../components/sections/TradingRankings";
import DownloadPlatforms from "../components/sections/DownloadPlatforms";

import SectionBackground from "../components/common/SectionBackground";
import PlatformStatistics from "../components/sections/PlatformStatistics";
import Features from "../components/sections/Features";
import TradingAssistant from "../components/sections/TradingAssistant";
import LiveMarketOverview from "../components/sections/LiveMarketOverview";
import TradingGuide from "../components/sections/TradingGuide";
import TradingSolutions from "../components/sections/TradingSolutions";
import Testimonials from "../components/sections/Testimonials";
import FAQ from "../components/sections/FAQ";
import CreateAccountSection from "../components/sections/CreateAccountSection";
import Footer from "../components/layout/Footer";

function Home() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <SectionBackground
      blobs={[
        {
          top: "-100px",
          left: "-120px",
          color: "#FFA630",
          opacity: "50",
        },

        {
          top: "220px",
          right: "-120px",
          color: "#14A54A",
          opacity: "30",
        },
      ]}
      >
        <Hero />
      </SectionBackground>

      {/* Trading Table */}
      <TradingRankings />

      {/* Download */}
      <SectionBackground
      blobs={[
        {
          top: "-100px",
          left: "-120px",
          color: "#14A54A",
          opacity: "30",
        },

        {
          top: "200px",
          right: "-120px",
          color: "#FFA630",
          opacity: "50",
        },
      ]}
      >
        <DownloadPlatforms />
      </SectionBackground>

      {/* Statistics */}
      <SectionBackground
      blobs={[
        {
          top: "-100px",
          left: "-120px",
          color: "#FFA630",
          opacity: "50",
        },

        {
          top: "220px",
          right: "-120px",
          color: "#14A54A",
          opacity: "30",
        },
      ]}
      >
        <PlatformStatistics />
      </SectionBackground>


    <SectionBackground
    blobs={[
      {
        top: "-100px",
        left: "-120px",
        color: "#14A54A",
        opacity: "30",
      },

      {
        top: "200px",
        right: "-120px",
        color: "#FFA630",
        opacity: "50",
      },
    ]}
    >
      <Features />
    </SectionBackground>

    <SectionBackground
    blobs={[
      {
        top: "-100px",
        left: "-120px",
        color: "#FFA630",
        opacity: "50",
      },

      {
        top: "220px",
        right: "-120px",
        color: "#14A54A",
        opacity: "30",
      },
    ]}
    >
      <TradingAssistant />
    </SectionBackground>

    <LiveMarketOverview />

    <SectionBackground
    blobs={[
      {
        top: "-100px",
        left: "-120px",
        color: "#14A54A",
        opacity: "30",
      },

      {
        top: "200px",
        right: "-120px",
        color: "#FFA630",
        opacity: "50",
      },
    ]}
    >
      <TradingGuide/>
    </SectionBackground>

    <SectionBackground
  blobs={[
    {
      top: "-100px",
      left: "-120px",
      color: "#FFA630",
      opacity: "50",
    },
    {
      top: "220px",
      right: "-120px",
      color: "#14A54A",
      opacity: "30",
    },
  ]}
>
  <Testimonials />
</SectionBackground>

    <div className="">
      <TradingSolutions />
    </div>

    <SectionBackground
    blobs={[
      {
        top: "-100px",
        left: "-120px",
        color: "#14A54A",
        opacity: "30",
      },

      {
        top: "200px",
        right: "-120px",
        color: "#FFA630",
        opacity: "50",
      },
    ]}
    >
      <FAQ />
    </SectionBackground>

    <SectionBackground
  blobs={[
    {
      top: "-100px",
      left: "-120px",
      color: "#FFA630",
      opacity: "50",
    },
    {
      top: "220px",
      right: "-120px",
      color: "#14A54A",
      opacity: "30",
    },
  ]}
>
  <CreateAccountSection />
</SectionBackground>

<Footer />
    


  </>
  );
}

export default Home;