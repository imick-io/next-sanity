import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const Play = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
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
      <title>Play</title>
      <path d="M3.83887 14L13.5889 8L3.83887 2L3.83887 14Z" />
    </svg>
  )
);

Play.displayName = "Play";
