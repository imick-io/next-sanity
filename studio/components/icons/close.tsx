import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const Close = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
  ({ className, ...rest }, ref) => (
    <svg
      role="img"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      xmlns="http://www.w3.org/2000/svg"
      stroke="none"
      fill="currentColor"
      className={cn(className)}
      ref={ref}
      {...rest}
    >
      <title>Close</title>
      <path d="M8 6.90909L3.09091 2L2 3.09091L6.90909 8L2 12.9091L3.09091 14L8 9.09091L12.9091 14L14 12.9091L9.09091 8L14 3.09091L12.9091 2L8 6.90909Z" />
    </svg>
  )
);

Close.displayName = "Close";
