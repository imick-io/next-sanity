import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const ArrowDown = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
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
      <title>Arrow Down</title>
      <path d="M3.00075 0.5L8.7328 0.5L8.7328 13.5914L7.26794 13.5914L7.26795 2.01747L3 2.01747L3.00075 0.5ZM3.00075 8.11233L8.00075 13.2835L13 8.11233V10.2471L8 15.5L3 10.2463L3.00075 8.11233Z" />
    </svg>
  )
);

ArrowDown.displayName = "ArrowDown";
