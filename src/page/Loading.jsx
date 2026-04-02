import React from "react";

export default function Loading() {
  return (
   <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      <div className="relative flex items-center justify-center">
        {/* The Spinning Ring */}
        <div className="w-32 h-32 border-8 border-black border-r-transparent rounded-full animate-spin"></div>
        
        {/* The Centered Text */}
        <div className="absolute font-bold text-black text-sm">
          FashionStore
        </div>
      </div>
    </div>
  );
}