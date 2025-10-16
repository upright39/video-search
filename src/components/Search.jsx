import React from "react";
import searchicon from "../assets/react.svg";

const Search = ({ searchTerm, setSearchTerm }) => {
  return (
    <div className=" w-fullz mx-auto my-5 max-w-2xl">
      <div className="relative flex items-center mx-20 mr-20">
        <img
          className="absolute left-2 h-5 w-5"
          src={searchicon}
          alt="seach icon"
        />
        <input
          className=" w-full px-4 py-3 rounded-2xl pl-8 max-w-2xl mx-auto  bg-transparent text-base text-gray-200 active:border-none active:outline-none"
          type="text"
          placeholder="Search through thousands of movies"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  );
};

export default Search;
