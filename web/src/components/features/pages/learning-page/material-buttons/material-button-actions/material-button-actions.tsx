import {GitBranch, List, Pencil, PlayCircle} from "lucide-react";
import './material-button-actions.css'
import {ReactNode} from "react";
import {TypeOfMaterial} from "../../types/material.types.ts";

type MaterialActionId = "words" | "edit" | "graph" | "start";

const MATERIAL_ACTIONS: Record<TypeOfMaterial, MaterialActionId[]> = {
    [TypeOfMaterial.Deck]: ["words", "edit", "graph", "start"],
    [TypeOfMaterial.Course]: ["edit", "graph", "start"],
    [TypeOfMaterial.Lesson]: ["words", "start"],
};

const MATERIAL_ACTUAL_ACTIONS: Record<MaterialActionId, () => void> = {
    "words": () => console.log('words'),
    "edit": () => console.log('editing'),
    "graph": () => console.log("graph"),
    "start": () => console.log('start'),
};

type MaterialButtonActionsProps = {
    typeOfMaterialButton: TypeOfMaterial;
};

function MaterialButtonActions(props: MaterialButtonActionsProps) {
    let { typeOfMaterialButton } = props;

    const actionIds = MATERIAL_ACTIONS[typeOfMaterialButton];

    return (
        <div className="material-actions-grid">
            {actionIds.map((actionId) => (
                <button
                    type="button"
                    className={`material-action-btn ${actionId === "start" ? "is-primary" : ""}`}
                    onClick={MATERIAL_ACTUAL_ACTIONS[actionId]}
                >
                    {getButtonElements(actionId)}
                </button>
            ))}
        </div>
    );
}

function getButtonElements(type: MaterialActionId): ReactNode {
    switch (type) {
        case "words":
            return (<>
                <List size={15} aria-hidden="true" />
                <span>Words</span>
            </>);
        case "edit":
            return (<>
                <Pencil size={15} aria-hidden="true" />
                <span>Edit</span>
            </>);
        case "graph":
            return (<>
                <GitBranch size={15} aria-hidden="true" />
                <span>Graph</span>
            </>);
        case "start":
            return (<>
                <PlayCircle size={15} aria-hidden="true" />
                <span>Start learning</span>
            </>);
        default: {
            throw new Error(`Unhandled role: ${type}`);
        }
    }
}

export default MaterialButtonActions;