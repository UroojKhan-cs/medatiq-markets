// src/ components/ sections/ TradingAssistant.jsx

import { ArrowUpRight } from "lucide-react";
import laptop from "../../assets/images/assistant/laptop.png";

function TradingAssistant() {
  return (
    <section className="w-full py-[50px] px-5 md:px-10 lg:px-[64px]">

      <div
        className="
          max-w-[1312px]
          mx-auto

          flex
          flex-col
          lg:flex-row

          items-center
          justify-between

          gap-10
          lg:gap-[30px]

          rounded-[30px]
        "
      >

        {/* Left */}

        <div
          className="
            w-full
            lg:max-w-[634px]

            flex
            justify-center
            relative
          "
        >

          
          <img
            src={laptop}
            alt="Trading Assistant"
            className="
              w-full
              max-w-[634px]
              h-auto
              object-contain
            "
          />
        </div>

        {/* Right */}

        <div
          className="
            w-full
            lg:max-w-[648px]

            flex
            flex-col

            justify-center

            gap-8

            lg:py-[12px]
          "
        >

          {/* Heading + Subtitle */}

          <div className="flex flex-col gap-[18px]">

            <h2
              className="
                metropolis

                font-medium

                text-[30px]
                md:text-[34px]
                lg:text-[36px]

                leading-[38px]
                md:leading-[42px]
                lg:leading-[44px]

                tracking-[-0.02em]

                text-[#181D27]
              "
            >
              Meet Your 24/7 Intelligent Trading Assistant
            </h2>

            <p
              className="
                metropolis

                text-[16px]
                lg:text-[18px]

                leading-[26px]
                lg:leading-[28px]

                text-black
              "
            >
              Never trade alone. Ask anything, anytime, your intelligent
              assistant delivers instant answers, live market updates, and
              seamless trading support across forex, gold, and silver.
            </p>

          </div>

          {/* Button */}

          <button
            className="
              group

              w-[148px]
              h-12

              rounded-full

              bg-[#001D30]

              flex
              items-center
              justify-center
              gap-2
            "
          >

            <span className="metropolis font-semibold text-[16px] text-[#FAFFFD]">
              Chat Now
            </span>

            <ArrowUpRight
              size={16}
              className="text-white transition-transform duration-300 group-hover:rotate-45"
            />

          </button>

        </div>

      </div>

    </section>
  );
}

export default TradingAssistant;