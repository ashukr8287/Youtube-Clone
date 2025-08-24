import axios from "axios";

const ApiKey = "4f86659203msh0da33ebacb6cce9p1904c7jsn5c69f237f700";
const ApiUrl = "https://yt-api.p.rapidapi.com";

const options = {
  headers: {
    "x-rapidapi-key": ApiKey,
    "x-rapidapi-host": "yt-api.p.rapidapi.com",
  },
};

const RapidApi = async (url) => {
  try {
    const response = await axios.get(`${ApiUrl}/${url}`, options);
    return response.data;
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

export default RapidApi;
