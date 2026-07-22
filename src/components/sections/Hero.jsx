// src/components/sections/Hero.jsx

import { ArrowUpRight } from "lucide-react";
import HeroStats from "../ui/HeroStats";

function Hero() {
  return (
    <section
      className="
        relative

        max-w-[1750px]
        mx-auto

        px-5
        md:px-10
        lg:px-[64px]

        py-[50px]
      "
    >
      <div
        className="
          max-w-[1312px]
          mx-auto

          flex
          flex-col

          items-center
          text-center

          gap-[31px]
        "
      >
        {/* Heading */}

        <h1
          className="
            metropolis

            font-medium

            text-[42px]
            md:text-[58px]
            lg:text-[78px]

            leading-[52px]
            md:leading-[70px]
            lg:leading-[96px]

            bg-gradient-to-r
            from-[#000000]
            to-[#FFA630]

            bg-clip-text
            text-transparent
          "
        >
          Trade with Confidence
          <br />
          Built on Transparency.
        </h1>

        {/* Subtitle */}

        <p
          className="
            metropolis

            w-[334px]
            md:w-[700px]
            lg:w-full

            max-w-[1312px]

            text-[16px]
            lg:text-[24px]

            font-medium

            leading-[24px]
            lg:leading-[32px]

            text-[#535353]
          "
        >
          Unlock new opportunities with MEDATIQ Markets, a cutting-edge
          trading platform that empowers you to trade forex, gold, silver,
          and more. Join our community of traders and start achieving your
          financial goals today.
        </p>

        {/* Stats + Button */}

        <div
  className="
    flex

    flex-col-reverse
    lg:flex-row

    items-center

    gap-[17px]
    lg:gap-[31px]
  "
>
  {/* Button */}

  <button
    className="
      group

      h-[40px]
      lg:h-[48px]

      px-[24px]

      rounded-full

      bg-[#001D30]

      flex
      items-center
      gap-[8px]

      transition-all
      duration-300

      hover:bg-[#14A54A]
    "
  >
    <span
      className="
        metropolis
        text-white
        font-semibold
        text-[14px]
        lg:text-[16px]
      "
    >
      Start Now
    </span>

    <ArrowUpRight
      size={16}
      className="
        text-white
        transition-transform
        duration-300
        group-hover:rotate-45
      "
    />
  </button>

  <HeroStats />
</div>
      </div>
    </section>
  );
}

export default Hero;