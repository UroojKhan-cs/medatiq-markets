// src/components/sections/DownloadPlatforms.jsx

import { ArrowUpRight } from "lucide-react";
import DownloadCardSmall from "../ui/DownloadCardSmall";
import DownloadCardLarge from "../ui/DownloadCardLarge";
import downloadData from "../../data/downloadData";

function DownloadPlatforms() {
  return (
    <section className="w-full py-[110px] px-5 md:px-10 lg:px-[64px]">
      <div className="max-w-[1312px] mx-auto flex flex-col lg:flex-row justify-between items-center lg:items-start gap-16">

        {/* Left */}

        <div className="w-full pt-[30px] max-w-[604px] flex flex-col gap-8">

          <div className="flex flex-col gap-2">

            <h2 className="metropolis font-medium text-[30px] md:text-[34px] lg:text-[36px] leading-[38px] lg:leading-[44px] tracking-[-0.02em] text-[#181D27]">
              Your Greatest Assets is your
              <br />
              Earning Potential.
            </h2>

            <p className="metropolis text-[16px] lg:text-[18px] leading-[26px] lg:leading-[28px] text-black">
              Access your trading account anytime, anywhere. Trade online seamlessly on web, mobile, and desktop platforms.
            </p>

          </div>

          <button className="group w-[219px] h-[50px] rounded-[30px] bg-[#001D30] flex items-center justify-center gap-2">
            <span className="metropolis font-semibold text-white">
              Download Now
            </span>

            <ArrowUpRight
              size={16}
              className="text-white transition-transform duration-300 group-hover:rotate-45"
            />
          </button>

        </div>

        {/* Right */}

        <div className="w-full max-w-[644px] flex flex-col gap-5 items-start">

            <DownloadCardSmall item={downloadData[0]} />

            <DownloadCardLarge item={downloadData[1]} />

            <DownloadCardSmall item={downloadData[2]} />

        </div>

      </div>
    </section>
  );
}

export default DownloadPlatforms;