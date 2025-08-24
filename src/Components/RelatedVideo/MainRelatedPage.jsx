import RapidApi from "../../Utils/RapidApi";
import { useEffect, useState } from "react";
import RelatedVideoLoader from "./RelatedVideoLoader";
import RelatedVideoCard from "./RelatedVideoCard";

export default function MainRelatedPage({ id }) {
  const [videoData, setVideoData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const ApiCall = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await RapidApi(`related?id=${id}`);
        if (response) {
          setVideoData(response) // ✅ fix
        } else {
          setVideoData([]);
        }
      } catch (err) {
        console.error(err);
        setError(err);
        setVideoData([]);
      } finally {
        setLoading(false);
      }
    };

    ApiCall();
  }, [id]);

  if (loading) return <div className="text-center py-10"><RelatedVideoLoader/></div>;
  if (error) return <div className="text-center text-red-500 py-10">Something went wrong</div>;

  return <RelatedVideoCard videoData={videoData} />;
}
