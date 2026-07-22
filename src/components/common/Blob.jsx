// src/components/common/Blob.jsx

function Blob({
  top,
  left,
  right,
  color,
  opacity = "30",
}) 
{
  return (
    <div
      className="absolute rounded-full w-[300px] h-[300px] lg:w-[420px] lg:h-[420px] blur-[200px] pointer-events-none"
      style={{
        top,
        left,
        right,
        backgroundColor: color,
        opacity: Number(opacity) / 100,
      }}
    />
  );
}

export default Blob;