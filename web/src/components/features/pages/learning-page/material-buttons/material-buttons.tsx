import './materisl-buttons.css'
import {OverlayScrollbarsComponent} from "overlayscrollbars-react";
import MaterialButton from "./material-button/material-button"
import {Material} from "../types/material.types.ts";

type MaterialButtonsProps = {
    materials: Material[];
}

function MaterialButtons(props: MaterialButtonsProps) {
    let { materials } = props;

    return (
        <OverlayScrollbarsComponent
            className="material-buttons-scroll"
            defer={true}
            options={{
                overflow: {
                    x: "hidden",
                    y: "scroll",
                },
                scrollbars: {
                    theme: "os-theme-light",
                    autoHide: "never",
                    autoHideDelay: 500,
                },
            }}
        >
            <div className="material-buttons">
                {materials.map((material, i) => (
                    <MaterialButton key={`${material.title}-${i}`} material={material} />
                ))}
            </div>
        </OverlayScrollbarsComponent>
    );
}

export default MaterialButtons;