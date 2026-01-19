import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const Minus = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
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
      <title>Minus</title>

      <g clip-path="url(#clip0_9421_29113)">
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M0 7L16 7V9L0 9L0 7Z"
        />
      </g>
      <defs>
        <clipPath id="clip0_9421_29113">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
);

Minus.displayName = "Minus";
