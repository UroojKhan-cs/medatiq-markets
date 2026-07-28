// src/components/ui/AccordionItem.jsx

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

function AccordionItem({
  item,
  isOpen,
  onToggle,
}) {
  return (
    <div
      className="
        w-full

        rounded-[12px]

        border
        border-black/10

        bg-white/10
        backdrop-blur-sm

        overflow-hidden

        transition-all
        duration-300
      "
    >
      {/* Header */}

      <button
        onClick={onToggle}
        className="
          w-full

          flex
          items-center
          justify-between

          px-[18px]
          py-[18px]

          text-left
        "
      >
        <h3
          className="
            metropolis

            font-medium

            text-[20px]
            leading-[30px]

            text-black

            pr-5
          "
        >
          {item.question}
        </h3>

        <div
          className="
            flex
            items-center
            justify-center

            w-[24px]
            h-[24px]

            flex-shrink-0
          "
        >
          {isOpen ? (
            <Minus
              size={18}
              strokeWidth={2.5}
            />
          ) : (
            <Plus
              size={18}
              strokeWidth={2.5}
            />
          )}
        </div>
      </button>

      {/* Answer */}

      <div
        className={`
          grid
          transition-all
          duration-500
          ease-in-out

          ${
            isOpen
              ? "grid-rows-[1fr]"
              : "grid-rows-[0fr]"
          }
        `}
      >
        <div className="overflow-hidden">
          <div
            className="
              border-t
              border-black/10

              px-[18px]
              py-5
            "
          >
            <p
              className="
                metropolis

                text-[16px]
                leading-[28px]

                text-black/70
              "
            >
              {item.answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AccordionItem;