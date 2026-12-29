import LeftSideComponent from "../../shared/left-side/left-side.tsx";
import Text from "../../shared/text/text";
import { Plus } from 'lucide-react'
import ContentTypeButtons from "../../shared/content-type-buttons/content-type-buttons";
import Input from "../../shared/input/input";

import './learning-page.css'
import TextGroup from "../../shared/text-group/text-group.tsx";
import {Material, TypeOfMaterial} from "./material-buttons/material-button/material-button.tsx";
import MaterialButtons from "./material-buttons/material-buttons.tsx";

function LearningPage() {
    let materials: Material[] = [
        {
            title: "Core 100",
            subTitle: "Basic vocabulary * 12 due",
            quantity: 12,
            typeOfMaterial: TypeOfMaterial.Deck,
        },
        {
            title: "Core 200",
            subTitle: "Advanced vocabulary * 28 due",
            quantity: 12,
            typeOfMaterial: TypeOfMaterial.Deck,
        },
        {
            title: "Simple Tenses",
            subTitle: "Basic lessons * 4 due",
            quantity: 4,
            typeOfMaterial: TypeOfMaterial.Course,
        },
        {
            title: "Perfect Simple",
            subTitle: "Advanced lesson",
            quantity: 1,
            typeOfMaterial: TypeOfMaterial.Lesson,
        },
        {
            title: "Core 100",
            subTitle: "Basic vocabulary * 12 due",
            quantity: 12,
            typeOfMaterial: TypeOfMaterial.Deck,
        },
        {
            title: "Core 200",
            subTitle: "Advanced vocabulary * 28 due",
            quantity: 12,
            typeOfMaterial: TypeOfMaterial.Deck,
        },
        {
            title: "Simple Tenses",
            subTitle: "Basic lessons * 4 due",
            quantity: 4,
            typeOfMaterial: TypeOfMaterial.Course,
        },
        {
            title: "Perfect Simple",
            subTitle: "Advanced lesson",
            quantity: 1,
            typeOfMaterial: TypeOfMaterial.Lesson,
        },
        {
            title: "Core 100",
            subTitle: "Basic vocabulary * 12 due",
            quantity: 12,
            typeOfMaterial: TypeOfMaterial.Deck,
        },
        {
            title: "Core 200",
            subTitle: "Advanced vocabulary * 28 due",
            quantity: 12,
            typeOfMaterial: TypeOfMaterial.Deck,
        },
        {
            title: "Simple Tenses",
            subTitle: "Basic lessons * 4 due",
            quantity: 4,
            typeOfMaterial: TypeOfMaterial.Course,
        },
        {
            title: "Perfect Simple",
            subTitle: "Advanced lesson",
            quantity: 1,
            typeOfMaterial: TypeOfMaterial.Lesson,
        },

    ];

    return (
        <div className="learning-page-content">
            <LeftSideComponent>
                <div className="learning-page-header">
                    <Text size="lg" weight="bold">Material</Text>
                    <button type="button" className="new-button">
                        <Plus size={16} aria-hidden="true" color="var(--text-primary)" />
                        <Text size="xs" weight="bold">New</Text>
                    </button>
                </div>

                <div className="learning-page-filters">
                    <ContentTypeButtons/>
                    <Input placeholder="Search materials..."  />
                </div>

                <div className="learning-page-materials">
                    <TextGroup direction="row" align="center-left" justify="between">
                        <Text size="sm" weight="medium" tone="muted">
                            YOUR MATERIALS
                        </Text>
                        <Text size="sm" weight="medium" tone="muted">
                            {materials.length} ITEMS
                        </Text>
                    </TextGroup>
                    <MaterialButtons materials={materials} />
                </div>
            </LeftSideComponent>
        </div>
    )
}

export default LearningPage;