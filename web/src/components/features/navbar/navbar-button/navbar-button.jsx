import './navbar-button.css'

export function NavbarButton(props) {
    let {
        svgIcon,
        isActive,
        onClick,
        children
    } = props;
    return (
        <div className={`navbar-button ${(isActive) ? "active-text" : "not-active-text"}`} onClick={onClick}>
            {svgIcon}
            <span>{children}</span>
        </div>
    )
}

export default NavbarButton;