import React from "react";

const Input = React.forwardRef(
  ({ label, error, type = "text", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label className="text-sm font-medium text-gray-700">{label}</label>
        )}
        <input
          ref={ref}
          type={type}
          className={`w-full border rounded-lg px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-gray-400
          ${
            error
              ? "border-red-500 focus:border-red-500 bg-red-50"
              : "border-border focus:border-primary bg-white"
          }
        `}
          {...props}
        />
        {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
      </div>
    );
  },
);

Input.displayName = "Input";
export default Input;
