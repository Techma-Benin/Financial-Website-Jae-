import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type CommonProps = {
  variant?: "primary" | "secondary";
  arrow?: boolean;
  children: ReactNode;
  className?: string;
};

type LinkButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, keyof CommonProps>;
type NativeButtonProps = CommonProps & ComponentPropsWithoutRef<"button">;

function style(variant: CommonProps["variant"], className?: string) {
  return twMerge(
    "site-button",
    variant === "secondary" ? "site-button--secondary" : "site-button--primary",
    className,
  );
}

export function ButtonLink({
  variant,
  arrow = true,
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
  arrow = true,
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
