import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const X = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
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
      <title>X</title>
      <path d="M11.0676 3.23145H12.7032L9.12989 7.18495L13.3337 12.5648H10.0421L7.4641 9.30194L4.51424 12.5648H2.87763L6.69969 8.33606L2.66699 3.23145H6.04208L8.3724 6.2138L11.0676 3.23145ZM10.4936 11.6171H11.3999L5.54961 4.12936H4.57703L10.4936 11.6171Z" />
    </svg>
  )
);

X.displayName = "X";
