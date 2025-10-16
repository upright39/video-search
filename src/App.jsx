import { useEffect, useState } from "react";
import Search from "./components/Search";
import Loading from "./components/Loading";
import MovieCard from "./components/MovieCard";
import { useDebounce } from "react-use";
import header_image from "./assets/header_image.jpg";

const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isloading, setIsLoading] = useState(false);
  const [movieList, setMovieList] = useState([]);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm]);

  const fetchMovies = async (query = "") => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error(`Faild to fetch movies : ${response.status}`);
      }

      const data = await response.json();

      if (data.Response == "False") {
        setErrorMessage(data.Error || "failed to fatch movies");
        setMovieList([]);
        return;
      }

      setMovieList(data.results || []);
    } catch (error) {
      setErrorMessage("errror fetching movies please try again later");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  return (
    <main className="min-h-screen bg-amber-600">
      <header className="">
        {/* <img className="w-full h-96" src={header_image} alt="header pix" /> */}
        <h1 className="mx-auto max-w-4xl text-center text-5xl font-bold pt-6">
          Find <span className="text-gradient">Movies</span> You'll love without
          the Hassle
        </h1>

        <Search search={searchTerm} setSearchTerm={setSearchTerm} />
      </header>

      {isloading ? (
        <Loading />
      ) : errorMessage ? (
        <p> {errorMessage} </p>
      ) : (
        <div className="flex flex-col md:flex-row flex-wrap gap-6 justify-center">
          {movieList.map((movie) => (
            <MovieCard key={movie.id} {...movie} />
          ))}
        </div>
      )}
    </main>
  );
}

export default App;
