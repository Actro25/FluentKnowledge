import "./progress-section.css";
import Text from "../../../../shared/text/text.tsx";
import TextGroup from "../../../../shared/text-group/text-group.tsx";
import ProgressBar from "../../../../shared/progress-bar/progress-bar.tsx";
import type { ReactNode } from "react";
import FlexBox from "../../../../shared/flex-box/flex-box.tsx";

export type ProgressSectionProps = {
    have: number;
    need: number;
    children: ReactNode;
};

function ProgressSection(props: ProgressSectionProps) {
    const { have, need, children } = props;
    const rawPercent = need > 0 ? (have / need) * 100 : 0;
    const percent = Math.max(0, Math.min(100, rawPercent));

    return (
        <FlexBox direction="column" align="center-left" gap={10}>
            <TextGroup align="center-left" gap={6}>
                <Text size="sm" weight="medium" tone="secondary">
                    {children}
                </Text>
                <TextGroup align="center-left" direction="row" justify="between">
                    <TextGroup align="center-left" direction="row" gap={5}>
                        <Text size="lg" weight="medium" tone="primary">
                            {have}
                        </Text>
                        <Text size="sm" weight="medium" tone="muted">
                            /
                        </Text>
                        <Text size="sm" weight="medium" tone="muted">
                            {need}
                        </Text>
                    </TextGroup>
                    <Text size="sm" weight="medium" tone="accent">
                        {Math.round(percent)}%
                    </Text>
                </TextGroup>
            </TextGroup>

            <ProgressBar percent={percent} />
        </FlexBox>
    );
}

export default ProgressSection;