import React from "react";
import { Link } from "react-router-dom";

function RelatedVideoCard({ videoData }) {

  return (
    <div>
      {videoData?.data?.length > 0 ? (
        videoData.data.map((video, idx) => (
          <Link key={video?.id || idx} to={`/watch/${video.videoId || idx}`}>
            <div>
              <div className="lg:flex hidden items-center bg--600 my-1 p-2 rounded-sm gap-3 hover:bg-gray-200">
                <div className="[100%]">
                  <img
                    src={video?.thumbnail?.[0]?.url || "placeholder.jpg"}
                    alt={video?.title || "No title"}
                    className="w-full h-25 rounded-sm "
                  />
                </div>
                <div>
                  <div className="flex items-center text-sm font-semibold ">
                    <span>
                      {video.title
                        ? video.title.length > 50
                          ? `${video.title.slice(0, 50)}...`
                          : video.title
                        : "No title"}
                    </span>

                    {/* <span>
                    <p>+</p>
                  </span> */}
                  </div>
                  <span className="text-[12px] text-gray-450  ">
                    {video?.channelTitle || "Unknown channel"}
                  </span>
                  <div className="flex gap-2 items-center text-sm">
                    <span>{video?.publishedTimeText || "Unknown time"}</span>
                    <span>{video?.viewCountText || "0 views"}</span>
                  </div>
                </div>
              </div>

              <div className="lg:hidden block my-1 pt-2 shadow-sm">
                <div className="[100%]">
                  <img
                    src={video?.thumbnail?.[0]?.url || "placeholder.jpg"}
                    alt={video?.title || "No title"}
                    className="w-full"
                  />
                </div>
                <div className="flex gap-2 items-center py-2">
                  <div><img src={video?.channelThumbnail?.[0]?.url} alt="" className="rounded-full h-12 mx-2"/></div>
                  <div className="">
                    <span className="text-sm font-semibold ">
                      {video.title
                        ? video.title.length > 40
                          ? `${video.title.slice(0, 40)}...`
                          : video.title
                        : "No title"}
                    </span>

                    <div className="flex gap-2 items-center text-sm">
                      <span className="text-[12px] text-gray-450 block">
                      {video?.channelTitle || "Unknown channel"}
                    </span>
                      <span>{video?.publishedTimeText || "Unknown time"}</span>
                      
                    </div>

                  </div>
                </div>
              </div>
            </div>
          </Link>
        ))
      ) : (
        <p>No related videos available.</p>
      )}
    </div>
  );
}

export default RelatedVideoCard;
