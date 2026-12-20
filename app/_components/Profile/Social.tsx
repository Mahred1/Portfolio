import { cn } from "@/app/lib/utils";
import Link from "next/link";
import { ReactNode } from "react";

const Social = ({ href, className, children }: { href: string; className?: string; children: ReactNode }) => {
  return (
    <Link
      className={cn("border-border border-2 p-1 hover:bg-secondary hover:text-accent transition-colors", className)}
      target="_blank"
      rel="noopener noreferrer"
      href={href}
    >
      {children}
    </Link>
  );
};

export default Social;
