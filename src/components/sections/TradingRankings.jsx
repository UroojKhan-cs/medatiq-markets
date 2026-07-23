// src/components/sections/TradingRankings.jsx

import { useState } from "react";
import RankingTable from "../ui/RankingTable";

function TradingRankings() {
  const [activeTab, setActiveTab] = useState("weekly");

  return (
    <section className="relative z-20 w-full bg-[#001D30] py-[50px] px-5 md:px-10 lg:px-[64px]">

      <div className="max-w-[1312px] mx-auto flex flex-col items-center gap-[41px]">
        {/* Heading + Subtitle */}

        <div className="w-full flex flex-col items-center gap-8">
          {/* Heading */}

          <h2 className="metropolis text-center font-medium text-[28px] md:text-[32px] lg:text-[36px] leading-[36px] lg:leading-[44px] tracking-[-0.02em] text-white">

            Weekly Trading Performance Rankings
          </h2>

          {/* Subtitle */}

          <p
            className="
              metropolis

              max-w-[1137px]

              text-center

              font-normal

              text-[16px]
              md:text-[17px]
              lg:text-[18px]

              leading-[24px]
              lg:leading-[28px]

              text-white/80
            "
          >
            A real-time view of top-performing traders on the MEDATIQ
            platform, ranked by Return on Investment (ROI), Profit and
            trading volume across all asset classes including forex,
            cryptocurrency, gold, and silver.
          </p>
        </div>

        {/* Buttons */}

        <div
          className="
            flex
            items-center

            gap-5
          "
        >
          {/* Weekly */}

          <button
            onClick={() => setActiveTab("weekly")}
            className={`
              w-[148px]
              h-12

              rounded-full

              border

              metropolis
              font-semibold
              text-[16px]

              transition-all
              duration-300

              ${
                activeTab === "weekly"
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-white border-[#FFFFFF]"
              }
            `}
          >
            Weekly
          </button>

          {/* Monthly */}

          <button
            onClick={() => setActiveTab("monthly")}
            className={`w-[148px] h-12 rounded-full border metropolis font-semibold text-[16px] transition-all duration-300

              ${
                activeTab === "monthly"
                  ? "bg-white text-black border-white"
                  : "bg-transparent text-white border-[#FFFFFF]"
              }
            `}
          >
            Monthly
          </button>
        </div>

        {/* Table */}

        <RankingTable activeTab={activeTab} />
      </div>
    </section>
  );
}

export default TradingRankings;