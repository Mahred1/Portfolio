import StackIcon from "./StackIcon";
import { cn } from "../lib/utils";

type Props = {
  children: string;
  className?: string;
};

const StackTag = ({ children, className }: Props) => {
  return (
    <div
      className={cn(
        "flex items-center gap-2 border-2 border-border bg-surface px-2 py-1 font-mono text-xs",
        className,
      )}
    >
      <StackIcon name={children} />
      {children}
    </div>
  );
};

export default StackTag;
