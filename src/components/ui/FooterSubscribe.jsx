// src/components/ui/FooterSubscribe.jsx

function FooterSubscribe() {
  return (
    <div className="w-full max-w-[400px] flex flex-col gap-4">

      {/* Heading */}

      <h3
        className="
          metropolis
          text-[20px]
          font-semibold
          text-black
        "
      >
        Subscribe
      </h3>

      {/* Input + Button */}

      <div className="flex flex-col sm:flex-row gap-4 w-full">

        <div className="flex-1">
            <input
          type="email"
          placeholder="Enter your email"
          className="
            w-full
    h-[52px]

    px-5
    py-3

    border
    border-black/30
    rounded-[2px]

    bg-white

    metropolis
    text-[16px]
    leading-none

    placeholder:text-[#777]

    outline-none
    appearance-none
          "
        />
        </div>

        <button
          className="
            h-[52px]

            rounded-full

            bg-black

            px-7

            metropolis
            font-semibold
            text-white

            whitespace-nowrap

            hover:opacity-90
            transition
          "
        >
          Subscribe
        </button>

      </div>

      {/* Bottom text */}

      <p
        className="
          metropolis

          text-[15px]
          leading-[150%]

          text-black
          mb-0
        "
      >
        By subscribing you agree to with our{" "}

        <span className="underline cursor-pointer">
          Privacy Policy
        </span>

      </p>

    </div>
  );
}

export default FooterSubscribe;