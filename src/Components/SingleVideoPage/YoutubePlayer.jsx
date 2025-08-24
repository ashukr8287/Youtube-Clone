import React from "react";
import Videoinfo from "./Videoinfo";
import VideoDescription from "./VideoDescription";

export default function YoutubePlayer({ id, video }) {
  if (!video) return null;

  return (
    <div className="w-full">
      {/* Video Player */}
      <div className="w-full aspect-video md:rounded-lg bg-black">
        <iframe
          src={`https://www.youtube.com/embed/${id}?autoplay=1`}
          title="YouTube video player"
          className="w-full h-full md:rounded-lg"
          
        ></iframe>
      </div>
      <Videoinfo video={video} />
      <VideoDescription video={video} />
    </div>
  );
}
