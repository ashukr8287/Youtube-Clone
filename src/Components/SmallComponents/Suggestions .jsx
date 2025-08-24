import React, { useContext, useState } from "react";
import { BiCompass } from "react-icons/bi";
import { SidebarToggle } from "../../Context/SidebarContext";
import { AuthContext } from "../../Context/ContextApi";

function Suggestions() {
  const {homeApiData,sethomeApiData} =useContext(AuthContext)
  let { fullSidebarOpen, setFullSidebarOpen } = useContext(SidebarToggle);
  let [toggleIndex, setToggleIndex] = useState("All");

  let handler = (item) => {
    sethomeApiData(item)
    if (item === toggleIndex) {
      setToggleIndex(toggleIndex);
    } else {
      setToggleIndex(item);
    }
  };

  const suggestions = [
    "All",
    "Web Development",
    "Computer Programming",
    "Podcasts",
    "Live",
    "Recruitment",
    "Colleges",
    "Accounting",
    "Gadgets",
    "Recently Uploaded",
    "Watched",
    "New to You",
    "Technology",
    "Finance",
    "Travel",
    "Health",
    "Education",
    "Sports",
    "Music",
    "Gaming",
  ];

  return (
    <div
      id="suggestionScrollbarflex"
      className="overflow-x-auto gap-3 p-2 lg:shadow-none shadow-sm flex"
    >
      <span
        className="xl:hidden text-2xl flex items-center justify-center px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg"
        onClick={() => setFullSidebarOpen(!fullSidebarOpen)}
      >
        <BiCompass />
      </span>

      {suggestions.map((item, index) => (
        <button
          key={index}
          onClick={() => handler(item)}
          className={`text-sm flex items-center justify-center px-4 py-1.5 rounded-lg whitespace-nowrap transition 
            ${toggleIndex === item ? "bg-gray-400 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export default Suggestions;
