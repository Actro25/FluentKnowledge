import './navbar-button.css'

export function NavbarButton(props) {
    let {
        svgIcon,
        isActive,
        onClick,
        children
    } = props;
    return (
        <button className={`navbar-button ${(isActive) ? "active-text" : "not-active-text"}`} onClick={onClick}>
            {svgIcon}
            <span>{children}</span>
        </button>
    )
}

export default NavbarButton;