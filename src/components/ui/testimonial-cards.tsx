"use client";

import { useRef } from "react";
import { motion, type PanInfo } from "framer-motion";

export interface TestimonialCardProps {
  handleShuffle: () => void;
  testimonial: string;
  position: string;
  id: number;
  author: string;
  image?: string;
}

function initials(name: string): string {
  const clean = name.split(/[—·-]/)[0].trim();
  return (clean[0] || "?").toUpperCase();
}

export function TestimonialCard({
  handleShuffle,
  testimonial,
  position,
  author,
  image,
}: TestimonialCardProps) {
  const dragRef = useRef(0);
  const isFront = position === "front";

  return (
    <motion.div
      style={{
        zIndex: position === "front" ? 2 : position === "middle" ? 1 : 0,
      }}
      animate={{
        rotate: position === "front" ? "-6deg" : position === "middle" ? "0deg" : "6deg",
        x: position === "front" ? "0%" : position === "middle" ? "33%" : "66%",
      }}
      drag={isFront ? "x" : false}
      dragElastic={0.35}
      dragListener={isFront}
      dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
      onDragStart={(_, info: PanInfo) => {
        dragRef.current = info.point.x;
      }}
      onDragEnd={(_, info: PanInfo) => {
        if (dragRef.current - info.point.x > 150) {
          handleShuffle();
        }
        dragRef.current = 0;
      }}
      transition={{ duration: 0.35 }}
      className={
        "absolute left-0 top-0 grid h-[450px] w-[350px] select-none place-content-center space-y-6 rounded-2xl border-2 border-white/10 bg-white/[0.03] p-6 shadow-xl backdrop-blur-md " +
        (isFront ? "cursor-grab active:cursor-grabbing" : "")
      }
    >
      {image ? (
        <img
          src={image}
          alt={author}
          draggable={false}
          className="pointer-events-none mx-auto h-28 w-28 rounded-full border-2 border-white/10 object-cover"
        />
      ) : (
        <div
          className="pointer-events-none mx-auto grid h-28 w-28 place-content-center rounded-full border-2 border-white/10 text-3xl font-bold text-slate-900"
          style={{ background: "linear-gradient(135deg, #7dd3fc, #a78bfa)" }}
        >
          {initials(author)}
        </div>
      )}
      <span className="text-center text-lg italic text-slate-300">
        "{testimonial}"
      </span>
      <span className="text-center text-sm font-medium text-sky-300">
        {author}
      </span>
    </motion.div>
  );
}
