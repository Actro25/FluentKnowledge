import "./text-group.css";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

export type TextGroupDirection = "row" | "column" | "row-reverse" | "column-reverse";

export type TextGroupAlign =
    | "top-left"
    | "top-center"
    | "top-right"
    | "center-left"
    | "center"
    | "center-right"
    | "bottom-left"
    | "bottom-center"
    | "bottom-right";

export type TextGroupJustify =
    | "auto"
    | "start"
    | "center"
    | "end"
    | "between"
    | "around"
    | "evenly";

type TextGroupProps = {
    children?: ReactNode;
    direction?: TextGroupDirection;
    align?: TextGroupAlign;
    justify?: TextGroupJustify;
    stretchChildren?: boolean;
    gap?: number | string;
    wrap?: boolean;
    className?: string;
    style?: CSSProperties;
} & Omit<HTMLAttributes<HTMLDivElement>, "className" | "style">;

function TextGroup({
                       children,
                       direction = "column",
                       align = "top-left",
                       justify = "auto",
                       stretchChildren = false,
                       gap = 4,
                       wrap = false,
                       className = "",
                       style,
                       ...rest
                   }: TextGroupProps) {
    const classes = [
        "ui-text-group",
        `text-group--dir-${direction}`,
        `text-group--align-${align}`,
        justify !== "auto" ? `text-group--justify-${justify}` : "",
        stretchChildren ? "text-group--stretch-children" : "",
        wrap ? "text-group--wrap" : "",
        className,
    ]
        .filter(Boolean)
        .join(" ");

    const mergedStyle: CSSProperties = {
        ...style,
        gap: typeof gap === "number" ? `${gap}px` : gap,
    };

    return (
        <div {...rest} className={classes} style={mergedStyle}>
            {children}
        </div>
    );
}

export default TextGroup;