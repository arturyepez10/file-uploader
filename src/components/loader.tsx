"use client";
import { useState, useEffect } from "react";

interface LoaderProps {
  nextStep: () => void;
}

export const Loader = ({ nextStep }: LoaderProps) => {
  const [progress, setProgress] = useState(0);

  /* 
    Mock logic to imitate progress updates until complete (till' reach 100%)
  */
  useEffect(() => {
    if (progress < 100) {
      const timer = setTimeout(() => setProgress(progress + 10), 1000);
      return () => clearTimeout(timer);
    }

    if (progress >= 100) nextStep();
  }, [progress]);

  return (
    <div className="w-full flex flex-col items-center justify-between space-y-6">
      <img src="/icons/upload-loader.png" alt="Loading..." className="w-35 h-35" />

      {/* Progress bar */}
      <div className="justify-center w-[50%] h-2">
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-(--action-color) transition-all duration-500 ease-in-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <div className="flex space-x-3 items-center justify-center pt-2">
          {/* Loading icon with animation */}
          <img src="/icons/loader.png" alt="Loader icon" className="animate-spin p-1 w-7 h-7" />
          <span className="font-medium">Uploading</span>
        </div>
      </div>

      {/* Warning message */}
      <div className="w-full pt-16 text-center">
        <span className="text-(--action-color) font-bold">Do Not Close App While Processing</span>
      </div>
    </div>
  );
}