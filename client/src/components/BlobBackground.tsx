export function BlobBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-[#4ADE80]/20 blob-shape animate-float blur-2xl" />
      <div className="absolute top-40 -right-20 w-64 h-64 bg-[#F472B6]/15 blob-shape-2 animate-float-delayed blur-2xl" />
      <div className="absolute bottom-20 left-10 w-80 h-80 bg-[#FBBF24]/15 blob-shape animate-float blur-3xl" />
    </div>
  );
}
