// import { Link } from "react-router-dom";
// import { useState } from "react";

// const MovieCard = ({ movie }) => {
//   const [imgFailed, setImgFailed] = useState(false);
//   return (
//     <div className="movie-card">
//       <Link to={"/movie/" + movie.imdbID}>
//         {imgFailed ? (
//           <div className="no-image">No image available</div>
//         ) : (
//           <img
//             src={movie.Poster}
//             alt={movie.Title}
//             className="movie__img"
//             onError={() => setImgFailed(true)}
//           />
//         )}

//       </Link>
//     </div>
//   );
// };

// export default MovieCard;

import { Link } from "react-router-dom";
import { useState } from "react";

const MovieCard = ({ movie }) => {
  const [imgFailed, setImgFailed] = useState(false);
  return (
    <div className="movie-card">
      <Link to={"/movie/" + movie.imdbID}>
        {imgFailed ? (
          <div className="no-image">No image available</div>
        ) : (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="movie__img"
            onError={() => setImgFailed(true)}
          />
        )}
        <h3>{movie.Title}</h3>
        <p>{movie.Year}</p>
      </Link>
    </div>
  );
};

export default MovieCard;