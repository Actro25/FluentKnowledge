import { useState } from "react";
import { OverlayScrollbarsComponent } from "overlayscrollbars-react";
import ContentTypeButton from "./content-type-button/content-type-button.tsx";

import "./content-type-buttons.css";
import "overlayscrollbars/overlayscrollbars.css";

const CONTENT_TYPE_BUTTONS = {
    all: {
        text: "All",
        onClick: () => { console.log("All button click!"); },
    },
    decks: {
        text: "Decks",
        onClick: () => { console.log("Decks button click!"); },
    },
    courses: {
        text: "Courses",
        onClick: () => { console.log("Courses button click!"); },
    },
    lessons: {
        text: "Lessons",
        onClick: () => { console.log("Lessons button click!"); },
    },
};

function ContentTypeButtons() {
    const [activeId, setActiveId] = useState("all");

    return (
        <OverlayScrollbarsComponent
            className="materials-scroll"
            defer={true}
            options={{
                overflow: {
                    x: "scroll",
                    y: "hidden",
                },
                scrollbars: {
                    theme: "os-theme-light",
                    autoHide: "leave",
                    autoHideDelay: 500,
                },
            }}
        >
            <div className="content-type-filters">
                {Object.entries(CONTENT_TYPE_BUTTONS).map(([id, value]) => (
                    <ContentTypeButton
                        key={id}
                        isActive={id === activeId}
                        onClick={() => {
                            setActiveId(id);
                            value.onClick();
                        }}
                    >
                        {value.text}
                    </ContentTypeButton>
                ))}
            </div>
        </OverlayScrollbarsComponent>
    );
}

export default ContentTypeButtons;