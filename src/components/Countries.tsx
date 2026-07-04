
import type { Country } from "../App";
import { Link } from "react-router-dom";

interface CountriesProps {
  country: Country[];
}

const Countries = ({ country }: CountriesProps) => {
  return (
    <div className="grid grid-cols-4 gap-15 px-20">
      {/*card*/}
      {country.map((each) => {
        return (
          <Link
            to={`/details/${encodeURIComponent(each.name)}`} //encodedURIComponent is a Javascript function that safely converts a string into a URL-friendly format.
            key={each.name}
            state={{each}}
            className="bg-element"
          >
            <img
              src={each.flags.png}
              alt=""
              className="w-68 h-45.75 rounded-t-md"
            />
            <div className="text-color px-4.25 pt-6.25 pb-8.25 flex flex-col gap-3.25 items-start">
              <h2 className="text-[18px] font-semibold">{each.name}</h2>
              <div className="text-[14px] ">
                <p>Population: {each.population}</p>
                <p>Region: {each.region}</p>
                <p>Capital: {each.capital}</p>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default Countries;
