
import { BiArrowBack } from "react-icons/bi";
import type { Country } from "../App";
import { useNavigate } from "react-router-dom";

interface CountryDetailprop {
  details: Country;
}

const CountryDetails = ({ details }: CountryDetailprop) => {
  const navigate = useNavigate();

  const border = details.borders
    ? details.borders.map((b) => {
        return (
          <p key={b} className="px-6 py-2 shadow-md bg-element rounded-md">
            {b}
          </p>
        );
      })
    : "No Border Countries";
  const currency = details?.currencies
    ? details.currencies[0].name
    : "No Currency";

  return (
    <div className="px-20 pb-50 text color">
      <div
        onClick={() => {
          navigate("/");
          window.location.reload(); //reloads the page to reset the state of the app when navigating back to the home page
        }}
        className="bg-element my-17.5 shadow-md w-30 flex items-center justify-between py-2 px-6 rounded-md cursor-pointer"
      >
        <BiArrowBack />
        <p className="text-[16px]">Back</p>
      </div>

      <div className="flex items-center w-full gap-37.5 mt-16">
        <img src={details.flags.svg} alt="" className="w-137.5 h-91.5" />
        <div className="flex flex-col gap-10 w-full items-start text-start">
          <h2 className="text-[24px] font-extrabold ">{details.name}</h2>

          <div className="flex items-start gap-10 w-full justify-between">
            <div className="flex flex-col items-start gap-2.5 text-[16px]">
              <p>Native Name: {details.nativeName}</p>
              <p>Population: {details.population.toLocaleString()}</p>
              <p>Region: {details.region}</p>
              <p>Sub Region: {details.subregion}</p>
              <p>Capital: {details.capital}</p>
            </div>

            <div className="flex flex-col items-start gap-2.5 text-[16px]">
              <p>Top Level Domain: {details.topLevelDomain.join(", ")}</p>
              <p>Currencies: {currency}</p>
              <p>
                Languages: {details.languages.map((l) => l.name).join(", ")}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2 text-[16px]">
            <p>Border Countries: </p>
            <div className="grid grid-cols-3 gap-4 items-center">{border}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetails;
