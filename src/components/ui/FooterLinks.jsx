// src/components/ui/FooterLinks.jsx

import { quickLinks } from "../../data/footerData";

function FooterLinks() {
  return (
    <div className="w-[157px] flex flex-col gap-[23px]">

      <h3
        className="
          text-[20px]
          font-bold
        "
        style={{ fontFamily: "DM Sans" }}
      >
        Quick links
      </h3>

      <div className="flex flex-col gap-5">

        {quickLinks.map((item) => (
          <a
            key={item}
            href="#"
            className="
              metropolis
              text-[16px]
              font-medium
              hover:text-[#D79325]
              transition
            "
          >
            {item}
          </a>
        ))}

      </div>

    </div>
  );
}

export default FooterLinks;