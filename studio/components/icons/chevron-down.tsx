import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const ChevronDown = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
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
      <title>Chevron Down</title>
      <path d="M3.5 6L8 10L12.5 6L3.5 6Z" />
    </svg>
  )
);

ChevronDown.displayName = "ChevronDown";
