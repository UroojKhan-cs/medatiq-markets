function Blob({
  top,
  left,
  right,
  color,
  opacity = "40",
  size = "650px",
}) {
  return (
    <div
      className="absolute rounded-full pointer-events-none"
      style={{
        top,
        left,
        right,
        width: size,
        height: size,
        borderRadius: "50%",
        opacity: Number(opacity) / 100,
        background: `radial-gradient(
          circle,
          ${color} 0%,
          ${color}AA 35%,
          ${color}55 65%,
          transparent 100%
        )`,
        filter: "blur(140px)",
        transform: "translateZ(0)",
      }}
    />
  );
}

export default Blob;