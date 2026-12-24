"use client";

import Image, { type ImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface SmoothImageProps extends Omit<ImageProps, "onLoad"> {
  wrapperClassName?: string;
}

export function SmoothImage({
  className,
  wrapperClassName,
  fill,
  alt,
  priority,
  sizes,
  quality = 78,
  ...props
}: SmoothImageProps) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(Boolean(priority));

  // Ensure cached images never stay invisible if load fired before hydration
  useEffect(() => {
    if (imgRef.current?.complete) {
      setLoaded(true);
    }
  }, []);

  const imgEl = (
    <Image
      {...props}
      ref={imgRef}
      alt={alt}
      fill={fill}
      sizes={fill ? sizes ?? "(max-width: 768px) 100vw, 50vw" : sizes}
      quality={quality}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      decoding={priority ? "sync" : "async"}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      className={cn(
        "transition-opacity duration-300 ease-out",
        loaded ? "opacity-100" : "opacity-0",
        className
      )}
    />
  );

  if (fill) {
    return (
      <div className={cn("relative h-full w-full overflow-hidden", wrapperClassName)}>
        {imgEl}
      </div>
    );
  }

  return imgEl;
}
