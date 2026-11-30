import type { ComponentPropsWithoutRef } from "react";
import { twMerge } from "tailwind-merge";

export function Container({
  className,
  ...props
}: ComponentPropsWithoutRef<"div">) {
  return <div className={twMerge("container-site", className)} {...props} />;
}
