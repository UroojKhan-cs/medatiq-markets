// src/ components/ sections/ LiveMarketOverview.jsx

import MarketCard from "../ui/MarketCard";
import marketData from "../../data/marketData";

function LiveMarketOverview() {
  return (
    <section className="w-full bg-[#001D30] py-[50px] px-5 md:px-10 lg:px-[64px]">

      <div className="max-w-[1312px] mx-auto flex flex-col gap-10">

        {/* heading */}

        <div className="flex flex-col gap-[18px]">

          <h2
            className="
              metropolis

              text-white

              font-medium

              text-[30px]
              md:text-[34px]
              lg:text-[36px]

              leading-[38px]
              lg:leading-[44px]

              tracking-[-0.02em]
            "
          >
            Live Market Overview
          </h2>

          <p
            className="
              metropolis

              text-white

              text-[16px]
              lg:text-[18px]

              leading-[26px]
              lg:leading-[28px]
            "
          >
            Maximize your trading potential with our advanced tools and expert
            insights. Achieve your goals with measurable performance and
            intuitive interfaces.
          </p>

        </div>

        {/* cards */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4
            gap-6
          "
        >
          {marketData.map((item) => (
            <MarketCard
              key={item.id}
              item={item}
            />
          ))}
        </div>

      </div>

    </section>
  );
}

export default LiveMarketOverview;