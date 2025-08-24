import React, { useContext } from "react";
import Navbar from "./Components/Navbar/Navbar";
import MainPage from "./Components/MainPage/MainPage";
import MobileBottomIcons from "./Components/MobileBottomIcons/MobileBottomIcons";
import FullPageSidebar from "./Components/Sidebar/FullPageSidebar";
import { SidebarToggle } from "./Context/SidebarContext";
import { useLocation } from "react-router-dom";

function App() {
  const { fullSidebarOpen } = useContext(SidebarToggle);
  const location = useLocation();

  return (
    <>
      {location.pathname === "/" && window.innerWidth > 1024
        ? null
        : fullSidebarOpen && <FullPageSidebar />}

      <Navbar />
      <MainPage />
      <MobileBottomIcons />
    </>
  );
}

export default App;
