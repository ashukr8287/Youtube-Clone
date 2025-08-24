import React, { useState, useEffect } from "react";
import mic from "../../assets/New folder/mic.svg";
import cancel from "../../assets/New folder/cancel.svg";
import searchicon from "../../assets/New folder/searchicon.svg";
import { useNavigate, useNavigation } from "react-router-dom";

function SearchBar() {
  const [inpval, setInpval] = useState("");
  const [searchIconToggle, setSearchIconToggle] = useState(false);
  const navigate = useNavigate();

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
    <div className="w-[45%] flex items-center">
      <div className="flex flex-1 items-center border border-gray-300 rounded-l-full focus-within:border-blue-600 transition">
        {searchIconToggle && (
          <span className="bg-[#F0F0F0] px-3 py-2 rounded-l-full">
            <img src={searchicon} alt="Search" />
          </span>
        )}
        <input
          type="text"
          value={inpval}
          onChange={(e) => setInpval(e.target.value)}
          placeholder="Search"
          className="flex-1 py-2 px-4 outline-none bg-transparent"
          onKeyDown={handleKeyDown}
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

      <span className="ml-4 p-2 rounded-full bg-gray-200 hover:bg-gray-300 transition">
        <img src={mic} alt="Mic" />
      </span>
    </div>
  );
}

export default SearchBar;
