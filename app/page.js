"use client";

import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ScrollControls,
  useProgress,
} from "@react-three/drei";
import MacContainer from "./components/MacContainer";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";

function LoaderOverlay() {
  const { progress } = useProgress();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => setVisible(false), 600);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="mb-6 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-white/60">
          Loading Macbook Pro
        </p>
      </div>
      <div className="w-3/4 max-w-xs h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full bg-white transition-all duration-300"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>
      <p className="mt-3 text-[10px] text-white/50 tracking-widest uppercase">
        {Math.floor(progress)}%
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <LoaderOverlay />
      <section className="relative w-full h-screen">
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-start">
          <nav className="pointer-events-auto mt-4 w-full px-4">
            <ul className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm">
              <li className="hover:text-white transition-all duration-300 cursor-pointer">
                <Link href="/">iPhone</Link>
              </li>
              <li className="hover:text-white transition-all duration-300 cursor-pointer">
                <Link href="/">iPad</Link>
              </li>
              <li className="hover:text-white transition-all duration-300 cursor-pointer">
                <Link href="/">AirPods</Link>
              </li>
              <li className="hover:text-white transition-all duration-300 cursor-pointer">
                <Link href="/">Apple Watch</Link>
              </li>
              <li className="hover:text-white transition-all duration-300 cursor-pointer">
                <Link href="/">Apple TV</Link>
              </li>
            </ul>
          </nav>
          <div className="mt-20 px-4 text-center">
            <h1 className="masked text-3xl sm:text-4xl md:text-5xl tracking-tighter font-bold">
              Macbook Pro
            </h1>
            <h3 className="mt-2 text-xs sm:text-sm tracking-titter font-bold">
              Oh so Pro
            </h3>
            <p className="mt-3 text-[10px] sm:text-xs font-[custom-font] max-w-xs sm:max-w-sm md:max-w-md mx-auto tracking-tighter">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam,
              quos. danza kuturo
            </p>
          </div>
        </div>
        <Canvas camera={{ fov: 20, position: [0, -7, 120] }}>
          <Suspense fallback={null}>
            <Environment files={["./studio_small_09_4k.exr"]} />
            <ambientLight />
            <ScrollControls pages={3}>
              <MacContainer />
            </ScrollControls>
          </Suspense>
        </Canvas>
      </section>
    </>
  );
}
