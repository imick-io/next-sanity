import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const ArrowUp = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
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
      <title>Arrow Up</title>
      <path d="M3.00075 15.5L8.7328 15.5L8.7328 2.4086L7.26794 2.4086L7.26795 13.9825L3 13.9825L3.00075 15.5ZM3.00075 7.88767L8.00075 2.7165L13 7.88767L13 5.75291L8 0.5L3 5.75367L3.00075 7.88767Z" />
    </svg>
  )
);

ArrowUp.displayName = "ArrowUp";
