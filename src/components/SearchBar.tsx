import React from "react";
import { IoMdSearch } from "react-icons/io";

interface SearchProps {
  searchFn: (value: string) => void;
}

const SearchBar = ({ searchFn }: SearchProps) => {
  return (
    <div className="relative text-color">
      <input
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          searchFn(e.target.value.toLowerCase())
        }
        type="text"
        className="py-3 ps-16 pe-3 w-112.5 rounded-md shadow-sm placeholder:text-[14px]"
        placeholder="Search for a country..."
      />
      <IoMdSearch className="absolute top-3 left-5 text-2xl" />
    </div>
  );
};

export default SearchBar;
