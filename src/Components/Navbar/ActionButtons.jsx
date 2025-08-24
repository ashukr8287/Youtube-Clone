import React from "react";
import { CgProfile } from "react-icons/cg";
import plus from "../../assets/New folder/plus.svg";
import bell from "../../assets/New folder/bell.svg";

function ActionButtons() {
  return (
    <div className="flex items-center space-x-3 text-2xl">
      <button className="px-3 py-1 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center text-sm transition">
        <img src={plus} alt="Create" className="mr-2" />
        <span className="mb-1">Create</span>
      </button>
      <button className="p-2 rounded-full hover:bg-gray-200 transition">
        <img src={bell} alt="Notifications" />
      </button>
      <button className="p-2 rounded-full  hover:bg-gray-200 transition">
        <CgProfile className="text-gray-800"/>
      </button>
    </div>
  );
}

export default ActionButtons;
