import React, { useContext } from "react";
import sidebarbtn from "../../assets/New folder/sidebarbtn.svg";
import youtube from "../../assets/New folder/youtube.svg";
import { SidebarToggle } from "../../Context/SidebarContext";
import { useNavigate } from "react-router-dom";

function LogoSection() {
  let navigate=useNavigate();
  let {bothHandler,homeSidebarOpen,
            setHomeSidebarOpen,
            fullSidebarOpen,
            setFullSidebarOpen,
            }=useContext(SidebarToggle)
  const Handler=()=>{
   location.pathname==="/" || location.search.includes("search_query=") ? setHomeSidebarOpen(!homeSidebarOpen):setFullSidebarOpen(!fullSidebarOpen)
  }
  return (
    <div className="flex items-center w-40">
      <button className="mr-4 p-2 rounded-full hover:bg-gray-200 transition" onClick={Handler}>
        <img src={sidebarbtn} alt="Menu" />
      </button>
      <img src={youtube} alt="YouTube Logo" className="w-24" onClick={()=>navigate("/")} />
    </div>
  );
}

export default LogoSection;
