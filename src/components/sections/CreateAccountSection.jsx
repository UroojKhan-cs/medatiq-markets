// src/components/sections/CreateAccountSection.jsx

import LoginForm from "../ui/LoginForm";

function CreateAccountSection() {
  return (
    <section className="w-full py-[50px] px-5 md:px-10 lg:px-[64px]">

      <div className="max-w-[1370px] mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-16 lg:gap-[84px]">

        {/* Left Form */}

        <div className="w-full max-w-[449px] rounded-[20px] border border-[#001D30]/30 bg-white py-[30px] px-5 sm:px-7 lg:px-0 flex justify-center shadow-[0_20px_60px_rgba(0,0,0,.05)]">
            <LoginForm />
        </div>

        {/* Right Content */}

        <div className="flex-1 flex flex-col justify-center gap-8 text-center lg:text-left">

          {/* Heading + Subtitle */}

          <div className="flex flex-col gap-[18px]">

            <h2 className="metropolis font-medium text-[30px] md:text-[34px] lg:text-[36px] leading-[38px] md:leading-[42px] lg:leading-[44px] tracking-[-0.02em] text-black max-w-[562px]">
              
              Create your free account today and start trading with confidence.
            </h2>

            <p
              className="
                metropolis

                text-[16px]
                lg:text-[18px]

                leading-[26px]
                lg:leading-[28px]

                text-[#3E3E3E]

                max-w-[709px]
              "
            >
              Sign up or log in to access a demo account and trade risk-free
              using virtual funds. Test strategies, refine your skills,
              and build confidence, no financial risk involved.
            </p>

          </div>

          {/* Button */}

          <button
            className="
              w-fit

              self-center
              lg:self-start

              h-12

              px-6

              rounded-full

              border
              border-[#19213D]

              bg-[#001D30]

              metropolis
              font-semibold

              text-white

              transition-all
              duration-300

              hover:scale-105
            "
          >
            Get started
          </button>

        </div>

      </div>

    </section>
  );
}

export default CreateAccountSection;