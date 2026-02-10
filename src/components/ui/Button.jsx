import React from "react";

const Button = ({
  children,
  variant = "primary",
  className = "",
  loading,
  ...props
}) => {
  const baseStyles =
    "w-full appearance-none rounded-lg px-4 py-2.5 text-sm font-medium transition-all flex justify-center items-center disabled:cursor-not-allowed disabled:opacity-100 active:scale-[0.98]";

  const variants = {
    primary:
      "!bg-primary !text-primary-foreground hover:!bg-primary/90 active:!bg-primary/80 disabled:!bg-secondary disabled:!text-gray-400",
    destructive:
      "!bg-destructive !text-destructive-foreground hover:!bg-destructive/90 active:!bg-destructive/80",
    secondary:
      "!bg-secondary !text-secondary-foreground hover:!bg-gray-200 active:!bg-gray-100 disabled:!bg-secondary disabled:!text-gray-500",
    outline:
      "!border !border-border !bg-white !text-gray-700 hover:!bg-gray-50 active:!bg-gray-100",
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${className}`}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        children
      )}
    </button>
  );
};

export default Button;
