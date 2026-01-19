import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const Menu = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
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
      <title>Menu</title>

      <g clip-path="url(#clip0_9421_28952)">
        <path d="M0 3L16 3V4.66667L0 4.66667L0 3Z" />
        <path d="M0 7.16667L16 7.16667L16 8.83333L0 8.83333L0 7.16667Z" />
        <path d="M16 11.3333L0 11.3333L0 13L16 13V11.3333Z" />
      </g>
      <defs>
        <clipPath id="clip0_9421_28952">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
);

Menu.displayName = "Menu";
