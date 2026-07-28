// src/components/ui/FooterContact.jsx

import {
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

function FooterContact() {
  return (
    <div className="w-full max-w-[303px] flex flex-col gap-[23px]">

      <h3
        className="text-[20px] font-bold"
        style={{ fontFamily: "DM Sans" }}
      >
        Contacts us
      </h3>

      <div className="flex flex-col gap-5">

        <div className="flex items-center gap-[7px]">

          <Mail size={20} />

          <span
            className="
              metropolis
              text-[16px]
            "
          >
            info@medatiq.com
          </span>

        </div>

        <div className="flex items-center gap-[7px]">

          <Phone size={20} />

          <span
            className="
              metropolis
              text-[16px]
            "
          >
            +1 (215) 716-6984
          </span>

        </div>

        <div className="flex gap-[7px]">

          <MapPin
            size={20}
            className="mt-1 flex-shrink-0"
          />

          <p
            className="
              metropolis
              text-[16px]
              leading-[150%]
            "
          >
            1930 COTTMAN AVE STE 61 PHILADELPHIA, PA 19111-3877 (USA)
          </p>

        </div>

      </div>

    </div>
  );
}

export default FooterContact;