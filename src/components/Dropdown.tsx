import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

interface DropdownProps {
  regionFn: (value: string) => void;
}

const Dropdown: React.FC<DropdownProps> = ({ regionFn }) => {
  const [clicked, setClicked] = useState<boolean>(false);
  const [selectedRegion, setSelectedRegion] =
    useState<string>("Filter By Region");
  const regions = ["Africa", "Americas", "Asia", "Europe", "Oceania", "Reset"];
  // const [clicked, setClicked] = useState<boolean>(false);

  return (
    <div className="text-color rounded-md  relative">
      <div
        onClick={() => setClicked(!clicked)}
        className="bg-element flex items-center w-50 justify-between py-3 px-5 shadow-sm rounded-md cursor-pointer"
      >
        <p>{selectedRegion}</p>
        <IoIosArrowDown />
      </div>

      {clicked && (
        <div className="bg-element font-light py-3 px-5 shadow-sm flex flex-col gap-2 cursor-pointer text-sm rounded-md w-50 absolute">
          {regions.map((region) => {
            return (
              <p
                onClick={() => {
                  setSelectedRegion(
                    region === "Reset" ? "Filter By Region" : region,
                  );
                  regionFn(region);
                }}
                key={region}
              >
                {region}
              </p>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Dropdown;
