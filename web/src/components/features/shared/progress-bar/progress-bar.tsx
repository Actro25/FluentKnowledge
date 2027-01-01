import "./progress-bar.css";
import type { CSSProperties } from "react";

export type ProgressBarProps = {
    percent: number;
    height?: number | string;
    fillColor?: string;
    trackColor?: string;
    className?: string;
    ariaLabel?: string;
};

function clampPercent(value: number): number {
    if (!Number.isFinite(value)) return 0;
    return Math.max(0, Math.min(100, value));
}

function ProgressBar({
                         percent,
                         height,
                         fillColor,
                         trackColor,
                         className = "",
                         ariaLabel = "Progress",
                     }: ProgressBarProps) {
    const safePercent = clampPercent(percent);

    const style = {
        ...(height !== undefined
            ? { "--progress-height": typeof height === "number" ? `${height}px` : height }
            : {}),
        ...(fillColor ? { "--progress-fill": fillColor } : {}),
        ...(trackColor ? { "--progress-track": trackColor } : {}),
    } as CSSProperties;

    return (
        <div
            className={`ui-progress-bar ${className}`.trim()}
            style={style}
            role="progressbar"
            aria-valuenow={Math.round(safePercent)}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={ariaLabel}
        >
            <div
                className="ui-progress-bar__fill"
                style={{ width: `${safePercent}%` }}
            />
        </div>
    );
}

export default ProgressBar;