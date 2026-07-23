// src/pages/Home.jsx

import Navbar from "../components/layout/Navbar";

import Hero from "../components/sections/Hero";
import TradingRankings from "../components/sections/TradingRankings";
import DownloadPlatforms from "../components/sections/DownloadPlatforms";

import SectionBackground from "../components/common/SectionBackground";
import PlatformStatistics from "../components/sections/PlatformStatistics";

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
    </>
  );
}

export default Home;