import React from "react";

function VideoCardSkeleton() {
  let SkeltonFun = (count) => {
    let Skelton = [];
    for (let i = 0; i < count; i++) {
      Skelton.push(
        <div key={i} className="flex flex-col animate-pulse">
          <div className="w-full bg-gray-300 h-48 rounded-lg"></div>
          <div className="flex mt-3 gap-3 md:px-0 px-3">
            <div className="w-10 h-10 rounded-full bg-gray-300 flex-shrink-0"></div>
            <div className="flex flex-col flex-1 space-y-2">
              <div className="h-4 bg-gray-300 rounded w-3/4"></div>
              <div className="h-3 bg-gray-300 rounded w-1/2"></div>
            </div>
          </div>
        </div>
      );
    }
    return Skelton;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4 max-h-[85vh] my-auto">
      {SkeltonFun(9)}
    </div>
  );
}

export default VideoCardSkeleton;
