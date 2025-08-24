import React from "react";
import LogoSection from "./LogoSection";
import SearchBar from "./SearchBar";
import ActionButtons from "./ActionButtons";
import MobileSearch from "./MobileSearch";

function Navbar() {
  return (
    <>
      <nav className="bg-white text-black w-full shadow-sm fixed top-0 z-50">
        <div className="hidden lg:flex items-center justify-between lg:px-6 md:px-4 py-2 h-[8vh]">
          <LogoSection />
          <SearchBar />
          <ActionButtons />
        </div>

        <div className="w-full flex lg:hidden items-center md:px-6 px-4 py-2 bg-white shadow-sm h-[8vh]">
          <MobileSearch />
        </div>
      </nav>

      <div className="h-[8vh]" />
    </>
  );
}

export default Navbar;
