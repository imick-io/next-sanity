import React, {
  ForwardRefExoticComponent,
  RefAttributes,
  SVGAttributes,
} from "react";
import { ArrowNext } from "./arrow-next";
import { cn } from "@/lib/utils";
import { ArrowBack } from "./arrow-back";
import { ArrowDown } from "./arrow-down";
import { ArrowUp } from "./arrow-up";
import { ChevronDown } from "./chevron-down";
import { ChevronUp } from "./chevron-up";
import { Download } from "./download";
import { Play } from "./play";
import { Close } from "./close";
import { Menu } from "./menu";
import { Check } from "./check";
import { Plus } from "./plus";
import { Minus } from "./minus";
import { Filter } from "./filter";
import { Facebook } from "./facebook";
import { Instagram } from "./instagram";
import { Linkedin } from "./linkedin";
import { X } from "./x";

type ElementAttributes = RefAttributes<SVGSVGElement> &
  SVGAttributes<SVGSVGElement>;

interface IconProps extends ElementAttributes {
  size?: string | number;
  absoluteStrokeWidth?: boolean;
}

export type Icon = ForwardRefExoticComponent<
  Omit<IconProps, "ref"> & RefAttributes<SVGSVGElement>
>;

export const iconComponents = {
  arrowNext: ArrowNext,
  arrowBack: ArrowBack,
  arrowDown: ArrowDown,
  arrowUp: ArrowUp,
  chevronDown: ChevronDown,
  chevronUp: ChevronUp,
  download: Download,
  play: Play,
  close: Close,
  menu: Menu,
  check: Check,
  plus: Plus,
  minus: Minus,
  filter: Filter,
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  x: X,
} as const;

export type IconVariant = keyof typeof iconComponents;

export const iconVariants = Object.keys(iconComponents) as IconVariant[];

interface Props extends IconProps {
  iconVariant?: IconVariant | "none";
}

const IconInner = (
  {
    className,
    iconVariant = "none",
    strokeWidth = 1.8,
    size = 16,
    ...rest
  }: Props,
  ref: React.Ref<SVGSVGElement>
) => {
  if (iconVariant === "none" || !iconComponents[iconVariant]) {
    return null;
  }

  const IconComponent = iconComponents[iconVariant];

  return (
    <IconComponent
      ref={ref}
      className={cn(className)}
      strokeWidth={strokeWidth}
      {...rest}
      width={size}
      height={size}
    />
  );
};

const Icon = React.forwardRef<SVGSVGElement, Props>(IconInner);
Icon.displayName = "Icon";

export default Icon;
