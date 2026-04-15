"use client";

import React, { useEffect, useState } from "react";

export const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target?.tagName?.toLowerCase() === "a" ||
        target?.tagName?.toLowerCase() === "button" ||
        target?.closest?.("a") ||
        target?.closest?.("button") ||
        target?.classList?.contains("hoverable")
      ) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <div
      id="custom-cursor"
      className={`${hovering ? "hovering" : ""} pointer-events-none fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-primary-accent z-9999 transition-transform duration-75 hidden md:block`}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%)`,
      }}
    />
  );
};
