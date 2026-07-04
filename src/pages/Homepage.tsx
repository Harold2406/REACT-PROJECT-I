import React from "react";
import SearchBar from "../components/SearchBar";
import Dropdown from "../components/Dropdown";
import Countries from "../components/Countries";
import type { Country } from "../App";

interface HomepageProps {
  country: Country[];
  searchFn: (value: string) => void;
  regionFn: (value: string) => void;
}

const Homepage = ({ country, searchFn, regionFn }: HomepageProps) => {
  return (
    <div>
      <div className="flex justify-between items-center px-20 py-12.5">
        <SearchBar searchFn={searchFn} />
        <Dropdown regionFn={regionFn} />
      </div>
      <Countries country={country} />
    </div>
  );
};

export default Homepage;
