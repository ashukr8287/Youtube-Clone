import React, { useState, useEffect, useContext } from "react";
import sidebarbtn from "../../assets/New folder/sidebarbtn.svg";
import youtube from "../../assets/New folder/youtube.svg";
import cancel from "../../assets/New folder/cancel.svg";
import searchicon from "../../assets/New folder/searchicon.svg";
import { FaArrowLeftLong } from "react-icons/fa6";
import { SidebarToggle } from "../../Context/SidebarContext";
import { useLocation, useNavigate } from "react-router-dom";

function MobileSearch() {
  let {fullSidebarOpen, setFullSidebarOpen}=useContext(SidebarToggle)
  let location=useLocation()
  const [inpval, setInpval] = useState("");
  const [searchIconToggle, setSearchIconToggle] = useState(false);
  const [mobileToggle, setMobileToggle] = useState(true);
  let navigate=useNavigate()

  useEffect(() => {
    setSearchIconToggle(inpval.length > 0);
  }, [inpval]);

     const handleSearch = () => {
    
    if (inpval.trim() !== "") {
      console.log(inpval)
      navigate(`/results?search_query=${inpval}`);
    }
  };
  const handleKeyDown = (e) => {
  if (e.key === "Enter") {
    handleSearch();
  }
};


  return (
    <>
      {mobileToggle ? (
        <div className="w-full flex items-center justify-between">
          <div className="flex items-center">
            {location.pathname==="/" ? null : (<button className="mr-4 p-2 rounded-full hover:bg-gray-200 transition" onClick={()=> setFullSidebarOpen(!fullSidebarOpen)} >
                    <img src={sidebarbtn} alt="Menu" />
                  </button>)}
            <img src={youtube} alt="YouTube Logo" className="w-24"  onClick={()=>navigate("/")}/>
            </div>
          <button
            onClick={() => setMobileToggle(false)}
            className="p-2 rounded-full hover:bg-gray-200 transition"
          >
            <img src={searchicon} alt="Search" />
          </button>
        </div>
      ) : (
        <div className="w-full flex items-center">
          <div className="flex flex-1 items-center border border-gray-300 rounded-l-full focus-within:border-blue-600 transition">
            {inpval.length>0 ? null : <button
              onClick={()=>{setMobileToggle(true);}}
              className="bg-[#F0F0F0] px-3 py-3 rounded-l-full text-black"
              onKeyDown={handleKeyDown}
            >
              <FaArrowLeftLong />
            </button>}
            <input
              type="text"
              value={inpval}
              onChange={(e) => setInpval(e.target.value)}
              placeholder="Search"
              className="flex-1 py-2 px-2 outline-none bg-transparent pl-4 "
            />
            {searchIconToggle && (
              <button
                onClick={() => setInpval("")}
                className="p-2 rounded-full hover:bg-gray-200 transition"
              >
                <img src={cancel} alt="Cancel" />
              </button>
            )}
          </div>
          <button
            onClick={handleSearch}
            className="bg-[#F0F0F0] hover:bg-gray-200 px-4 py-2 border border-l-0 border-gray-300 rounded-r-full transition"
          >
            <img src={searchicon} alt="Search Icon" />
          </button>
        </div>
      )}
    </>
  );
}

export default MobileSearch;
