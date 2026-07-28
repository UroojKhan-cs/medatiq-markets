// src/components/ui/FooterLogo.jsx

import logo from "../../assets/images/logo.png";
import audio from "../../assets/images/audio.png"

import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";


function FooterLogo() {
  return (
    <div className="w-full max-w-[345px] flex flex-col gap-4">

      <img
        src={logo}
        alt="MEDATIQ"
        className="w-[292px] h-[116px] object-contain"
      />

      <p
        className="
          metropolis
          text-[16px]
          leading-[150%]
          font-medium
          text-black
        "
      >
        MEDATIQ Markets: A regulated trading platform across UAE
        empowering traders worldwide to access crypto, forex,
        and commodities markets.
      </p>

      <div className="flex items-center gap-3 mt-1">

        <button className="w-[42px] h-[42px] rounded-full flex items-center justify-center hover:bg-gray-100">
          <FaInstagram size={20} className="text-black" />
        </button>

        <button className="w-[42px] h-[42px] rounded-full flex items-center justify-center hover:bg-gray-100">
          <FaXTwitter size={20} className="text-black" />
        </button>

        <button className="w-[42px] h-[42px] rounded-full flex items-center justify-center hover:bg-gray-100">
          <FaFacebookF size={20} className="text-black" />
        </button>

        <button className="w-[42px] h-[42px] rounded-full flex items-center justify-center hover:bg-gray-100">
          <FaLinkedinIn size={20} className="text-black" />
        </button>

        {/* apna 5th svg yahan laga dena */}

        <button className="w-[42px] h-[42px] rounded-full flex items-center justify-center hover:bg-gray-100">
          <img
            src={audio}
            alt=""
            className="w-[30px] h-[30px]"
          />
        </button>

      </div>

    </div>
  );
}

export default FooterLogo;