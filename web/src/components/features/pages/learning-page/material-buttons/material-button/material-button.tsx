import './material-button.css'
import TextGroup from "../../../../shared/text-group/text-group";
import Text from "../../../../shared/text/text"
import { BookOpen } from 'lucide-react';
import { ChevronDown } from 'lucide-react';

type MaterialButtonProps = {
    material: Material
};

export enum TypeOfMaterial {
    Deck,
    Lesson,
    Course,
}

export type Material = {
    title: string,
    subTitle: string,
    quantity: number,
    typeOfMaterial: TypeOfMaterial,
};

function MaterialButton(props: MaterialButtonProps) {
    let { material } = props;

    return (
        <div className="material-button">
            <div className="material-icon-wrapper">
                <BookOpen color="var(--accent-additional-div-border)"/>
            </div>
            <div className="material-content-wrapper">
                <TextGroup direction="column" align="top-left" gap={4} >
                    <Text size="md" weight="bold">{material.title}</Text>
                    <Text size="sm" tone="muted">{material.subTitle}</Text>
                </TextGroup>
            </div>
            <div className="material-quantity-wrapper">
                {material.quantity}
            </div>
            <ChevronDown color="var(--text-primary)"/>
        </div>
    );
}

export default MaterialButton;