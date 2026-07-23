import Blob from "./Blob";

function SectionBackground({ children, blobs = [] }) {
  return (
    <section className="relative isolate">

      {/* blobs */}
      <div className="absolute inset-0 -z-10 overflow-visible pointer-events-none">
        {blobs.map((blob, index) => (
          <Blob key={index} {...blob} />
        ))}
      </div>

      {children}

    </section>
  );
}

export default SectionBackground;