import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import VideoCardSkeleton from "../HomePage/VideoCardSkeleton";
import RapidApi from "../../Utils/RapidApi";
import SingleVideoCard from "./SingleVideoCard";

function MainSearchPage() {
  let [searchParams] = useSearchParams();
  let querry = searchParams.get("search_query");
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const ApiCall = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await RapidApi(`search?query=${querry}`);

        if (response?.data?.length > 0) {
          setVideos(response.data);
        } else {
          setVideos([]);
        }
      } catch (err) {
        console.error(err);
        setError(err);
        setVideos([]);
      } finally {
        setLoading(false);
      }
    };

    ApiCall();
  }, [querry]);
   useEffect(() => {
    window.scrollTo(0, 0);
  }, [querry]);

  if (loading) return <VideoCardSkeleton />;
  if (error) return <VideoCardSkeleton />;
  return <SingleVideoCard videos={videos}/>
}

export default MainSearchPage;
