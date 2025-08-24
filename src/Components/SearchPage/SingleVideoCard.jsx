import React from "react";
import { Link } from "react-router-dom";
import formatViewCount from "../SmallComponents/formatViewCount";

function SingleVideoCard({ videos }) {

  return (
    <div>
      {videos
        ?.filter((video) => video.type === "video")
        .map((video, idx) => (
          <Link key={idx} to={`/watch/${video.videoId}`}>
            <div>
              {/* Desktop View */}
              <div className="md:flex hidden bg--600 my-1 p-2 rounded-sm gap-3 hover:bg-gray-200">
                <div className="w-[400px] bg-gray-500 rounded-sm overflow-hidden">
                  <img
                    src={video?.thumbnail?.[1]?.url || video?.thumbnail?.[0]?.url || "placeholder.jpg"}
                    alt={video?.title || "No title"}
                    className="w-full h-[250px] object-cover rounded-sm"
                  />
                </div>

                <div>
                  <div className="flex items-center text-lg">
                    <span>{video?.title || "No title"}</span>
                  </div>
                  <div className="flex gap-2 items-center text-sm my-1">
                    <span>{video?.publishedTimeText || "Unknown time"}</span>
                    <span>{formatViewCount(video?.viewCount)} views •</span>
                  </div>
                  <span className="text-[12px] text-gray-500 flex items-center gap-2 my-2 ">
                    <img
                      src={video?.channelThumbnail?.[0]?.url || video?.thumbnail?.[0]?.url || "placeholder.jpg"}
                      alt={video?.channelTitle || "Channel logo"}
                      className="w-8 h-8 bg-gray-300 rounded-full object-cover"
                    />
                    {video?.channelTitle || "Unknown channel"}
                  </span>
                  <div className="text-[12px] text-gray-700 my-4">
                    {video?.description
                      ? video.description.length > 120
                        ? `${video.description.slice(0, 120)}...`
                        : video.description
                      : null}
                  </div>
                </div>
              </div>

              {/* Mobile View */}
              <div className="md:hidden block my-1 pt-2 ">
                <div className="w-full">
                  <img
                    src={video?.thumbnail?.[0]?.url || video?.thumbnail?.[1]?.url || "placeholder.jpg"}
                    alt={video?.title || "No title"}
                    className="w-full"
                  />
                </div>
                <div className="flex gap-2 items-center py-2">
                  <div>
                    <img
                      src={video?.channelThumbnail?.[0]?.url || video?.thumbnail?.[0]?.url || video?.thumbnail?.[1]?.url}
                      alt={video?.channelTitle || "Channel logo"}
                      className="rounded-full h-12 w-12 mx-2"
                    />
                  </div>
                  <div>
                    <span className="text-sm font-semibold ">
                      {video?.title
                        ? video.title.length > 40
                          ? `${video.title.slice(0, 40)}...`
                          : video.title
                        : "No title"}
                    </span>

                    <div className="flex gap-2 items-center text-sm">
                      <span className="text-[12px] text-gray-500 block">
                        {video?.channelTitle || "Unknown channel"}
                      </span>
                      <span>{video?.publishedTimeText || "Unknown time"}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))}
    </div>
  );
}

export default SingleVideoCard;
