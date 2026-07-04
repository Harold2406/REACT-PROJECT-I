import Homepage from "./pages/Homepage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import DetailsPage from "./pages/DetailsPage";
import NavBar from "./components/NavBar";
import CountriesData from "./data.json";
import { useState } from "react";

export interface Flags {
  png: string;
  svg: string;
}

export interface Currency {
  code: string;
  name: string;
  symbol: string;
}

export interface Language {
  iso639_1: string;
  iso639_2: string;
  name: string;
  nativeName: string;
}

export interface Country {
  name: string;
  population: number;
  region: string;
  capital: string;
  flags: Flags;
  nativeName: string;
  subregion: string;
  topLevelDomain: string[];
  currencies: Currency[];
  languages: Language[];
  borders?: string[]; //TS: optional property because not all countries have borders
}

function App() {
  const [allCountries] = useState<Country[]>(CountriesData as Country[]);
  const [filterCountries, setFilterCountries] = useState<Country[]>([]);

  //---FILTER BY SEARCH-----
  const filterBySearch = (search: string) => {
    const searchedCountry = allCountries.filter((country) => {
      return country.name.toLowerCase().includes(search);
    });
    setFilterCountries(searchedCountry);
  };

  //---FILTER BY REGION-----
  const filterByRegion = (region: string) => {
    const selectedRegion = allCountries.filter((country) => {
      return country.region === region;
    });
    setFilterCountries(selectedRegion);
  };

  return (
    <>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route
            path="/"
            element={
              <Homepage
                country={
                  filterCountries.length > 0 ? filterCountries : allCountries
                }
                searchFn={filterBySearch}
                regionFn={filterByRegion}
              />
            }
          />
          <Route
            path="/details/:countryName"
            element={<DetailsPage country={allCountries} />}
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
