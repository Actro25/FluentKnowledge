import Text from "../../../shared/text/text";
import './content-type-button.css'

function ContentTypeButton({ isActive, onClick, children }) {
    return (
        <button
            type="button"
            aria-pressed={isActive}
            className={`content-type-button ${isActive ? "active" : "not-active"}`.trim()}
            onClick={onClick}
        >
            <Text
                size="sm"
                weight="bold"
                color={isActive ? "var(--text-inverse)" : "var(--text-muted)"}
            >
                {children}
            </Text>
        </button>
    );
}

export default ContentTypeButton;