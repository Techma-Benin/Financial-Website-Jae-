import type { ComponentPropsWithoutRef } from "react";

type HeadlineProps = Omit<ComponentPropsWithoutRef<"h1">, "children"> & {
  as?: "h1" | "h2" | "h3";
  text: string;
};

export function Headline({ as: Tag = "h2", text, ...props }: HeadlineProps) {
  const [before, accent, after] = text.split("*");
  return (
    <Tag {...props}>
      {before}
      {accent && <em>{accent}</em>}
      {after}
    </Tag>
  );
}
