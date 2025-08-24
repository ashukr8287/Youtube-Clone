import { useParams } from "react-router-dom";
import YoutubePlayer from "./YoutubePlayer";
import RapidApi from "../../Utils/RapidApi";
import { useEffect, useState } from "react";
import SkeletonLoader from "./SkeletonLoader";
import MainRelatedPage from "../RelatedVideo/MainRelatedPage";

export default function SingleVideoPage() {
  const { videoId } = useParams();
  const [videoData, setVideoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const ApiCall = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await RapidApi(`video/info?id=${videoId}`);
        if (response) {
          setVideoData(response)
        } else {
          setVideoData([]);
        }
      } catch (err) {
        console.error(err);
        setError(err);
        setVideoData(null);
      } finally {
        setLoading(false);
      }
    };

    ApiCall();
  }, [videoId]);
  
  useEffect(()=>{
    window.scrollTo(0,0)
  },[videoId])

  if (loading) return <div className=""><SkeletonLoader/></div>;
  if (error) return <div className=""><SkeletonLoader/></div>;
  return (
    <>
      <div className="block lg:w-[95%] md:w-fll  lg:flex  mx-auto lg:pt-5 md:pt-2 pt-0 lg:px-0 md:px-2 px-0">
        <div className=" bg--500 lg:w-[65%]  w-full md:mr-5">
          <YoutubePlayer id={videoId} video={videoData} />
        </div>
        <div className="lg:flex-1  bg--500">
          <MainRelatedPage  id={videoId}/>
          </div>

      </div>
    </>
  );
}

// /video/info?id=arj7oStGLkU