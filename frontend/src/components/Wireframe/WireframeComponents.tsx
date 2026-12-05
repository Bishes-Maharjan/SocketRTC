"use client";

import React from "react";

export const WireframeBox = ({ children, className = "" }: { children?: React.ReactNode, className?: string }) => (
  <div className={`border-[4px] border-black p-4 bg-white ${className}`}>
    {children}
  </div>
);

export const WireframeImage = ({ className = "" }: { className?: string }) => (
  <div className={`relative border-[4px] border-black bg-gray-100 min-h-[150px] overflow-hidden ${className}`}>
    <div className="absolute inset-0 flex items-center justify-center">
      <svg className="w-full h-full opacity-20" preserveAspectRatio="none">
        <line x1="0" y1="0" x2="100%" y2="100%" stroke="black" strokeWidth="2" />
        <line x1="0" y1="100%" x2="100%" y2="0" stroke="black" strokeWidth="2" />
      </svg>
    </div>
  </div>
);

export const WireframeButton = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <button className={`border-[4px] border-black px-6 py-2 bg-white font-bold uppercase transition-transform active:scale-95 ${className}`}>
    {children}
  </button>
);

export const WireframeText = ({ lines = 1, className = "" }: { lines?: number, className?: string }) => (
  <div className={`space-y-2 ${className}`}>
    {Array.from({ length: lines }).map((_, i) => (
      <div key={i} className="h-4 bg-black/10 rounded w-full" />
    ))}
  </div>
);
