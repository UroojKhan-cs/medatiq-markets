// src/components/ui/VideoPlayer.jsx

import { Play } from "lucide-react";
import { useRef, useState } from "react";
import video from "../../assets/vedios/trading-guide.mp4";

function VideoPlayer() {

    const [isPlaying, setIsPlaying] = useState(false);

    const vedioRef = useRef(null)

    const handlePlay = () => {
        vedioRef.current.play();
        setIsPlaying(true);
    }

  return (
    <div
      className="
        relative
        w-full
        h-[250px]
        md:h-[420px]
        lg:h-[546px]

        rounded-[30px]

        p-[7px]

        bg-gradient-to-r
        from-[#E9A123]
        to-[#14A54A]

        shadow-[3px_6px_21px_rgba(20,165,74,0.27)]
      "
    >
      {/* Video */}

      <video
      ref={vedioRef}
        className="
          w-full
          h-full
          rounded-[23px]
          object-cover
        "
        src={video}
      />

      {/* Play Button */}

      {
        !isPlaying && (
            <button
      onClick={handlePlay}
        className="
          absolute
          inset-0
          flex
          items-center
          justify-center
        "
      >
        <div
          className="
            w-[90px]
            h-[90px]
            lg:w-[116px]
            lg:h-[116px]

            rounded-full

            bg-white

            flex
            items-center
            justify-center
          "
        >
          <div
            className="
              w-[80px]
              h-[80px]
              lg:w-[101px]
              lg:h-[101px]

              rounded-full

              bg-gradient-to-br
              from-[#E9A123]
              to-[#14A54A]

              flex
              items-center
              justify-center
            "
          >
            <Play
              size={34}
              fill="white"
              className="text-white ml-1"
            />
          </div>
        </div>
      </button>
        )
      }

    </div>
  );
}

export default VideoPlayer;