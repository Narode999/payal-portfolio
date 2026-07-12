"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
export default function MagneticButton({ href, children, dark = false }) { const ref = useRef(null); function move(e) { const r = ref.current.getBoundingClientRect(); ref.current.style.transform = `translate(${(e.clientX-r.left-r.width/2)*.12}px, ${(e.clientY-r.top-r.height/2)*.12}px)` } return <motion.a ref={ref} onMouseMove={move} onMouseLeave={()=>ref.current.style.transform="translate(0,0)"} href={href} className={`inline-flex w-fit items-center gap-7 rounded-full px-6 py-3 font-mono text-[10px] uppercase tracking-[.14em] transition-[transform,background] duration-300 ${dark ? "border border-white/30 text-paper hover:bg-paper hover:text-ink" : "bg-lime text-ink"}`}>{children}</motion.a> }
