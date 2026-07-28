// src/components/ui/DownloadCardLarge.jsx

import { Download, Star } from "lucide-react";

function DownloadCardLarge({ item }) {
  return (
    <div className="w-[644px] max-w-full mx-0 rounded-[8.83px] lg:rounded-[15px] bg-gradient-to-b from-[#060B50] to-[#FFA630]/10 p-[1px]">
      <div className="h-[62px] lg:h-[109px] rounded-[7.83px] lg:rounded-[14px] bg-white px-[14px] lg:px-[26px] py-3 flex items-center gap-4 lg:gap-10">
        <img
          src={item.image}
          alt={item.title}
          className="w-9 h-9 lg:w-[50px] lg:h-[50px] object-contain shrink-0"
        />

        <div className="w-px h-9 lg:h-[58px] bg-[#A2A2A2] shrink-0" />

        <div className="flex items-center gap-3 flex-1 min-w-0">
          <Download
            size={18}
            className="text-[#212121] shrink-0"
          />

          <div className="min-w-0">
            <h4 className="metropolis font-medium text-[13px] lg:text-[16px] truncate">
              {item.title}
            </h4>

            <p className="metropolis text-[11px] lg:text-[15px] text-[#818181] truncate">
              {item.subtitle}
            </p>
          </div>
        </div>

        <div className="ml-auto self-end flex items-center gap-1 lg:gap-2 pb-0.5 lg:pb-1 shrink-0">
          <div className="flex gap-[2px]">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={10}
                className="lg:w-[13px] lg:h-[13px] text-[#FBC706]"
                fill="#FBC706"
              />
            ))}
          </div>

          <span className="metropolis font-medium text-[11px] lg:text-[15px]">
            {item.rating}
          </span>
        </div>
      </div>
    </div>
  );
}

export default DownloadCardLarge;