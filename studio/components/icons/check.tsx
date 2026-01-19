import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const Check = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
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
      <title>Check</title>

      <g clip-path="url(#clip0_9421_28975)">
        <path
          fill-rule="evenodd"
          clip-rule="evenodd"
          d="M16 3.36996L5.73281 13.9985L0 8.06395L1.3248 6.69252L5.73281 11.2557L14.6752 1.99854L16 3.36996Z"
        />
      </g>
      <defs>
        <clipPath id="clip0_9421_28975">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
);

Check.displayName = "Check";
