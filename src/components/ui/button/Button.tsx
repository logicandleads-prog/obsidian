// import { ReactNode } from "react";

// interface ButtonProps {
//   children: ReactNode; // Button text or content
//   size?: "sm" | "md"; // Button size
//   variant?: "primary" | "outline"; // Button variant
//   startIcon?: ReactNode; // Icon before the text
//   endIcon?: ReactNode; // Icon after the text
//   onClick?: () => void; // Click handler
//   disabled?: boolean; // Disabled state
//   className?: string; // Disabled state
// }

// const Button: React.FC<ButtonProps> = ({
//   children,
//   size = "md",
//   variant = "primary",
//   startIcon,
//   endIcon,
//   onClick,
//   className = "",
//   disabled = false,
// }) => {
//   // Size Classes
//   const sizeClasses = {
//     sm: "px-4 py-3 text-sm",
//     md: "px-5 py-3.5 text-sm",
//   };

//   // Variant Classes
//   const variantClasses = {
//     primary:
//       "bg-brand-500 text-white shadow-theme-xs hover:bg-brand-600 disabled:bg-brand-300",
//     outline:
//       "bg-white text-gray-700 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700 dark:hover:bg-white/[0.03] dark:hover:text-gray-300",
//   };

//   return (
//     <button
//       className={`inline-flex items-center justify-center gap-2 rounded-lg transition ${className} ${
//         sizeClasses[size]
//       } ${variantClasses[variant]} ${
//         disabled ? "cursor-not-allowed opacity-50" : ""
//       }`}
//       onClick={onClick}
//       disabled={disabled}
//     >
//       {startIcon && <span className="flex items-center">{startIcon}</span>}
//       {children}
//       {endIcon && <span className="flex items-center">{endIcon}</span>}
//     </button>
//   );
// };

// export default Button;


import React, { ReactNode } from "react";
import { Link } from "react-router-dom";

interface ButtonProps {
  children: ReactNode;
  size?: "sm" | "md";
  variant?: "primary" | "outline" | "danger";
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;

  // Routing support
  href?: string;
  to?: string;
  type?: "button" | "submit" | "reset";
}

const Button: React.FC<ButtonProps> = ({
  children,
  size = "md",
  variant = "primary",
  startIcon,
  endIcon,
  onClick,
  disabled = false,
  className = "",
  href,
  to,
  type = "button",
}) => {
  // Size styles
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-5 py-3 text-sm",
  };

  // Variant styles
  const variantClasses = {
    primary:
      "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-blue-300",
    outline:
      "bg-white text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50 dark:bg-gray-800 dark:text-gray-300 dark:ring-gray-700",
    danger:
      "bg-red-600 text-white hover:bg-red-700 disabled:bg-red-300",
  };

  const baseClasses = `
    inline-flex items-center justify-center gap-2 rounded-lg transition font-medium
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${disabled ? "cursor-not-allowed opacity-50" : ""}
    ${className}
  `;

  const content = (
    <>
      {startIcon && <span className="flex items-center">{startIcon}</span>}
      {children}
      {endIcon && <span className="flex items-center">{endIcon}</span>}
    </>
  );

  // 🔗 External link
  if (href) {
    return (
      <a href={href} className={baseClasses}>
        {content}
      </a>
    );
  }

  // 🔗 React Router link
  if (to) {
    return (
      <Link to={to} className={baseClasses}>
        {content}
      </Link>
    );
  }

  // 🔘 Default button
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {content}
    </button>
  );
};

export default Button;