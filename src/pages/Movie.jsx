import React from "react";

import { useEffect } from "react";
import { useState } from "react";
import Card from "../Components/Card";
import "./Movie.css";
import { getMovie } from "../Services/GetService";

const Movie = () => {
  const [data, setData] = useState([]);

  const getMovieData = async () => {
    try {
      const res = await getMovie();
      console.log(res.data.Search);
      setData(res.data.Search);
    } catch (error) {
      console.log("Error fetching movie data:", error.message);
      console.log("Status:", error.response.status);
      console.log("Data:", error.response.data);
    }
  };

  useEffect(() => {
    getMovieData();
  }, []); // runs only once when the component mounts

  return (
    <ul className="movie-list">
      {data.map((curElem) => {
        return <Card key={curElem.imdbID} movieData={curElem} />;
      })}
    </ul>
  );
};

export default Movie;
