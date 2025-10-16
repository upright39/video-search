import no_video from "../assets/no_video.jpeg";
import icon from "../assets/react.svg";

const MovieCard = ({
  title,
  vote_average,
  poster_path,
  release_date,
  original_date,
  original_language,
}) => {
  return (
    <div className="flex-1 min-w-[300px] max-w-md bg-amber-700 p-5 rounded-2xl shadow-inner shadow-amber-50 overflow-hidden transition-all duration-300 hover:shadow-xl m-auto">
      <img
        className="w-full min-h-80 rounded-lg object-cover"
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500/${poster_path}`
            : no_video
        }
        alt="no video"
      />
      <div className="mt-4">
        <h3>{title}</h3>
        <div className="content">
          <div className="rating">
            <img src={icon} alt="star icon" />
            <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
          </div>
          <span>.</span>
          <p className="lang">{original_language}</p>
          <span>.</span>
          <p className="year">
            {release_date ? release_date.split("-")[0] : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
