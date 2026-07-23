// src/components/ui/DownloadCardSmall.jsx

import { Download, Star } from "lucide-react";

function DownloadCardSmall({ item }) {
  return (
    <div className="w-[517px] max-w-full h-[62px] lg:h-[85px] mx-auto rounded-[8.83px] lg:rounded-[12px] border lg:border-2 border-[#060B501A] bg-[#FFA6301A] px-[14px] lg:px-5 py-3 flex items-center gap-4 lg:gap-8">
      <img
        src={item.image}
        alt={item.title}
        className="w-9 h-9 lg:w-[50px] lg:h-[50px] object-contain shrink-0"
      />

      <div className="w-px h-9 lg:h-12 bg-[#A2A2A2] shrink-0" />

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

      {/* Rating */}
      <div className="ml-auto self-end lg:self-end flex items-center gap-1 lg:gap-2 pb-0.5 lg:pb-1 shrink-0">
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
  );
}

export default DownloadCardSmall;