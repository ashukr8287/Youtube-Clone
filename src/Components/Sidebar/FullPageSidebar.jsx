import React, { useContext, useEffect } from "react";
import youtube from "../../assets/New folder/youtube.svg";
import { sidebarSections } from "./sidebarData";
import { SidebarToggle } from "../../Context/SidebarContext";
import { useLocation, useNavigate } from "react-router-dom";

function FullPageSidebar() {
  let location=useLocation()
  let navigate=useNavigate();
  let { setFullSidebarOpen, fullSidebarOpen } = useContext(SidebarToggle);
  // useEffect(()=>{
  //   setFullSidebarOpen(false)
  // },[location])
  return (
    <div className="flex lg:flex fixed z-500 w-full">
      <div className="h-screen flex flex-col justify-between md:w-90 w-64 shadow-sm bg-white">
        {/* Top: YouTube logo */}
        <div>
          <span className="flex items-center gap-3 py-2 px-4 mt-3 hover:bg-gray-200 rounded-lg cursor-pointer">
            <img src={youtube} alt="YouTube" className="h-5" onClick={()=>navigate("/")} />
          </span>

          {/* First 2 sections only */}
          <div>
            {sidebarSections.slice(0, 2).map((section, idx) => (
              <div key={idx}>
                {section.items.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-3 py-2 px-4 my-1 hover:bg-gray-200 rounded-lg cursor-pointer"
                    >
                      <Icon className="text-xl" />
                      <span>{item.name}</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom legal text */}
        <span className="text-[10px] px-4 py-2 my-1 cursor-pointer text-gray-500 hover:underline">
          Privacy Policy • Terms of Service
        </span>
      </div>

      {/* Overlay */}
      <button
        className="flex-1 text-red-600 h-screen bg-black opacity-25"
        onClick={() => setFullSidebarOpen(!fullSidebarOpen)}
      ></button>
    </div>
  );
}

export default FullPageSidebar;
