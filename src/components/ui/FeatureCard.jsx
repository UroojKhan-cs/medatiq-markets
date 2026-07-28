// src/components/ui/FeatureCard.jsx

function FeatureCard({ feature }) {
  const Icon = feature.icon;

  return (
    <div
      className="
        w-full
        min-h-[316px]
        rounded-[20px]
        border
        border-[#001D30]
        bg-[#FFA6300A]
        p-5
        flex
        flex-col
        items-center
        gap-5
        transition-all
        duration-300
        hover:shadow-lg
      "
    >
      {/* Icon */}

      <div
        className="
          w-12
          h-12
          rounded-full
          bg-white
          flex
          items-center
          justify-center
          shadow-sm
          shrink-0
        "
      >
        <Icon
          size={20}
          className="text-[#19213D]"
        />
      </div>

      {/* Heading + Subtitle */}

      <div className="flex flex-col items-center gap-2 text-center flex-1">

        <h3
          className="
            metropolis
            font-medium
            text-[18px]
            leading-7
            text-black
          "
        >
          {feature.title}
        </h3>

        <p
          className="
            metropolis
            font-normal
            text-[16px]
            leading-6
            text-[#4B4B4B]
          "
        >
          {feature.description}
        </p>

      </div>
    </div>
  );
}

export default FeatureCard;