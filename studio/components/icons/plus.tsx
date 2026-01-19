import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const Plus = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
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
      <title>Plus</title>

      <g clip-path="url(#clip0_9421_29099)">
        <path d="M7.1 8.90001L7.1 16H8.9V8.90001H16V7.10001L8.9 7.10001L8.9 0L7.1 7.86806e-08L7.1 7.10001L0 7.10001L0 8.90001L7.1 8.90001Z" />
      </g>
      <defs>
        <clipPath id="clip0_9421_29099">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
);

Plus.displayName = "Plus";
