import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const Filter = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
  ({ className, ...rest }, ref) => (
    <svg
      role="img"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      xmlns="http://www.w3.org/2000/svg"
      stroke="none"
      fill="currentColor"
      className={cn(className)}
      ref={ref}
      {...rest}
    >
      <title>Filter</title>
      <g clip-path="url(#clip0_9566_37213)">
        <path
          d="M23 16L16.8889 16H1M16.8889 18.5V13.5M10.7778 8.5L23 8.5M1 8.5L9.55556 8.5M9.55556 11L9.55556 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
          strokeLinejoin="round"
        />
      </g>
      <defs>
        <clipPath id="clip0_9566_37213">
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
);

Filter.displayName = "Filter";
