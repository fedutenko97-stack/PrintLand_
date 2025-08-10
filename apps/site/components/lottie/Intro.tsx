"use client";
import Lottie from "lottie-react";
import anim from "@/public/lottie/intro.json";
export default function IntroLottie() {
  return <Lottie animationData={anim} loop={true} />;
}
