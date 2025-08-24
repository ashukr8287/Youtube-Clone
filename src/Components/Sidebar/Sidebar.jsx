import React, { useContext } from "react";
import { sidebarSections } from "./sidebarData";
import FullPageSidebar from "./FullPageSidebar";
import { SidebarToggle } from "../../Context/SidebarContext";

function Sidebar() {
  let {homeSidebarOpen,setHomeSidebarOpen}=useContext(SidebarToggle)
  const sidebarWidth = homeSidebarOpen ? "18%" : "6%";
  return (
    
     <>
      <div id="sidebarscroll" className={`lg:block hidden fixed shadow-sm h-[92vh] overflow-y-auto`} style={{width:sidebarWidth,swillChange: "transform"}}>
      {homeSidebarOpen ? (
        <div className="lg:px-6 md:px-4 py-2">
          {sidebarSections.map((section, id) => (
            <div key={id}>
              {section.sectionName && <h4>{section.sectionName}</h4>}
              {section.items.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="flex items-center gap-3 py-2 px-2.5 my-1 hover:bg-gray-200 rounded-lg cursor-pointer"
                  >
                    <Icon className="text-xl" />
                    <span>{item.name}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      ) : (
        <div>
          {sidebarSections[0]?.items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center px-2 py-4 m-2 my-4 rounded-xl hover:bg-gray-200"
              >
                <Icon className="text-2xl" />
                <span className="text-[10px] mt-2">{item.name}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
    <div style={{width:sidebarWidth}} className="bg-transparent lg:block hidden"></div>
    </>

  );
}

export default Sidebar;
