import React from "react";
import { Link } from "react-router-dom";
import formatViewCount from "../SmallComponents/formatViewCount";

function HomePageVideoCard({ videoList }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:p-4 min-h-[92vh]">
      {videoList
        .filter((video) => video.type === "video")
        .map((video, index) => (
          <Link
            to={`/watch/${video?.videoId}`}
            key={index}
            className="md:hover:scale-[1.02] transition-transform duration-200"
          >
            <div className="flex flex-col">
              {/* Thumbnail */}
              <div className="w-full">
                <div className="w-full relative">
                  <img
                    src={video?.thumbnail?.[0]?.url || "/fallback-image.png"}
                    alt={video?.title || "Video title"}
                    className="w-full  md:rounded-lg"
                  />
                  <span className="absolute bottom-0 right-0 bg-black opacity-80 rounded-sm px-2 m-1.5 text-[12px] text-white">
                    {video?.lengthText}
                  </span>
                </div>
              </div>

              {/* Title & Channel */}
              <div className="flex mt-3 gap-3 md:px-0 px-3">
                {/* Channel Avatar */}
                <img
                  src={
                    video?.channelThumbnail?.[0]?.url || "/default-avatar.png"
                  }
                  alt={video?.channelTitle || "Logo"}
                  className="w-10 h-10 rounded-full flex-shrink-0"
                />

                {/* Video Info */}
                <div className="flex flex-col ">
                  <span className="font-semibold text-sm line-clamp-2">
                    {video?.title || "Untitled"}
                  </span>
                  <span className="text-xs text-gray-500">
                    {video?.channelTitle || "Unknown Channel"} •{" "}
                    <br className="md:block hidden" />
                    {formatViewCount(video?.viewCount)} views •
                    {video?.publishedTimeText || ""}
                  </span>
                </div>
              </div>
            </div>
          </Link>
        ))}
    </div>
  );
}

export default HomePageVideoCard;
