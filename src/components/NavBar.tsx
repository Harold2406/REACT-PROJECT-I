import { Link } from "react-router-dom";
import DarkModeBtn from "./DarkModeBtn";

const NavBar = () => {
  return (
    <div className="flex justify-between items-center px-20 py-8 shadow-md bg-element text-color">
      <Link
        to="/"
        className="font-semibold text-[22px] decoration-none cursor-pointer"
      >
        Where in the world?
      </Link>
      <DarkModeBtn />
    </div>
  );
};

export default NavBar;
