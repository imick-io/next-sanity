import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const ArrowBack = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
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
      <title>Arrow Back</title>
      <path d="M15.5 11.9992L15.5 6.2672L2.4086 6.2672L2.4086 7.73206L13.9825 7.73205L13.9825 12L15.5 11.9992ZM7.88767 11.9993L2.7165 6.99925L7.88767 2L5.75291 2L0.5 7L5.75367 12L7.88767 11.9993Z" />
    </svg>
  )
);

ArrowBack.displayName = "ArrowBack";
