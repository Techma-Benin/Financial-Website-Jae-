"use client";

import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { easeOut } from "./easing";

export const gsapEaseOut = "site-ease-out";

if (typeof window !== "undefined") {
  gsap.registerPlugin(CustomEase, ScrollTrigger, SplitText, useGSAP);
  CustomEase.create(gsapEaseOut, easeOut.join(","));
}

export { gsap, ScrollTrigger, SplitText, useGSAP };
