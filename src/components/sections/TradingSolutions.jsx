// src/components/sections/TradingSolutions.jsx

import TradingSolutionsSlider from "../ui/TradingSolutionsSlider";
import solutionBg from "../../assets/images/tradingSolutions/trading-bg.png";

function TradingSolutions() {
  return (
    <section
      className="
        relative
        w-full
        overflow-visible
        bg-cover
        bg-center
        py-[50px]
        lg:py-[97px]
      "
      style={{
        backgroundImage: `url(${solutionBg})`,
      }}
    >
      {/* Overlay */}

      <div className="absolute inset-0 bg-black/35" />

      {/* Content */}

      <div
        className="
          relative
          z-10
          max-w-[1312px]
          mx-auto

          px-5
          md:px-10
          lg:px-0

          flex
          flex-col
          gap-14
        "
      >
        {/* Top Content */}

        <div className="max-w-[900px] flex flex-col gap-[27px]">

          <h2
            className="
              metropolis
              font-bold
              text-white

              text-[34px]
              md:text-[44px]
              lg:text-[55px]

              leading-[42px]
              md:leading-[52px]
              lg:leading-[63px]
            "
          >
            Comprehensive Trading
            <br />
            Solutions For All
          </h2>

          <p
            className="
              metropolis
              font-medium

              text-white/80

              text-[18px]
              md:text-[24px]
              lg:text-[32px]

              leading-[30px]
              md:leading-[36px]
              lg:leading-[44px]

              max-w-[1200px]
            "
          >
            Access global markets including forex, gold, silver, and
            commodities powered by MT5 advanced tools, secure execution,
            and real-time trading insights.
          </p>

          <button
            className="
              w-[241px]
              h-[55px]

              rounded-full

              bg-white

              metropolis
              font-semibold

              text-[17px]
              text-black

              transition
              hover:scale-105
            "
          >
            View All
          </button>

        </div>

        {/* Slider */}

        <div
  className="
    mt-[60px]
    lg:mt-[100px]

    pl-0
    md:pl-[40px]
    lg:pl-[325px]

    overflow-visible
  "
>
  <TradingSolutionsSlider />
</div>

      </div>
    </section>
  );
}

export default TradingSolutions;