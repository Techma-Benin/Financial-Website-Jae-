import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type Variant = "primary" | "turquoise" | "light" | "gold" | "glass" | "secondary";

type CommonProps = {
  variant?: Variant;
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

type LinkButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps>;
type NativeButtonProps = CommonProps & ComponentPropsWithoutRef<"button">;

function style(variant: Variant = "primary", className?: string) {
  return twMerge("site-button", `site-button--${variant}`, className);
}

export function ButtonLink({
  variant,
  arrow = false,
  className,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link prefetch={false} className={style(variant, className)} {...props}>
      {children}
      {arrow && <ArrowRight size={17} aria-hidden />}
    </Link>
  );
}

export function Button({
  variant,
  arrow = false,
  className,
  type = "button",
  children,
  ...props
}: NativeButtonProps) {
  return (
    <button className={style(variant, className)} type={type} {...props}>
      {children}
      {arrow && <ArrowRight size={17} aria-hidden />}
    </button>
  );
}
