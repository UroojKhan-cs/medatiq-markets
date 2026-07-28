// src/components/ui/LoginForm.jsx

import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import icon from "../../assets/images/googleSearch/icon.png"

function LoginForm() {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="w-full max-w-full lg:max-w-[360px] flex flex-col gap-[46px]">

      {/* Tabs */}

      <div className="flex gap-[13px]">

        <button
          onClick={() => setActiveTab("signup")}
          className={`
            flex-1
            h-12
            rounded-[7px]
            border
            metropolis
            font-semibold
            text-[16px]
            transition

            ${
              activeTab === "signup"
                ? "bg-[#D79325] border-white text-white"
                : "bg-white border-[#D79325] text-[#000000]"
            }
          `}
        >
          Sign up
        </button>

        <button
          onClick={() => setActiveTab("login")}
          className={`
            flex-1
            h-12
            rounded-[7px]
            border
            metropolis
            font-semibold
            text-[16px]
            transition

            ${
              activeTab === "login"
                ? "bg-[#D79325] border-white text-white"
                : "bg-white/15 border-[#FFA630] text-black"
            }
          `}
        >
          Login
        </button>

      </div>

      {/* Form */}

      <form className="flex flex-col gap-6">

        {/* Email */}

        <div className="flex flex-col gap-[6px]">

          <label className="text-[14px] font-medium text-[#585858]">
            Email
          </label>

          <div className="flex items-center h-11 px-[14px] rounded-lg border border-[#D5D7DA] bg-white/10">

            <Mail size={18} className="text-[#979797]" />

            <input
              type="email"
              placeholder="Enter your email"
              className="
                flex-1
                ml-2
                bg-transparent
                outline-none
                text-[16px]
                placeholder:text-[#979797]
              "
            />

          </div>

        </div>

        {/* Password */}

        <div className="flex flex-col gap-[6px]">

          <label className="text-[14px] font-medium text-[#585858]">
            Password
          </label>

          <div className="flex items-center h-11 px-[14px] rounded-lg border border-[#D5D7DA] bg-white/10">

            <Lock size={18} className="text-[#979797]" />

            <input
              type="password"
              placeholder="Enter your password"
              className="
                flex-1
                ml-2
                bg-transparent
                outline-none
                text-[16px]
                placeholder:text-[#979797]
              "
            />

          </div>

        </div>

        {/* Checkbox */}

        <div className="flex items-center justify-between">

          <label className="flex items-center gap-2 cursor-pointer">

            <input
              type="checkbox"
              className="w-4 h-4 accent-[#D79325]"
            />

            <span className="text-[14px] font-medium text-[#979797]">
              Remember for 30 days
            </span>

          </label>

        </div>

        {/* Buttons */}

        <div className="flex flex-col gap-4">

          <button
            type="submit"
            className="
              h-11
              rounded-lg
              border
              border-[#FFA630]
              bg-gradient-to-r
              from-[#0AA44F]
              to-[#BC8A29]
              metropolis
              font-semibold
              text-white
            "
          >
            Login
          </button>

          <button
            type="button"
            className="
              h-11
              rounded-lg
              border
              border-[#D5D7DA]
              bg-white
              flex
              items-center
              justify-center
              gap-3
              transition
              hover:bg-gray-50
            "
          >
            <img
              src={icon}
              alt="Google"
              className="w-6 h-6"
            />

            <span className="metropolis font-semibold text-[#3A3A3A]">
              Sign up with Google
            </span>

          </button>

        </div>

      </form>

    </div>
  );
}

export default LoginForm;