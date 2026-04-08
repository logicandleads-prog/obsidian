import React from "react";
import { quantum } from "ldrs";

quantum.register();

type LoadingSpinnerProps = {
  asOverlay?: boolean;
};

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ asOverlay }) => {
  return (
    <div
      className={
        asOverlay
          ? "fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          : "flex items-center justify-center"
      }
    >
      <div className="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white/80 shadow-xl backdrop-blur-md">
        <l-quantum size="60" speed="2" color="#3E4B7A"></l-quantum>

        <p className="text-sm font-medium text-gray-600 animate-pulse">
          Loading, please wait...
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;