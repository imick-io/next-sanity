import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const Download = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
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
      <title>Download</title>
      <g clip-path="url(#clip0_8988_27558)">
        <path d="M8.58734 -0.00146484L8.58735 8.61916L11.7303 5.39142L11.7303 7.47669L8.88199 10.4345L8.8865 10.4392L7.86513 11.4999L4 7.48607L4 5.39142L7.1429 8.62853L7.1429 -0.00146484L8.58734 -0.00146484Z" />
        <path d="M2.44444 14.4998L2.44444 10.7498H1L1 15.9998L15 15.9998V10.7498H13.5556V14.4998L2.44444 14.4998Z" />
      </g>
      <defs>
        <clipPath id="clip0_8988_27558">
          <rect width="16" height="16" fill="white" />
        </clipPath>
      </defs>
    </svg>
  )
);

Download.displayName = "Download";
