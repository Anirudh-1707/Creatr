'use client';
import { useEffect, useState } from "react";

export default function MouseOverEffect() {
  const [mousePostion, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      setMousePosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);
  return (
    <div
      style={{
        left: mousePostion.x - 150,
        top: mousePostion.y - 150,
        transition: "all 0.3s ease-out",
      }}
      className="fixed h-96 w-96 bg-gradient-to-r from-blue-500/200 to-purple-500/20 rounded-full blur-xl pointer-events-none z-0"
    ></div>
  );
}
