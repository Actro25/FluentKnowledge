import './progress-block.css'
import Text from "../../../shared/text/text.tsx";
import FlexBox from "../../../shared/flex-box/flex-box.tsx";
import { CircleDashed } from 'lucide-react';
import ProgressSection, {ProgressSectionProps} from "./progress-section/progress-section.tsx";

function ProgressBlock() {
    let infromation = [
        {
            have: 248,
            need: 420,
            title: "Words learned",
        },
        {
            have: 6,
            need: 10,
            title: "Lessons learned",
        },
    ];

    return (
        <div className="progress-block">
            <FlexBox align="center" direction="column" gap={25}>
                <FlexBox align="center" justify="between">
                    <Text size="lg" weight="medium" tone="primary">Learning Material</Text>
                    <CircleDashed color="var(--text-accent)"/>
                </FlexBox>
                <FlexBox align="center-left" direction="column" gap={15}>
                    {infromation.map((item, i) => (
                        <ProgressSection key={i} have={item.have} need={item.need}>
                            {item.title}
                        </ProgressSection>
                    ))}
                </FlexBox>
            </FlexBox>
        </div>
    )
}

export default ProgressBlock;