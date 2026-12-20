import { ReactNode } from "react";
import { cn } from "../lib/utils";
import Link from "next/link";

type Props = {
  children?: ReactNode;
  type: "primary" | "secondary";
  text?: string;
  href: string;
  className?: string;
};

const baseStyle =
  "font-inter text-base w-fit px-2 py-1 flex gap-1 items-center max-h-fit transition-opacity hover:opacity-85 hover:cursor-pointer";

const variants = {
  primary: "bg-foreground text-background border-2 border-foreground font-medium",
  secondary: "bg-surface text-foreground border-2 border-border",
};

const Button = ({ children, type, href, text, className }: Props) => {
  return (
    <Link href={href} className={cn(baseStyle, variants[type], className)}>
      {children}
      <span>{text}</span>
    </Link>
  );
};

export default Button;
