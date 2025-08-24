import React, { useEffect } from "react";

export default function SkeletonLoader() {
    useEffect(()=>{
      window.scrollTo(0,0)
    },[])
  return (
    <div className="block lg:w-[95%] md:w-full lg:flex mx-auto lg:pt-5 md:pt-2 pt-0 lg:px-0 md:px-2 px-0 animate-pulse">
      {/* Left: Video Player + Info */}
      <div className="lg:w-[65%] w-full md:mr-5">
        {/* Video Player Skeleton */}
        <div className="w-full aspect-video md:rounded-lg bg-gray-300"></div>

        {/* Video Info */}
        <div className="px-4 py-2 max-w-5xl mx-auto">
          {/* Title */}
          <div className="h-6 w-3/4 bg-gray-300 rounded mb-2"></div>

          {/* Channel + Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-2">
            {/* Left: Channel Info */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-300"></div>
              <div>
                <div className="h-4 w-28 bg-gray-300 rounded"></div>
                <div className="h-3 w-20 bg-gray-300 rounded mt-1"></div>
              </div>
              <div className="h-8 w-24 bg-gray-300 rounded-full ml-2"></div>
            </div>

            {/* Right: Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <div className="h-8 w-20 bg-gray-300 rounded-full"></div>
              <div className="h-8 w-16 bg-gray-300 rounded-full"></div>
              <div className="h-8 w-24 bg-gray-300 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Right: Suggested Videos */}
      <div className="lg:flex-1 space-y-4 mt-5 lg:mt-0">
        {Array(6)
          .fill(0)
          .map((_, i) => (
            <div key={i} className="flex gap-3">
              <div className="w-[150px] h-[90px] bg-gray-300 rounded-lg"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
                <div className="h-3 w-1/2 bg-gray-300 rounded"></div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
