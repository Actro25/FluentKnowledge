import "./flex-box.css";
import type { CSSProperties, HTMLAttributes, ReactNode } from "react";

export type FlexBoxDirection = "row" | "column" | "row-reverse" | "column-reverse";

export type FlexBoxAlign =
    | "top-left"
    | "top-center"
    | "top-right"
    | "center-left"
    | "center"
    | "center-right"
    | "bottom-left"
    | "bottom-center"
    | "bottom-right";

export type FlexBoxJustify =
    | "auto"
    | "start"
    | "center"
    | "end"
    | "between"
    | "around"
    | "evenly";

export type FlexBoxProps = {
    children?: ReactNode;
    direction?: FlexBoxDirection;
    align?: FlexBoxAlign;
    justify?: FlexBoxJustify;
    stretchChildren?: boolean;
    gap?: number | string;
    wrap?: boolean;
    className?: string;
    style?: CSSProperties;
} & Omit<HTMLAttributes<HTMLDivElement>, "className" | "style">;

function FlexBox({
                     children,
                     direction = "row",
                     align = "center-left",
                     justify = "auto",
                     stretchChildren = false,
                     gap = 0,
                     wrap = false,
                     className = "",
                     style,
                     ...rest
                 }: FlexBoxProps) {
    const classes = [
        "ui-flex-box",
        `flex-box--dir-${direction}`,
        `flex-box--align-${align}`,
        justify !== "auto" ? `flex-box--justify-${justify}` : "",
        stretchChildren ? "flex-box--stretch-children" : "",
        wrap ? "flex-box--wrap" : "",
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

export default FlexBox;