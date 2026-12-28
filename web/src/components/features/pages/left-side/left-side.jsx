import './lest-side.css'

function LeftSideComponent(props) {
    let { children } = props;
    return (
        <>
            <div className="left-side-div">
                {children}
            </div>
        </>
    )
}

export default LeftSideComponent;