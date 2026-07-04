import { useLocation, useParams } from "react-router-dom";
import type { Country } from "../App";
import CountryDetails from "../components/CountryDetails";

interface DetailsProp {
  country: Country[];
}

const DetailsPage = ({ country }: DetailsProp) => {
  const { countryName } = useParams<{ countryName: string }>(); //useparams is used to extract dynamic parts of a URL (called route parameter)
  const { state } = useLocation(); //uselocation() gives you everything/infomation about the current page location/.

  const findCountry: Country =
    state?.each ||
    country.find((detail) => {
      return detail.name === decodeURIComponent(countryName ?? ""); // ?? The nullish coalescing operator (??) is used to provide a defualt value when the value on the left is null or undefined.
    });
  return (
    <div>
      <CountryDetails details={findCountry} />
    </div>
  );
};

export default DetailsPage;
