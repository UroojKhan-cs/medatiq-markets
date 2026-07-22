import Blob from "./Blob";

const mobileBlobs = [
  {
    top: "-180px",
    left: "-330px",
    color: "#FFA630",
    opacity: "50",
  },

  {
    top: "-180px",
    right: "-330px",
    color: "#14A54A",
    opacity: "30",
  },

  {
    top: "330px",
    left: "-330px",
    color: "#14A54A",
    opacity: "30",
  },

  {
    top: "330px",
    right: "-330px",
    color: "#FFA630",
    opacity: "50",
  },
];

const desktopBlobs = [
  {
    top: "-120px",
    left: "-120px",
    color: "#FFA630",
    opacity: "50",
  },

  {
    top: "-120px",
    right: "-120px",
    color: "#14A54A",
    opacity: "30",
  },
];

function SectionBackground({ children }) {
  return (
    <section className="relative overflow-hidden">

      {/* Mobile */}

      <div className="lg:hidden">

        {mobileBlobs.map((blob, index) => (
          <Blob key={index} {...blob} />
        ))}

      </div>

      {/* Desktop */}

      <div className="hidden lg:block">

        {desktopBlobs.map((blob, index) => (
          <Blob key={index} {...blob} />
        ))}

      </div>

      {children}

    </section>
  );
}

export default SectionBackground;