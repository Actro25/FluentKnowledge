import { Sparkles, Layers, GraduationCap, User } from 'lucide-react';
import { NavbarButton } from './navbar-button/navbar-button.jsx';
import ActiveLine from './active-line/active-line.jsx';

import './navbar.css';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const BUTTONS_BY_ID = {
    learning: {
        text: 'Learning',
        svgIcon: <GraduationCap />,
        onClick: () => { console.log('Learning button click!'); },
    },
    library: {
        text: 'Library',
        svgIcon: <Layers />,
        onClick: () => { console.log('Library button click!'); },
    },
    assistant: {
        text: 'Assistant',
        svgIcon: <Sparkles />,
        onClick: () => { console.log('Assistant button click!'); },
    },
    profile: {
        text: 'Profile',
        svgIcon: <User />,
        onClick: () => { console.log('Profile button click!'); },
    },
};

function Navbar() {
    const navRef = useRef(null);
    const buttonRefs = useRef({});
    const [activeId, setActiveId] = useState('learning');
    const [activeLine, setActiveLine] = useState({ x: 0, width: 0 });

    const syncLine = () => {
        const buttonEl = buttonRefs.current[activeId];
        const navEl = navRef.current;

        if (!buttonEl || !navEl) return;

        const buttonRect = buttonEl.getBoundingClientRect();
        const navRect = navEl.getBoundingClientRect();

        setActiveLine({
            x: buttonRect.left - navRect.left,
            width: buttonRect.width,
        });
    };

    useLayoutEffect(() => {
        syncLine();
    }, [activeId]);

    useEffect(() => {
        const handleResize = () => syncLine();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [activeId]);

    return (
        <nav ref={navRef} className="navbar font-bold">
            <div className="navbar-wrapper">
                {Object.entries(BUTTONS_BY_ID).map(([id, button]) => (
                    <div
                        key={id}
                        ref={(el) => {
                            if (el) buttonRefs.current[id] = el;
                            else delete buttonRefs.current[id];
                        }}
                    >
                        <NavbarButton
                            svgIcon={button.svgIcon}
                            isActive={activeId === id}
                            onClick={() => {
                                setActiveId(id);
                                button.onClick();
                            }}
                        >
                            {button.text}
                        </NavbarButton>
                    </div>
                ))}
            </div>
            <ActiveLine line={activeLine} />
        </nav>
    );
}

export default Navbar;