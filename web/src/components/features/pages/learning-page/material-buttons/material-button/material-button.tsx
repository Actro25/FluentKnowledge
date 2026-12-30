import './material-button.css'
import TextGroup from "../../../../shared/text-group/text-group";
import Text from "../../../../shared/text/text"
import {BookOpen, GitBranch, List, Pencil, PlayCircle} from 'lucide-react';
import { ChevronDown } from 'lucide-react';
import {useState} from "react";
import MaterialButtonActions from "../material-button-actions/material-button-actions.tsx";
import {Material} from "../../types/material.types.ts";

type MaterialButtonProps = {
    material: Material,
};

function MaterialButton(props: MaterialButtonProps) {
    let { material } = props;

    const [isOpen, setIsOpen] = useState(false);
    const progress = Math.max(0, Math.min(100, material.progress ?? 68));

    return (
        <div className={`material-card ${isOpen ? "is-open" : ""}`}>
            <button
                type="button"
                className="material-button"
                aria-expanded={isOpen}
                onClick={() => setIsOpen((prev) => !prev)}
            >
                <div className="material-icon-wrapper">
                    <BookOpen size={18} className="material-icon" aria-hidden="true" />
                </div>

                <div className="material-content-wrapper">
                    <TextGroup direction="column" align="top-left" gap={2}>
                        <Text size="md" weight="bold">
                            {material.title}
                        </Text>
                        <Text size="sm" tone="muted">
                            {material.subTitle}
                        </Text>
                    </TextGroup>
                </div>

                <div className="material-quantity-wrapper">{material.quantity}</div>

                <ChevronDown
                    size={18}
                    className={`material-chevron ${isOpen ? "is-rotated" : ""}`}
                    aria-hidden="true"
                />
            </button>

            <div className="material-drawer">
                <div className="material-drawer-inner">
                    <div className="material-divider" />

                    <div className="material-progress-block">
                        <TextGroup direction="row" align="center-left" justify="between">
                            <Text size="xs" tone="secondary">
                                Progress
                            </Text>
                            <Text size="xs" weight="medium">
                                {progress}%
                            </Text>
                        </TextGroup>

                        <div className="material-progress-track">
                            <div
                                className="material-progress-fill"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                    </div>

                    <MaterialButtonActions typeOfMaterialButton={material.typeOfMaterial}/>
                </div>
            </div>
        </div>
    );
}

export default MaterialButton;