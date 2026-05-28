import React from "react";
import "./Card.css";

const Card = (movieData) => {
  const { Title, Year, imdbID, Type, Poster } = movieData.movieData;
  return (
    <li className="hero-container">
      <div className="main-container">
        <div className="poster-container">
          <img src={Poster} className="poster" alt={imdbID} />
        </div>

        <div className="ticket-container">
          <div className="ticket__content">
            <a href={`/movie/${imdbID}`}>
              <button className="ticket__buy-btn">Watch now</button>
            </a>
          </div>
        </div>
      </div>
    </li>
  );
};

export default Card;
