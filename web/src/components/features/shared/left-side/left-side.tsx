import './left-side.css'
import {ReactNode} from "react";

type LeftSideComponentProps = {
    children: ReactNode
};

function LeftSideComponent(props: LeftSideComponentProps) {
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