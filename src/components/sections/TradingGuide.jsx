// src/components/sections/TradingGuide.jsx

import VideoPlayer from "../ui/VideoPlayer";

function TradingGuide() {
  return (
    <section className="relative z-20 w-full py-[50px] pb-[20px] px-5 md:px-10 lg:px-[64px]">

      <div className="max-w-[1312px] mx-auto flex flex-col gap-[46px]">

        {/* Heading */}

        <div className="flex flex-col items-center gap-8">

          <h2
            className="
              metropolis
              text-center
              font-medium
              text-[30px]
              md:text-[34px]
              lg:text-[36px]
              leading-[38px]
              lg:leading-[44px]
              tracking-[-0.02em]
              text-[#181D27]
            "
          >
            New to Trading? Watch How It Works
          </h2>

          <p
            className="
              max-w-[917px]
              metropolis
              text-center
              text-[16px]
              lg:text-[18px]
              leading-[26px]
              lg:leading-[28px]
              text-black
            "
          >
            Our step-by-step guide walks you through setting up your account,
            navigating the platform, and placing your first trade across crypto,
            gold, silver, or forex.
          </p>

        </div>

        <VideoPlayer />

      </div>

    </section>
  );
}

export default TradingGuide;