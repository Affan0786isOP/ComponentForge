"use client";
import { Canvas } from "@react-three/fiber"; export function Cube(){return <Canvas><mesh rotation={[0.4,0.5,0]}><boxGeometry/><meshNormalMaterial/></mesh></Canvas>}
