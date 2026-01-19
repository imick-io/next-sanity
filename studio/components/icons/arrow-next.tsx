import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const ArrowNext = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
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
      <title>Arrow Next</title>
      <path d="M0.5 12.4992L0.5 6.7672L13.5914 6.7672L13.5914 8.23206L2.01747 8.23205L2.01747 12.5L0.5 12.4992ZM8.11233 12.4992L13.2835 7.49925L8.11233 2.5L10.2471 2.5L15.5 7.5L10.2463 12.5L8.11233 12.4992Z" />
    </svg>
  )
);

ArrowNext.displayName = "ArrowNext";
