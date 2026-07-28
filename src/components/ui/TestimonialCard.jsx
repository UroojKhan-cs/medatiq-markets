// src/components/ui/TestimonialCard.jsx

import { Star } from "lucide-react";

function TestimonialCard({ item }) {
  return (
    <div
      className="
        w-full
        h-full
        min-h-[212px]
        rounded-[20px]
        border border-[#E5E5E5]
        bg-[#F3F3F3]
        p-8
        flex flex-col
        gap-8
      "
    >
      {/* Top */}
      <div className="flex items-center gap-4">
        <img
          src={item.image}
          alt={item.name}
          className="
            w-14 h-14
            rounded-full
            border border-black
            object-cover
          "
        />

        <div className="flex flex-col">
          <h3
            className="
              metropolis font-semibold
              text-[18px] leading-7
              text-black
            "
          >
            {item.name}
          </h3>

          <div className="flex items-center gap-[2px]">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                size={11}
                fill="#FBC706"
                className="text-[#FBC706]"
              />
            ))}
            <span
              className="
                ml-1
                metropolis
                text-[12px] font-medium
                text-black
              "
            >
              {item.rating}
            </span>
          </div>
        </div>
      </div>

      {/* Review */}
      <p className="metropolis text-[14px] leading-5 text-black">
        {item.review}
      </p>
    </div>
  );
}

export default TestimonialCard;