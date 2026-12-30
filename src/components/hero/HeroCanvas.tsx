"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

interface HeroCanvasProps {
  photoUrl: string;
  name: string;
}

export function HeroFallback({ photoUrl, name }: HeroCanvasProps) {
  const transparentUrl = photoUrl.replace(/\.jpe?g$/, ".png");
  return (
    <div className="relative w-full h-[420px] sm:h-[500px] lg:h-[540px] flex items-center justify-center">
      <div className="absolute w-72 sm:w-80 h-72 sm:h-80 rounded-full border border-blue-brand/30 animate-pulse -rotate-12 pointer-events-none" />
      <div className="absolute w-80 sm:w-96 h-80 sm:h-96 rounded-full border border-violet-brand/20 rotate-45 pointer-events-none" />

      <div className="relative group transition-transform duration-500 hover:[transform:rotateX(6deg)_rotateY(-6deg)]">
        <div className="relative w-64 sm:w-72 aspect-[3/4] overflow-hidden">
          <Image
            src={transparentUrl}
            alt={name}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 320px"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}

const DynamicCanvasClient = dynamic(() => import("./HeroCanvasClient"), {
  ssr: false,
  loading: () => <div className="w-full h-[420px] sm:h-[500px] lg:h-[540px] animate-pulse" />,
});

export default function HeroCanvas({ photoUrl, name }: HeroCanvasProps) {
  const [useFallback, setUseFallback] = useState(false);
  const [mounted, setMounted] = useState(false);
  const transparentUrl = photoUrl.replace(/\.jpe?g$/, ".png");

  useEffect(() => {
    setMounted(true);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setUseFallback(true);
      return;
    }

    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) {
        setUseFallback(true);
      }
    } catch {
      setUseFallback(true);
    }
  }, []);

  if (!mounted || useFallback) {
    return <HeroFallback photoUrl={transparentUrl} name={name} />;
  }

  return <DynamicCanvasClient photoUrl={transparentUrl} />;
}
