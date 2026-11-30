import type { ComponentPropsWithoutRef } from "react";

type HeadlineProps = Omit<ComponentPropsWithoutRef<"h1">, "children"> & {
  as?: "h1" | "h2" | "h3";
  text: string;
};

/** Content files may still mark an accent word with *asterisks*; it renders as plain text. */
export function Headline({ as: Tag = "h2", text, ...props }: HeadlineProps) {
  return <Tag {...props}>{text.replaceAll("*", "")}</Tag>;
}
