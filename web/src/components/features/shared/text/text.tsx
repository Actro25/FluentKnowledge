import "./text.css";
import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";

const SIZE_CLASSES = {
    xs: "text--xs",
    sm: "text--sm",
    md: "text--md",
    lg: "text--lg",
    xl: "text--xl",
} as const;

const WEIGHT_CLASSES = {
    regular: "text--regular",
    medium: "text--medium",
    semibold: "text--semibold",
    bold: "text--bold",
} as const;

const TONE_MAP = {
    primary: "var(--text-primary)",
    secondary: "var(--text-secondary)",
    muted: "var(--text-muted)",
    subtle: "var(--text-subtle)",
    inverse: "var(--text-inverse)",
    accent: "var(--text-accent)",
} as const;

type TextSize = keyof typeof SIZE_CLASSES;
type TextWeight = keyof typeof WEIGHT_CLASSES;
type TextTone = keyof typeof TONE_MAP;

type TextProps = {
    children?: ReactNode;
    as?: ElementType;
    size?: TextSize;
    weight?: TextWeight;
    tone?: TextTone;
    color?: string;
    className?: string;
    style?: CSSProperties;
} & Omit<HTMLAttributes<HTMLElement>, "color" | "className" | "style">;

function Text({
                  children,
                  as: Component = "span",
                  size = "md",
                  weight = "regular",
                  tone = "primary",
                  color,
                  className = "",
                  style,
                  ...rest
              }: TextProps) {
    const classes = [
        "ui-text",
        SIZE_CLASSES[size],
        WEIGHT_CLASSES[weight],
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const mergedStyle: CSSProperties = {
        ...style,
        color: color ?? TONE_MAP[tone],
    };

    return (
        <Component {...rest} className={classes} style={mergedStyle}>
            {children}
        </Component>
    );
}

export default Text;