import React, { useContext, useEffect, useState } from "react";
import RapidApi from "../../Utils/RapidApi";
import HomePageVideoCard from "./HomePageVideoCard";
import VideoCardSkeleton from "./VideoCardSkeleton";
import { AuthContext } from "../../Context/ContextApi";

function Homepage() {
  const { homeApiData, sethomeApiData } = useContext(AuthContext);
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
        const response = await RapidApi(`search?query=${homeApiData}`);

        if (response?.data?.length > 0) {
          setVideos(response.data);
        } else {
          setVideos([]);
        }

        console.log("API Response:", response);
      } catch (err) {
        console.error(err);
        setError(err);
        setVideos([]);
      } finally {
        setLoading(false);
      }
    };

    ApiCall();
  }, [homeApiData]);

  if (loading) return <VideoCardSkeleton />;
  if (error) return <VideoCardSkeleton />;

  return <HomePageVideoCard videoList={videos} />;
}

export default Homepage;
