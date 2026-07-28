// src/components/layout/Footer.jsx

import FooterLogo from "../ui/FooterLogo";
import FooterLinks from "../ui/FooterLinks";
import FooterContact from "../ui/FooterContact";
import FooterSubscribe from "../ui/FooterSubscribe";

function Footer() {
  return (
    <footer
      className="
      realtive z-20
      bg-white 
        w-full

        border-t
        border-[#001D30]

        py-[80px]
        pb-[30px]

        px-5
        md:px-10
        lg:px-[64px]
      "
    >
      <div className="max-w-[1312px] mx-auto flex flex-col gap-10 lg:gap-16">

        {/* Top */}

        <div
          className="
            flex
            flex-col
            lg:flex-row

            justify-between

            gap-12
            lg:gap-10
          "
        >
          <FooterLogo />

          <FooterLinks />

          <FooterContact />

          <FooterSubscribe />
        </div>

        {/* Divider */}

        <div className="w-full h-px bg-black/15" />

        {/* Bottom */}

        <div
          className="
            flex
            flex-col
            md:flex-row

            justify-between
            items-center

            gap-6
          "
        >
          

<div className="flex flex-col md:flex-row md:flex-wrap items-center md:items-start gap-3 md:gap-6">
  <div className="flex gap-6">
    <a href="#" className="text-[14px] underline metropolis whitespace-nowrap">
      Privacy Policy
    </a>

    <a href="#" className="text-[14px] underline metropolis whitespace-nowrap">
      Terms of Service
    </a>
  </div>

  <a href="#" className="text-[14px] underline metropolis">
    Cookies Settings
  </a>
</div>

          <p
            className="
              metropolis

              text-[16px]
              font-medium

              text-center
            "
          >
            © 2025 MEDATIQ markets. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;