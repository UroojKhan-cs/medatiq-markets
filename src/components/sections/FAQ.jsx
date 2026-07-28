// src/components/sections/FAQ.jsx

import { useState } from "react";

import faqData from "../../data/faqData";

import AccordionItem from "../ui/AccordionItem";
import ContactCard from "../ui/ContactCard";

function FAQ() {
  const [openId, setOpenId] = useState(1);

  const handleToggle = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      className="
        w-full

        py-[50px]

        px-5
        md:px-10
        lg:px-[64px]
      "
    >
      <div
        className="
          max-w-[1312px]
          mx-auto

          flex
          flex-col

          gap-[41px]
        "
      >
        {/* Heading */}

        <div
          className="
            flex
            flex-col

            items-center

            gap-2
          "
        >
          <h2
            className="
              metropolis

              font-medium

              text-[30px]
              md:text-[34px]
              lg:text-[36px]

              leading-[38px]
              lg:leading-[44px]

              tracking-[-0.02em]

              text-center

              text-black
            "
          >
            FAQ
          </h2>

          <p
            className="
              max-w-[1137px]

              metropolis

              font-normal

              text-[16px]
              lg:text-[18px]

              leading-[26px]
              lg:leading-[28px]

              text-center

              text-[#3E3E3E]
            "
          >
            Explore our FAQ section to find quick answers to common
            questions about trading, withdrawals, account setup,
            security, and more—so you can trade with confidence
            and ease.
          </p>
        </div>

        {/* Accordions */}

        <div
          className="
            flex
            flex-col

            gap-5
          "
        >
          {faqData.map((item) => (
            <AccordionItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          ))}
        </div>

        {/* Contact Card */}

        <ContactCard />

      </div>
    </section>
  );
}

export default FAQ;