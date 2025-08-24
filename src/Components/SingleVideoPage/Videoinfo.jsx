import React from "react";
import formatViewCount from "../SmallComponents/formatViewCount";
import {
  AiOutlineLike,
  AiOutlineDownload,
  AiOutlineShareAlt,
  AiOutlineBell,
} from "react-icons/ai";
import VideoDescription from "./VideoDescription";

function Videoinfo({ video }) {
  return (
    <div className="w-full bg--500 px-2">
      {/* Video Info */}
      <div className="mb-2">
        <div className="py-2">
          <p className="sm:text-lg text-base font-semibold">{video.title}</p>
        </div>

        <div className=" sm:flex block bg--500 items-center justify-between my-1">
          <div className="flex gap-5 items-center justify-between  sm:m-0 mb-3 ">
            <div className="flex items-center gap-3 text-sm">
              <div className="h-8 w-8 bg-gray-200 rounded-full shrink-0"></div>
              <div>
                <span className=" font-semibold">{video.channelTitle}</span>
                <br />
                <span className="text-[12px]">{formatViewCount(video.viewCount)} subscribers</span>
              </div>
            </div>

            <div>
              <button className="bg-black hover:opacity-70 text-white flex items-center gap-2 sm:px-4 px-2.5 sm:py-2 py-1.5 sm:text-base text-sm rounded-full">
                Subscribe <AiOutlineBell size={18} />
              </button>
            </div>
          </div>

          {/* Right: Buttons */}
          <div className="">
            <div className="sm:flex hidden items-center sm:justify-center  bg--200 rounded-full space-x-4 text-sm ">
            <button className="flex items-center rounded-full px-4 py-2 bg-gray-200 gap-2">
              <AiOutlineLike size={18} /> {formatViewCount(video.likeCount)}
            </button>
            <button className="flex items-center rounded-full px-4 py-2 bg-gray-200 gap-2">
              <AiOutlineShareAlt size={18} /> Share
            </button>
            <button className="flex items-center rounded-full px-4 py-2 bg-gray-200 gap-2">
              {" "}
              <AiOutlineDownload size={18} /> Download
            </button>
          </div>

          <div className="sm:hidden flex items-center sm:justify-center  bg--200 bg--500  text-sm font-semibold ">
            <button className="flex items-center  px-4 gap-2 py-2 rounded-l-sm bg-gray-200 hover:bg-gray-300 cursor-pointer">
              <AiOutlineLike size={18} /> {formatViewCount(video.likeCount)}
            </button>
            <button className="flex items-center  px-4 py-2 bg-gray-200 gap-2 hover:bg-gray-300 cursor-pointer">
              <AiOutlineShareAlt size={18} /> Share
            </button>
            <button className="flex items-center  px-4 py-2 bg-gray-200 gap-2 rounded-r-sm hover:bg-gray-300 cursor-pointer">
              {" "}
              <AiOutlineDownload size={18} /> Download
            </button>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Videoinfo;
