export default function Spinner({ size = "md", fullScreen = false }) {
  const sizes = {
    sm: "w-4 h-4 border-2",
    md: "w-6 h-6 border-2",
    lg: "w-10 h-10 border-4",
  };

  const spinner = (
    <div
      className={`
        ${sizes[size]}
        border-gray-300
        border-t-black
        rounded-full
        animate-spin
      `}
    />
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white/70 z-50">
        {spinner}
      </div>
    );
  }

  return spinner;
}
