// src/components/ui/InputField.jsx

import { Mail, Lock } from "lucide-react";

function InputField({
  label,
  placeholder,
  type = "text",
  icon = "mail",
}) {
  return (
    <div className="flex flex-col gap-[6px]">

      <label
        className="
          text-[14px]
          leading-5
          font-medium
          text-[#585858]
        "
      >
        {label}
      </label>

      <div
        className="
          h-[44px]

          rounded-[8px]

          border
          border-[#D5D7DA]

          bg-white/10

          px-[14px]

          flex
          items-center
          gap-2
        "
      >
        {icon === "mail" ? (
          <Mail size={18} className="text-[#979797]" />
        ) : (
          <Lock size={18} className="text-[#979797]" />
        )}

        <input
          type={type}
          placeholder={placeholder}
          className="
            flex-1
            bg-transparent
            outline-none

            text-[16px]
            leading-6

            placeholder:text-[#979797]
          "
        />
      </div>

    </div>
  );
}

export default InputField;