import axios from "axios";

const api = axios.create({
  baseURL: "https://www.omdbapi.com/",
});

//creating a function to fetch data from the API
export const getMovie = () => {
  return api.get("?i=tt3896198&apikey=2f4cafcd&s=titanic&page=1 ");
};
