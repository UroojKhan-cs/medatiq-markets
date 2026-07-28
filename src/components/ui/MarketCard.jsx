// src/ components/ ui/ MarketCard.jsx

import { ArrowUpRight } from "lucide-react";

function MarketCard({ item }) {
  return (
    <div
      className="
      flex flex-col
      gap-[17px]

      rounded-[18px]

      border
      border-white/10

      bg-white

      p-[18px_20px_18px_19px]
    "
    >
      {/* top */}

      <div className="flex items-center justify-between">

  <div className="flex items-center gap-[14px]">

    <img
      src={item.image}
      alt={item.tag}
      className="w-[50px] h-[50px]"
    />

    <div className="flex items-center gap-3">

      <h4 className="font-semibold text-[18px] leading-none text-[#979797]">
        {item.pair}
      </h4>

      <span
        className="
          inline-flex
          px-[6px]
          py-[4px]
          rounded
          bg-black
          text-white
          text-[10px]
          font-semibold
        "
      >
        {item.tag}
      </span>

    </div>

  </div>

  <button
    className="
      w-12
      h-12
      rounded-full
      bg-[#2C223B]
      flex
      items-center
      justify-center
    "
  >
    <ArrowUpRight
      size={18}
      className="text-white"
    />
  </button>

</div>

      {/* bottom */}

      <div className="flex items-end justify-between">

        <div className="flex flex-col gap-[9px]">

          <h3 className="text-[24px] font-medium text-[#979797]">
            {item.price}
          </h3>

          <p className="text-[18px] font-medium text-[#403D3D]">
            {item.change}
          </p>

        </div>

        <img
          src={item.graph}
          alt="graph"
          className="w-[100px] h-[53px] object-contain"
        />

      </div>

    </div>
  );
}

export default MarketCard;