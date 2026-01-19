import { cn } from "@/lib/utils";
import { type SVGProps, forwardRef } from "react";

export const Facebook = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement>>(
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
      <title>Facebook</title>
      <path d="M9.7734 0.666504C8.8066 0.666504 7.8794 1.0581 7.19577 1.75516C6.51214 2.45221 6.12808 3.39762 6.12808 4.3834V6.45281H4.17734C4.0794 6.45281 4 6.53376 4 6.63363V9.36605C4 9.46591 4.0794 9.54687 4.17734 9.54687H6.12808V15.1523C6.12808 15.2522 6.20748 15.3332 6.30542 15.3332H8.98522C9.08316 15.3332 9.16256 15.2522 9.16256 15.1523V9.54687H11.1306C11.212 9.54687 11.2829 9.4904 11.3026 9.4099L11.9726 6.67748C12.0006 6.56336 11.9159 6.45281 11.8005 6.45281H9.16256V4.3834C9.16256 4.21821 9.22692 4.05979 9.34147 3.94299C9.45603 3.82619 9.61139 3.76057 9.7734 3.76057H11.8227C11.9206 3.76057 12 3.67961 12 3.57975V0.847326C12 0.747461 11.9206 0.666504 11.8227 0.666504H9.7734Z" />
    </svg>
  )
);

Facebook.displayName = "Facebook";
