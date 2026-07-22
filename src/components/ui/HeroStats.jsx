// src/components/ui/HeroStats.jsx

import avatar1 from "../../assets/images/hero/avatar1.png";
import avatar2 from "../../assets/images/hero/avatar2.png";
import avatar3 from "../../assets/images/hero/avatar3.png";

function HeroStats() {
  return (
    <div
      className="
        flex
        items-center

        gap-[8px]
        lg:gap-[9px]
      "
    >
      {/* Avatars */}

      <div
        className="
          relative

          w-[72px]
          h-[36px]

          lg:w-[85px]
          lg:h-[48px]
        "
      >
        {/* Avatar 1 */}

        <img
          src={avatar1}
          alt="Trader"
          className="
            absolute
            left-0
            top-0

            w-[36px]
            h-[36px]

            lg:w-[48px]
            lg:h-[48px]

            rounded-full
            border-[2.34px]
            border-white

            object-cover

            z-10
          "
        />

        {/* Avatar 2 */}

        <img
          src={avatar2}
          alt="Trader"
          className="
            absolute

            left-[18px]
            lg:left-[18px]

            top-0

            w-[36px]
            h-[36px]

            lg:w-[48px]
            lg:h-[48px]

            rounded-full
            border-[2.34px]
            border-white

            object-cover

            z-20
          "
        />

        {/* Avatar 3 */}

        <img
          src={avatar3}
          alt="Trader"
          className="
            absolute

            left-[36px]
            lg:left-[37px]

            top-0

            w-[36px]
            h-[36px]

            lg:w-[48px]
            lg:h-[48px]

            rounded-full
            border-[2.34px]
            border-white

            object-cover

            z-30
          "
        />
      </div>

      {/* Text */}

      <p
        className="
          metropolis

          text-[18px]
          lg:text-[20px]

          leading-[28px]
          lg:leading-[30px]

          whitespace-nowrap
        "
      >
        <span className="font-semibold text-[#FFA630]">
          5M+
        </span>

        <span className="font-medium text-[#001D30]">
          {" "}
          Trusted Traders
        </span>
      </p>
    </div>
  );
}

export default HeroStats;