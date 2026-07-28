//  src/components/ui/ContactCard.jsx

import avatar1 from "../../assets/images/faq/avatar1.png";
import avatar2 from "../../assets/images/faq/avatar2.png";
import avatar3 from "../../assets/images/faq/avatar3.png";

function ContactCard() {
  return (
    <div
      className="
        w-full

        rounded-[16px]

        bg-[#001D30]

        py-8
        px-5
        lg:px-0

        flex
        flex-col

        items-center

        gap-8
      "
    >
      {/* Avatars */}

      <div
        className="
          relative

          w-[120px]
          h-[56px]
        "
      >
        {/* Left */}

        <img
          src={avatar1}
          alt=""
          className="
            absolute

            left-0
            top-2

            w-12
            h-12

            rounded-full

            border-[1.5px]
            border-white

            object-cover
          "
        />

        {/* Center */}

        <img
          src={avatar2}
          alt=""
          className="
            absolute

            left-8

            w-14
            h-14

            rounded-full

            border-[1.5px]
            border-white

            object-cover

            z-10
          "
        />

        {/* Right */}

        <img
          src={avatar3}
          alt=""
          className="
            absolute

            right-0
            top-2

            w-12
            h-12

            rounded-full

            border-[1.5px]
            border-white

            object-cover
          "
        />
      </div>

      {/* Content */}

      <div
        className="
          max-w-[768px]

          flex
          flex-col

          items-center

          gap-2
        "
      >
        <h3
          className="
            metropolis

            font-semibold

            text-[22px]
            md:text-[24px]

            leading-[32px]

            text-center

            text-white
          "
        >
          Still have questions?
        </h3>

        <p
          className="
            metropolis

            font-normal

            text-[15px]
            md:text-[16px]

            leading-[24px]

            text-center

            text-[#DDDDDD]
          "
        >
          Can't find the answer you're looking for?
          Please chat to our friendly team.
        </p>
      </div>

      {/* Button */}

      <button
        className="
          h-12

          px-6

          rounded-[30px]

          border
          border-white

          metropolis

          font-semibold

          text-[16px]

          text-white

          transition-all
          duration-300

          hover:bg-white
          hover:text-[#001D30]
        "
      >
        Get in touch
      </button>
    </div>
  );
}

export default ContactCard;