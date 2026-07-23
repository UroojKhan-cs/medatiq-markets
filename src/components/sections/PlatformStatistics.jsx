// src/components/sections/PlatformStatistics.jsx

import StatisticsChart from "../ui/StatisticsChart";

function PlatformStatistics() {
  return (
    <section className="w-full py-[50px] px-5 md:px-10 lg:px-[64px]">

      <div className="max-w-[1312px] mx-auto flex flex-col lg:flex-row items-center lg:items-center gap-[50px] lg:gap-[91px]">

        {/* Left */}

        <div className="w-full lg:max-w-[484px] flex flex-col gap-8">

          <h2 className="metropolis font-medium text-[36px] leading-[44px] lg:text-[36px] leading-[36px] md:leading-[40px] lg:leading-[44px] tracking-[-0.02em] text-[#181D27]">
            Real-Time Platform Statistics
          </h2>

          <p className="metropolis font-normal text-[16px] lg:text-[18px] leading-[26px] lg:leading-[28px] text-black">
            Monitor total trade volume and executions in the last 24 hours.
            Get a real-time view of live markets activity on the platform.
          </p>

        </div>

        {/* Right */}

        <div className="w-full">
  
          <StatisticsChart />
  
        </div>
      </div>

    </section>
  );
}

export default PlatformStatistics;