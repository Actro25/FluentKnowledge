import './active-line.css';

function ActiveLine(props) {
    let {
        line
    } = props;

    return (
        <span
            className="navbar-indicator"
            style={{
                transform: `translateX(${line.x}px)`,
                width: `${line.width}px`,
            }}
        />
    )
}

export default ActiveLine;