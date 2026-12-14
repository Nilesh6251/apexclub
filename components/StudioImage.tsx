"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";

interface StudioImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  loading?: "lazy" | "eager";
  draggable?: boolean;
}

export default function StudioImage({
  src,
  alt,
  width,
  height,
  className = "",
  priority = false,
  loading = "lazy",
  draggable,
}: StudioImageProps) {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (!src || errored) {
    return (
      <div
        role="img"
        aria-label={alt}
        style={{ aspectRatio: `${width} / ${height}` }}
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-[#fdeceb] via-[#f2b8b5] to-[#b51a20] p-4 text-center text-white ${className}`}
      >
        <span className="font-serif text-lg italic opacity-90">
          apexphotoclub
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      loading={priority ? undefined : loading}
      draggable={draggable}
      onError={() => setErrored(true)}
      className={className}
    />
  );
}
