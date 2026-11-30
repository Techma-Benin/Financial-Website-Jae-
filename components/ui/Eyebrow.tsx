import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

export function Eyebrow({
  className,
  ...props
}: ComponentPropsWithoutRef<"p">) {
  return <p className={twMerge("eyebrow", className)} {...props} />;
}
