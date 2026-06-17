"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

interface ImageWithFallbackProps extends Omit<ImageProps, "onError"> {
  fallbackClassName?: string;
}

export default function ImageWithFallback({
  src,
  alt,
  fallbackClassName,
  className,
  ...props
}: ImageWithFallbackProps) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div
        className={`absolute inset-0 flex items-center justify-center bg-[#d5cfc7] ${fallbackClassName ?? ""}`}
      >
        <span className="text-[#aaa] text-xs tracking-widest uppercase">{alt || "Photo"}</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
      {...props}
    />
  );
}
