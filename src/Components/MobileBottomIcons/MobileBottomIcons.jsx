import React from "react";
import Home from "../../assets/New folder/Home.svg";
import sorts from "../../assets/New folder/sorts.svg";
import subscriptions from "../../assets/New folder/subscriptions.svg";
import { CgProfile } from "react-icons/cg";
import { useNavigate } from "react-router-dom";
function MobileBottomIcons() {
  let navigate=useNavigate();
  return (
    <>
      <div className="flex lg:hidden items-center justify-between md:px-8 px-6 py-2 w-full bg-white fixed bottom-0 shadow-sm">
        <button className="text-center text-xs" onClick={()=>navigate("/")}>
          <img src={Home} alt="home" className="mx-auto" />
          Home
        </button>
        <button className="text-center text-xs">
          <img src={sorts} alt="sorts" className="mx-auto" />
          Sorts
        </button>
        <button className="text-center text-xs">
          <img src={subscriptions} alt="subscriptions" className="mx-auto" />
          Subscriptions
        </button>
        <button className="text-center text-xs">
          <CgProfile className="mx-auto text-2xl font-extralight" />
          You
        </button>
      </div>
      <div className="md:px-6 px-4 py-8 w-full bg-transparent lg:hidden"></div>
    </>
  );
}

export default MobileBottomIcons;
