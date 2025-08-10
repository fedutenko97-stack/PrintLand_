"use client";
import { useEffect } from "react";
import gsap from "gsap";

export function useGsapOnce(cb: (gsap: typeof import('gsap')) => void) {
  useEffect(() => { cb(gsap); }, [cb]);
}
