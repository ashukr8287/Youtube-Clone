import React, { createContext, useState } from 'react';

// Context ka naam alag rakha
export const SidebarToggle = createContext();

function SidebarContext({ children }) {
    const [homeSidebarOpen, setHomeSidebarOpen] = useState(true);
    const [fullSidebarOpen, setFullSidebarOpen] = useState(false);

    const bothHandler = () => {
        setFullSidebarOpen(!fullSidebarOpen);
        setHomeSidebarOpen(!homeSidebarOpen);
    };

    return (
        <SidebarToggle.Provider value={{
            homeSidebarOpen,
            setHomeSidebarOpen,
            fullSidebarOpen,
            setFullSidebarOpen,
            bothHandler
        }}>
            {children}
        </SidebarToggle.Provider>
    );
}

export default SidebarContext;
