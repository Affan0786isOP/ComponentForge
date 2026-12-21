"use client";
import { motion, useReducedMotion } from "motion/react"; export function FadeUp({children}:{children: React.ReactNode}) {const reduce=useReducedMotion(); return <motion.div initial={reduce?false:{opacity:0,y:12}} animate={{opacity:1,y:0}}>{children}</motion.div>}
