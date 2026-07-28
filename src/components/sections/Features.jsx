// src/components/sections/Features.jsx

import FeatureCard from "../ui/FeatureCard";
import featuresData from "../../data/featuresData";

function Features() {
  return (
    <section className="w-full py-[50px] px-5 md:px-10 lg:px-[64px]">
      <div className="max-w-[1280px] mx-auto flex flex-col gap-16">

        {/* Heading + Subtitle */}

        <div className="w-full px-0 lg:px-8 flex flex-col items-center gap-8 lg:gap-12">

          <h2
            className="
              metropolis
              max-w-[947px]
              text-center
              font-medium
              text-[28px]
              md:text-[32px]
              lg:text-[36px]
              leading-[36px]
              md:leading-[40px]
              lg:leading-[44px]
              tracking-[-0.02em]
              text-[#181D27]
            "
          >
            Key Features of MEDATIQ Markets
          </h2>

          <p
            className="
              metropolis
              max-w-[989px]
              text-center
              font-normal
              text-[16px]
              md:text-[17px]
              lg:text-[18px]
              leading-[24px]
              lg:leading-[28px]
              text-[#535862]
            "
          >
            Access professional analytics and trading tools within a secure,
            transparent environment with ultra-low latency execution and global
            access to forex, gold, silver, and more, anytime, anywhere.
          </p>

        </div>

        {/* Cards */}

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            xl:grid-cols-4
            gap-6
            lg:gap-8
          "
        >
          {featuresData.map((feature) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Features;